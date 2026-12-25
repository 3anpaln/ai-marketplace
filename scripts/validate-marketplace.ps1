[CmdletBinding()]
param(
    [string]$RepositoryRoot = (Split-Path -Parent $PSScriptRoot)
)

$ErrorActionPreference = 'Stop'
$root = (Resolve-Path -LiteralPath $RepositoryRoot).ProviderPath
$slugPattern = '^[a-z0-9]+(?:-[a-z0-9]+)*\z'
$versionPattern = '^(0|[1-9][0-9]*)\.(0|[1-9][0-9]*)\.(0|[1-9][0-9]*)\z'

function Get-RepositoryItem {
    param([string]$Path, [switch]$Directory)

    $current = $root
    foreach ($segment in $Path.Split('/')) {
        $current = Join-Path $current $segment
        $item = Get-Item -LiteralPath $current -Force -ErrorAction SilentlyContinue
        if ($null -eq $item -or $item.Name -cne $segment) {
            throw "$($Path): missing path or incorrect casing at '$segment'."
        }
        if ($item.Attributes -band [IO.FileAttributes]::ReparsePoint) {
            throw "$($Path): '$segment' is a symbolic link or junction."
        }
    }
    if ($item.PSIsContainer -ne $Directory.IsPresent) {
        throw "$($Path): expected a $(if ($Directory) { 'directory' } else { 'file' })."
    }
    return $item
}

function Read-JsonObject {
    param([string]$Path)

    $file = Get-RepositoryItem $Path
    $content = [IO.File]::ReadAllText($file.FullName)
    if (-not $content.TrimStart().StartsWith('{')) {
        throw "$($Path): expected a JSON object."
    }
    try {
        return ConvertFrom-Json -InputObject $content
    } catch {
        throw "$($Path): $($_.Exception.Message)"
    }
}

function Assert-Text {
    param($Value, [string]$Field)

    if ($Value -isnot [string] -or [string]::IsNullOrWhiteSpace($Value)) {
        throw "$($Field): expected a nonempty string."
    }
}

function Read-Catalog {
    param([string]$Path, [switch]$Claude)

    $catalog = Read-JsonObject $Path
    if ($catalog.name -isnot [string] -or $catalog.name -cnotmatch $slugPattern) {
        throw "$($Path): marketplace name must be a lowercase slug."
    }
    if ($Claude) {
        Assert-Text $catalog.owner.name "$Path owner.name"
    }
    if ($catalog.plugins -isnot [array]) {
        throw "$($Path): plugins must be an array."
    }

    $entries = @{}
    foreach ($entry in $catalog.plugins) {
        $name = $entry.name
        if ($name -isnot [string] -or $name -cnotmatch $slugPattern) {
            throw "$($Path): each plugin needs a lowercase slug."
        }
        if ($entries.ContainsKey($name)) {
            throw "$($Path): duplicate plugin '$name'."
        }

        $expectedSource = "./plugins/$name"
        $source = $entry.source
        if (-not $Claude) {
            if ($entry.source.source -isnot [string] -or $entry.source.source -cne 'local') {
                throw "$($Path): '$name' must use a local source."
            }
            $source = $entry.source.path
            if ($entry.policy.installation -isnot [string] -or
                $entry.policy.installation -cnotin @('AVAILABLE', 'INSTALLED_BY_DEFAULT', 'NOT_AVAILABLE')) {
                throw "$($Path): '$name' has an invalid installation policy."
            }
            if ($entry.policy.authentication -isnot [string] -or
                $entry.policy.authentication -cnotin @('ON_INSTALL', 'ON_USE')) {
                throw "$($Path): '$name' has an invalid authentication policy."
            }
            Assert-Text $entry.category "$Path $name category"
        }
        if ($source -isnot [string] -or $source -cne $expectedSource) {
            throw "$($Path): '$name' must use '$expectedSource'."
        }
        $null = Get-RepositoryItem "plugins/$name" -Directory
        $entries[$name] = $true
    }
    return @{ Name = $catalog.name; Entries = $entries }
}

function Read-PluginVersion {
    param([string]$Path, [string]$Name)

    $manifest = Read-JsonObject $Path
    if ($manifest.name -isnot [string] -or $manifest.name -cne $Name) {
        throw "$($Path): name must match plugin '$Name'."
    }
    if ($manifest.version -isnot [string] -or $manifest.version -cnotmatch $versionPattern) {
        throw "$($Path): version must use MAJOR.MINOR.PATCH."
    }
    Assert-Text $manifest.description "$Path description"
    Assert-Text $manifest.author.name "$Path author.name"
    return $manifest.version
}

function Assert-Skill {
    param([string]$Path, [string]$Name)

    $file = Get-RepositoryItem $Path
    $content = [IO.File]::ReadAllText($file.FullName)
    $document = [regex]::Match($content, '\A---\r?\n(?<metadata>.*?)\r?\n---[ \t]*\r?\n(?<body>.*)\z', 'Singleline')
    if (-not $document.Success -or [string]::IsNullOrWhiteSpace($document.Groups['body'].Value)) {
        throw "$($Path): expected YAML front matter followed by skill instructions."
    }

    # Use the repository's plain, single-line metadata convention.
    $metadata = @{}
    foreach ($line in ($document.Groups['metadata'].Value -split '\r?\n')) {
        if ($line -cnotmatch '^(name|description):[ \t]+(\S.*)$' -or $metadata.ContainsKey($Matches[1])) {
            throw "$($Path): use one plain name and description field in the front matter."
        }
        $metadata[$Matches[1]] = $Matches[2].TrimEnd()
    }
    if ($metadata.name -cne $Name -or $Name -cnotmatch $slugPattern) {
        throw "$($Path): skill name must be a lowercase slug matching its directory '$Name'."
    }
    if ($metadata.description -notmatch '^\p{L}' -or
        $metadata.description -match ':(?:\s|$)|\s#|^(true|false|null|yes|no|on|off|y|n)$') {
        throw "$($Path): description must be plain single-line text beginning with a letter."
    }
}

$claude = Read-Catalog '.claude-plugin/marketplace.json' -Claude
$codex = Read-Catalog '.agents/plugins/marketplace.json'
if ($claude.Name -cne $codex.Name) {
    throw 'Marketplace names differ between the Claude Code and Codex catalogs.'
}

$plugins = Get-RepositoryItem 'plugins' -Directory
$pluginDirectories = @(Get-ChildItem -LiteralPath $plugins.FullName -Directory -Force)
if ($pluginDirectories.Count -eq 0) {
    throw 'plugins/: expected at least one plugin.'
}

foreach ($directory in $pluginDirectories) {
    $name = $directory.Name
    $plugin = "plugins/$name"
    $null = Get-RepositoryItem $plugin -Directory
    $forClaude = $claude.Entries.ContainsKey($name)
    $forCodex = $codex.Entries.ContainsKey($name)
    if (-not ($forClaude -or $forCodex)) {
        throw "$($plugin): plugin is absent from both catalogs."
    }
    $claudeManifest = "$plugin/.claude-plugin/plugin.json"
    $codexManifest = "$plugin/plugin.json"
    if (-not $forClaude -and (Test-Path -LiteralPath (Join-Path $root $claudeManifest))) {
        throw "$($plugin): Claude manifest exists but the plugin is missing from the Claude catalog."
    }
    if (-not $forCodex -and (Test-Path -LiteralPath (Join-Path $root $codexManifest))) {
        throw "$($plugin): portable manifest exists but the plugin is missing from the Codex catalog."
    }
    if ($forClaude) {
        $claudeVersion = Read-PluginVersion $claudeManifest $name
    }
    if ($forCodex) {
        $codexVersion = Read-PluginVersion $codexManifest $name
    }
    if ($forClaude -and $forCodex -and $claudeVersion -cne $codexVersion) {
        throw "$($plugin): Claude version '$claudeVersion' differs from Codex version '$codexVersion'."
    }

    $skills = Get-RepositoryItem "$plugin/skills" -Directory
    $skillDirectories = @(Get-ChildItem -LiteralPath $skills.FullName -Directory -Force)
    if ($skillDirectories.Count -eq 0) {
        throw "$($plugin): expected at least one skills/<name>/SKILL.md."
    }
    foreach ($skill in $skillDirectories) {
        Assert-Skill "$plugin/skills/$($skill.Name)/SKILL.md" $skill.Name
    }
}

Write-Output "Validated '$($claude.Name)' with $($pluginDirectories.Count) plugin(s)."
