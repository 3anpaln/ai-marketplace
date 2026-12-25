const filler = new Set("a an and are can could find for help i in is me my need of on please show that the to use want with you".split(" "));
const types = new Map(Object.entries({
  plugin: "plugin", plugins: "plugin", skill: "skill", skills: "skill",
  agent: "agent", agents: "agent", docs: "doc", documentation: "doc", guide: "doc", guides: "doc", examples: "doc",
  "плагін": "plugin", "плагіни": "plugin", "скіл": "skill", "скіли": "skill",
  "агент": "agent", "агенти": "agent", "документація": "doc",
}));
const normalize = (value) => value.normalize("NFKC").toLowerCase();
const words = (value) => normalize(value).match(/[\p{L}\p{N}]+/gu) ?? [];
const name = (value) => normalize(value).trim();

export function prepareSearch(entries) {
  return entries.map((entry) => ({
    entry,
    names: [entry.title, entry.name, entry.id].map(name),
    fields: [
      { text: entry.title, score: 4 },
      { text: entry.name, score: 4 },
      { text: entry.keywords.join(" "), score: 3 },
      { text: entry.summary, score: 2 },
      ...entry.documents.map(({ path, text }) => ({ text, path, score: 1 })),
    ].filter(({ text }) => text).map((field) => ({ ...field, words: new Set(words(field.text)) })),
  }));
}

export function search(records, query, filter = "all", sort = "relevance") {
  const input = [...new Set(words(query))].filter((word) => !filler.has(word));
  const hints = new Set(input.map((word) => types.get(word)).filter(Boolean));
  const task = input.filter((word) => !types.has(word));
  const tokens = task.length ? task : hints.size ? [] : input;
  const exactName = name(query);
  const counts = { all: 0, plugin: 0, skill: 0, agent: 0, doc: 0 };
  const results = [];

  for (const { entry, names, fields } of records) {
    const exact = Boolean(exactName) && names.includes(exactName);
    const matched = new Set();
    let best;
    for (const field of fields) {
      const matches = tokens.filter((word) => field.words.has(word));
      if (!matches.length) continue;
      matches.forEach((word) => matched.add(word));
      if (!best || field.score > best.score || (field.score === best.score && matches.length > best.matches.length)) {
        best = { ...field, matches };
      }
    }
    if (tokens.length && !exact && !best) continue;
    counts.all++;
    counts[entry.type]++;
    if (filter !== "all" && filter !== entry.type) continue;
    if (!exact && !tokens.length && hints.size && filter === "all" && !hints.has(entry.type)) continue;
    results.push({
      entry, exact, score: best?.score ?? 0, coverage: matched.size, preferred: hints.has(entry.type),
      snippet: best ? makeSnippet(best) : null,
    });
  }

  results.sort((left, right) => {
    if (sort === "relevance") {
      const score = Number(right.exact) - Number(left.exact) || right.score - left.score ||
        right.coverage - left.coverage || Number(right.preferred) - Number(left.preferred);
      if (score) return score;
    }
    return left.entry.title.localeCompare(right.entry.title, "en") || left.entry.id.localeCompare(right.entry.id, "en");
  });

  return { results, counts };
}

function makeSnippet({ text, path, matches }) {
  const terms = new Set(matches);
  const tokens = [...text.matchAll(/[\p{L}\p{N}]+/gu)].filter((match) => terms.has(normalize(match[0])));
  const start = Math.max(0, (tokens[0]?.index ?? 0) - 50);
  const end = Math.min(text.length, start + 180);
  const parts = [];
  let offset = start;
  for (const token of tokens) {
    if (token.index < start || token.index + token[0].length > end) continue;
    parts.push({ text: text.slice(offset, token.index) }, { text: token[0], match: true });
    offset = token.index + token[0].length;
  }
  parts.push({ text: text.slice(offset, end) });
  return { parts, path, leading: start > 0, trailing: end < text.length };
}
