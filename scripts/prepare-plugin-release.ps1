[CmdletBinding(DefaultParameterSetName = 'Release')]
param(
    [Parameter(Mandatory, Position = 0)]
    [ValidatePattern('^[a-z0-9]+(?:-[a-z0-9]+)*\z', Options = 'None')]
    [string]$Plugin,

    [ValidatePattern('^(patch|minor|major|(?:0|[1-9][0-9]*)\.(?:0|[1-9][0-9]*)\.(?:0|[1-9][0-9]*))\z', Options = 'None')]
    [string]$Version = 'patch',

    [Parameter(Mandatory, ParameterSetName = 'Rollback')]
    [string]$RollbackRef,

    [switch]$Apply
)

$ErrorActionPreference = 'Stop'
$root = Split-Path -Parent $PSScriptRoot
$validator = Join-Path $PSScriptRoot 'validate-marketplace.ps1'
$package = "plugins/$Plugin"
$manifestCandidates = @("$package/.claude-plugin/plugin.json", "$package/plugin.json")

function Invoke-ReleaseGit {
    param([string[]]$Arguments)

    $output = & git -C $root @Arguments
    if ($LASTEXITCODE -ne 0) {
        throw "git $($Arguments[0]) failed with exit code $LASTEXITCODE."
    }
    return $output
}

& $validator
$manifests = @($manifestCandidates | Where-Object {
    Test-Path -LiteralPath (Join-Path $root $_) -PathType Leaf
})
if ($manifests.Count -eq 0) {
    throw "Plugin '$Plugin' has no manifest."
}

$firstManifest = Join-Path $root $manifests[0]
$metadata = ConvertFrom-Json -InputObject ([IO.File]::ReadAllText($firstManifest))
$currentVersion = [version]$metadata.version
$nextVersion = switch ($Version) {
    'patch' { "$($currentVersion.Major).$($currentVersion.Minor).$($currentVersion.Build + 1)" }
    'minor' { "$($currentVersion.Major).$($currentVersion.Minor + 1).0" }
    'major' { "$($currentVersion.Major + 1).0.0" }
    default { $Version }
}
if ([version]$nextVersion -le $currentVersion) {
    throw "Version '$nextVersion' must be greater than '$currentVersion'."
}

$isRollback = $PSCmdlet.ParameterSetName -eq 'Rollback'
if ($isRollback) {
    $commit = Invoke-ReleaseGit @('rev-parse', '--verify', '--end-of-options', "$RollbackRef^{commit}")
    $changes = Invoke-ReleaseGit @('status', '--porcelain', '--untracked-files=all', '--ignored', '--', $package)
    if ($changes) {
        throw "Rollback requires a clean '$package', including staged, untracked, and ignored files."
    }

    $tree = @(Invoke-ReleaseGit @('ls-tree', '-r', $commit, '--', $package))
    if ($tree -match '^(120000|160000) ') {
        throw "Rollback source '$commit' contains a symbolic link or submodule under '$package'."
    }
    $files = @($tree | ForEach-Object { ($_ -split '\t', 2)[1] })
    foreach ($manifest in $manifestCandidates) {
        if (($files -ccontains $manifest) -ne ($manifests -ccontains $manifest)) {
            throw "Rollback source '$commit' does not have the same client manifests for '$Plugin'."
        }
    }
    Write-Output "Restore '$package' from $commit."
}

Write-Output "Prepare $Plugin $currentVersion -> $nextVersion."
Write-Output "Manifest(s): $($manifests -join ', ')."
Write-Output "Release tag after merge: $Plugin--v$nextVersion."
if (-not $Apply) {
    Write-Output 'Preview only. Pass -Apply to prepare the working tree.'
    return
}

$patch = $null
$patchApplied = $false
$originalFiles = @{}
try {
    if ($isRollback) {
        $patch = [IO.Path]::GetTempFileName()
        $null = Invoke-ReleaseGit @('diff', '--binary', '--no-renames', '--no-ext-diff', '--no-textconv',
            "--output=$patch", 'HEAD', $commit, '--', $package)
        if ((Get-Item -LiteralPath $patch).Length -eq 0) {
            throw "Rollback source '$commit' has the same package contents as HEAD."
        }
        $null = Invoke-ReleaseGit @('apply', '--check', '--', $patch)
        $null = Invoke-ReleaseGit @('apply', '--', $patch)
        $patchApplied = $true
    }

    foreach ($manifest in $manifests) {
        $path = Join-Path $root $manifest
        $originalFiles[$path] = [IO.File]::ReadAllBytes($path)
        $text = [IO.File]::ReadAllText($path)
        $updated = ConvertFrom-Json -InputObject $text
        $updated.version = $nextVersion
        $json = $updated | ConvertTo-Json -Depth 100
        $lineEnding = if ($text -match '\r\n') { [string][char]13 + [char]10 } else { [string][char]10 }
        $json = $json -replace '\r?\n', $lineEnding
        [IO.File]::WriteAllText($path, ($json + $lineEnding), [Text.UTF8Encoding]::new($false))
    }
    & $validator
} catch {
    $failure = $_
    try {
        foreach ($path in $originalFiles.Keys) {
            [IO.File]::WriteAllBytes($path, $originalFiles[$path])
        }
        if ($patchApplied) {
            $null = Invoke-ReleaseGit @('apply', '--reverse', '--', $patch)
        }
    } catch {
        throw "Preparation failed: $failure. Automatic recovery also failed: $_. Inspect '$package' before continuing."
    }
    throw $failure
} finally {
    if ($patch) {
        Remove-Item -LiteralPath $patch
    }
}

Write-Output "Prepared $Plugin $nextVersion. Review the diff and record the release notes before opening a PR."
