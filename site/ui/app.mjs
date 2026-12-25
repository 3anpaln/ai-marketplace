import { prepareSearch, search } from "./search.js";

const body = document.body;
const homeUrl = new URL(body.dataset.home, location.href);
const themeButton = document.querySelector("[data-theme-toggle]");
const dialog = document.querySelector("#search-dialog");
const feedback = document.querySelector("#feedback");

function refreshThemeButton() {
  const light = document.documentElement.dataset.theme === "light";
  themeButton.textContent = light ? "☼" : "☾";
  themeButton.setAttribute("aria-label", light ? "Switch to dark theme" : "Switch to light theme");
}
refreshThemeButton();
themeButton.addEventListener("click", () => {
  const theme = document.documentElement.dataset.theme === "light" ? "dark" : "light";
  document.documentElement.dataset.theme = theme;
  try { localStorage.setItem("marketplace-catalog-theme", theme); } catch {}
  refreshThemeButton();
});

function openSearch() {
  if (!dialog.open) dialog.showModal();
  const input = dialog.querySelector("input");
  input.focus();
  input.select();
}
document.querySelector("[data-open-search]").addEventListener("click", openSearch);
document.querySelector("[data-close-search]").addEventListener("click", () => dialog.close());
document.addEventListener("keydown", (event) => {
  if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
    event.preventDefault();
    openSearch();
  }
});

document.addEventListener("click", async (event) => {
  const button = event.target.closest("[data-copy-code]");
  if (!button) return;
  const code = button.parentElement.querySelector("code");
  try {
    await navigator.clipboard.writeText(code.textContent);
    feedback.textContent = "Copied to clipboard";
    button.textContent = "Copied";
    setTimeout(() => { button.textContent = "Copy"; }, 1600);
  } catch {
    const range = document.createRange();
    range.selectNodeContents(code);
    const selection = getSelection();
    selection.removeAllRanges();
    selection.addRange(range);
    feedback.textContent = "Text selected. Copy it using your browser.";
  }
});

if (body.dataset.index) {
  startCatalog();
} else {
  const from = new URLSearchParams(location.search).get("from");
  if (from?.startsWith("?")) {
    const back = new URL(homeUrl);
    back.search = from;
    document.querySelector("[data-catalog-back]").href = back.href;
  }
}

function startCatalog() {
  const labels = { plugin: "Plugin", skill: "Skill", agent: "Agent", doc: "Documentation" };
  const pageSize = 12;
  const results = document.querySelector("#results");
  const sort = document.querySelector("#sort");
  const count = document.querySelector("#result-count");
  const pagination = document.querySelector("#pagination");
  const filters = [...document.querySelectorAll("#filters a")];
  const forms = [...document.querySelectorAll(".search-form")];
  let records;
  let entriesById;
  let state;

  function readUrl() {
    const params = new URLSearchParams(location.search);
    const type = params.get("type");
    return {
      q: (params.get("q") ?? "").slice(0, 300),
      type: Object.hasOwn(labels, type) ? type : "all",
      page: Math.max(1, Number.parseInt(params.get("page"), 10) || 1),
      sort: params.get("sort") === "name" ? "name" : "relevance",
    };
  }

  function urlFor(next) {
    const url = new URL(homeUrl);
    if (next.q) url.searchParams.set("q", next.q);
    if (next.type !== "all") url.searchParams.set("type", next.type);
    if (next.page > 1) url.searchParams.set("page", next.page);
    if (next.sort === "name") url.searchParams.set("sort", next.sort);
    return url;
  }

  function update(next) {
    state = next;
    const url = urlFor(next);
    if (url.href !== location.href) history.pushState({}, "", url);
    render();
  }

  function element(tag, className, text) {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text) node.textContent = text;
    return node;
  }

  function card({ entry, snippet }) {
    const card = element("article", "card");
    const meta = element("div", "card-top");
    const badge = element("span", "badge", labels[entry.type]);
    badge.dataset.type = entry.type;
    meta.append(badge, element("span", "version", entry.version ? "v" + entry.version : ""));
    const title = element("h3");
    const link = element("a", null, entry.title);
    const url = new URL(entry.route, homeUrl);
    if (location.search) url.searchParams.set("from", location.search);
    link.href = url.href;
    title.append(link);
    const panel = element("div", "card-body");
    panel.append(meta, title);
    if (entry.summary) panel.append(element("p", "summary", entry.summary));
    if (snippet) {
      const excerpt = element("div", "excerpt");
      if (snippet.leading) excerpt.append("…");
      for (const part of snippet.parts) {
        excerpt.append(part.match ? element("mark", null, part.text) : part.text);
      }
      if (snippet.trailing) excerpt.append("…");
      if (snippet.path) excerpt.append(element("small", null, snippet.path.split("/").at(-1)));
      panel.append(excerpt);
    } else if (entry.keywords.length) {
      panel.append(element("p", "tags", entry.keywords.map((keyword) => "#" + keyword).join("  ")));
    }
    const bottom = element("div", "card-bottom");
    const parent = entriesById.get(entry.parent);
    const context = parent?.title || entry.clients?.join(" · ") || entry.author ||
      entry.documents[0]?.path?.split("/").at(-1) || "";
    bottom.append(element("span", "card-context", context));
    const open = element("a", "primary", "Open");
    open.href = url.href;
    open.setAttribute("aria-label", "Open " + entry.title);
    bottom.append(open);
    card.append(panel, bottom);
    return card;
  }

  function showEmpty() {
    const panel = element("div", "empty");
    panel.append(element("h3", null, "No results"),
      element("p", null, "Try a different search or clear the filter."));
    const action = element("button", "secondary", state.type !== "all" ? "Clear filter" : "Edit search");
    action.type = "button";
    action.addEventListener("click", () => {
      if (state.type !== "all") update({ ...state, type: "all", page: 1 });
      else document.querySelector("#top-search").focus();
    });
    panel.append(action);
    results.append(panel);
  }

  function render() {
    const browsing = !state.q && state.type === "all";
    document.querySelector("#hero").hidden = !browsing;
    document.querySelector("#add-marketplace").hidden = !browsing;
    document.querySelector("#stats").hidden = !browsing;
    document.querySelector("#results-heading").textContent = state.q ? "Search results" : "Artifacts";
    for (const form of forms) form.querySelector("input").value = state.q;
    sort.value = state.sort;

    const { results: matches, counts } = search(records, state.q, state.type, state.sort);
    for (const filter of filters) {
      const type = filter.dataset.type;
      filter.href = urlFor({ ...state, type, page: 1 }).href;
      filter.querySelector("[data-count]").textContent = counts[type];
      if (state.type === type) filter.setAttribute("aria-current", "true");
      else filter.removeAttribute("aria-current");
    }
    const totalPages = Math.ceil(matches.length / pageSize);
    const page = Math.min(state.page, Math.max(totalPages, 1));
    if (page !== state.page) {
      state.page = page;
      history.replaceState({}, "", urlFor(state));
    }
    count.textContent = matches.length + (matches.length === 1 ? " result" : " results");
    results.replaceChildren();
    pagination.replaceChildren();
    if (!matches.length) {
      showEmpty();
      return;
    }
    const grid = element("div", "card-grid");
    grid.append(...matches.slice((page - 1) * pageSize, page * pageSize).map(card));
    results.append(grid);

    if (totalPages > 1) {
      const previous = element("button", "secondary", "← Previous");
      const next = element("button", "secondary", "Next →");
      previous.disabled = page <= 1;
      next.disabled = page >= totalPages;
      previous.addEventListener("click", () => changePage(page - 1));
      next.addEventListener("click", () => changePage(page + 1));
      pagination.append(previous, element("span", null, page + " / " + totalPages), next);
    }
  }

  function changePage(page) {
    update({ ...state, page });
    const heading = document.querySelector("#results-heading");
    heading.tabIndex = -1;
    heading.focus();
  }

  function normalClick(event) {
    return event.button === 0 && !event.metaKey && !event.ctrlKey && !event.shiftKey && !event.altKey;
  }
  for (const form of forms) {
    form.addEventListener("submit", (event) => {
      if (!records) return;
      event.preventDefault();
      const q = form.querySelector("input").value.trim().slice(0, 300);
      if (dialog.open) dialog.close();
      update({ ...state, q, page: 1 });
      if (form.querySelector("#hero-search") && q) document.querySelector("#top-search").focus();
    });
  }
  document.querySelector("#main").addEventListener("click", (event) => {
    const link = event.target.closest("a");
    if (!records || !normalClick(event) || !link) return;
    if (link.matches(".filter, .stat, #reset-type, .chips a")) {
      event.preventDefault();
      if (link.matches(".chips a")) {
        update({ ...state, q: new URL(link.href).searchParams.get("q"), page: 1 });
        document.querySelector("#top-search").focus();
      } else {
        update({ ...state, type: link.dataset.type ?? "all", page: 1 });
        if (link.matches(".stat")) filters.find(({ dataset }) => dataset.type === state.type)?.focus();
      }
    }
  });
  sort.addEventListener("change", () => {
    if (records) update({ ...state, sort: sort.value, page: 1 });
  });
  window.addEventListener("popstate", () => {
    state = readUrl();
    if (records) render();
  });

  async function load() {
    state = readUrl();
    try {
      const response = await fetch(new URL(body.dataset.index, homeUrl));
      if (!response.ok) throw new Error("Unable to load index");
      const { entries } = await response.json();
      records = prepareSearch(entries);
      entriesById = new Map(entries.map((entry) => [entry.id, entry]));
      render();
    } catch {
      const panel = element("div", "empty");
      panel.append(element("h3", null, "Could not load the catalog"));
      const retry = element("button", "secondary", "Try again");
      retry.type = "button";
      retry.addEventListener("click", () => {
        retry.disabled = true;
        load();
      });
      const source = element("a", "secondary", "View repository ↗");
      source.href = document.querySelector(".top-github").href;
      panel.append(retry, " ", source);
      results.replaceChildren(panel);
    }
  }
  load();
}
