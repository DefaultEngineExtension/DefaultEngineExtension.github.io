// Packaged routing data. No remote code, destination URLs or provider preferences are trusted.
(() => {
  const ENGINES = Object.freeze([
  {
    "id": "google",
    "name": "Google",
    "mark": "G",
    "background": "#fff",
    "color": "#4285f4",
    "searchUrl": "https://www.google.com/search",
    "queryParam": "q"
  },
  {
    "id": "bing",
    "name": "Bing",
    "mark": "b",
    "background": "#e9f8fb",
    "color": "#05829d",
    "searchUrl": "https://www.bing.com/search",
    "queryParam": "q"
  },
  {
    "id": "duckduckgo",
    "name": "DuckDuckGo",
    "mark": "D",
    "background": "#fff0e9",
    "color": "#de5835",
    "searchUrl": "https://duckduckgo.com/",
    "queryParam": "q"
  },
  {
    "id": "yahoo",
    "name": "Yahoo",
    "mark": "Y!",
    "background": "#f3e9ff",
    "color": "#6001d2",
    "searchUrl": "https://search.yahoo.com/search",
    "queryParam": "p"
  },
  {
    "id": "qwant",
    "name": "Qwant",
    "mark": "Q",
    "background": "#f2ecff",
    "color": "#5c19c7",
    "searchUrl": "https://www.qwant.com/",
    "queryParam": "q"
  },
  {
    "id": "perplexity",
    "name": "Perplexity",
    "mark": "✳",
    "background": "#e7f7f5",
    "color": "#177f83",
    "searchUrl": "https://www.perplexity.ai/search",
    "queryParam": "q"
  },
  {
    "id": "startpage",
    "name": "Startpage",
    "mark": "S",
    "background": "#e9efff",
    "color": "#5165dc",
    "searchUrl": "https://www.startpage.com/sp/search",
    "queryParam": "query"
  },
  {
    "id": "ecosia",
    "name": "Ecosia",
    "mark": "E",
    "background": "#e8f5e9",
    "color": "#008009",
    "searchUrl": "https://www.ecosia.org/search",
    "queryParam": "q"
  },
  {
    "id": "brave",
    "name": "Brave",
    "mark": "Br",
    "background": "#fff0ea",
    "color": "#f25432",
    "searchUrl": "https://search.brave.com/search",
    "queryParam": "q"
  }
].map(engine => Object.freeze(engine)));
  function buildSearchUrl(engineId, query) {
    const engine = ENGINES.find(item => item.id === engineId);
    if (!engine) throw new Error("Unknown search engine");
    if (typeof query !== "string") throw new Error("Invalid search query");
    const target = new URL(engine.searchUrl);
    target.searchParams.set(engine.queryParam, query);
    return target.href;
  }
  function destinationFor(source, engineId) {
    const url = new URL(source);
    if (url.origin !== "https://defaultsearch.online" || url.pathname !== "/search/") return null;
    const query = url.searchParams.get("q");
    if (!query || !query.trim()) return null;
    const activeId = ENGINES.some(engine => engine.id === engineId) ? engineId : "google";
    return buildSearchUrl(activeId, query);
  }
  Object.defineProperty(globalThis, "DefaultSearch", {
    value: Object.freeze({ENGINES, buildSearchUrl, destinationFor}),
    writable: false, configurable: false
  });
})();
