(() => {
  const grid = document.getElementById("articleGrid");
  const featured = document.getElementById("featuredArticles");
  const filters = document.getElementById("categoryFilters");
  const search = document.getElementById("searchInput");
  const empty = document.getElementById("emptyState");
  const dialog = document.getElementById("articleDialog");
  const dialogContent = document.getElementById("dialogContent");
  let activeCategory = "All";

  const esc = value => String(value ?? "").replace(/[&<>"']/g, ch => ({
    "&":"&amp;", "<":"&lt;", ">":"&gt;", '"':"&quot;", "'":"&#39;"
  }[ch]));
  const categories = ["All", ...new Set(articles.map(a => a.category))];

  function articleCard(article, isFeatured = false, index = 0) {
    if (isFeatured) {
      return `<div class="featured-card">
        <div><p class="eyebrow">FEATURED · ${esc(article.category)}</p>
        <button class="featured-open" data-open="${esc(article.id)}"><h3>${esc(article.title)}</h3></button>
        <p>${esc(article.excerpt)}</p></div>
        <div class="featured-meta"><span>${esc(article.date)}</span><span>${article.readingTime} MIN READ</span></div>
      </div>`;
    }
    return `<article class="article-card">
      <span class="card-category">${esc(article.category)}</span>
      <h3>${esc(article.title)}</h3>
      <p class="excerpt">${esc(article.excerpt)}</p>
      <div class="card-bottom"><span>${esc(article.date)} · ${article.readingTime} min read</span>
      <button class="read-button" data-open="${esc(article.id)}">Read article ↗</button></div>
    </article>`;
  }

  function renderFeatured() {
    const picks = articles.filter(a => a.featured).slice(0, 2);
    featured.innerHTML = picks.length ? picks.map((a,i) => articleCard(a,true,i)).join("") : "<p class='empty-state'>Featured articles will appear here.</p>";
  }
  function renderFilters() {
    filters.innerHTML = categories.map(c => `<button class="filter-btn ${c===activeCategory?"active":""}" type="button" data-category="${esc(c)}" aria-pressed="${c===activeCategory}">${esc(c)}</button>`).join("");
  }
  function renderArticles() {
    const term = search.value.trim().toLowerCase();
    const matches = articles.filter(a => (activeCategory === "All" || a.category === activeCategory) &&
      [a.title,a.category,a.excerpt,...(a.body||[]).map(x=>typeof x==="string"?x:x.heading||"")].join(" ").toLowerCase().includes(term));
    grid.innerHTML = matches.map(a => articleCard(a)).join("");
    empty.hidden = matches.length > 0;
  }
  function openArticle(id) {
    const a = articles.find(item => item.id === id);
    if (!a) return;
    const body = (a.body || []).map(part => typeof part === "string" ? `<p>${esc(part)}</p>` : `<h2>${esc(part.heading)}</h2>`).join("");
    const refs = (a.references || []).map(ref => `<li>${esc(ref.label)} ${ref.url ? `<a href="${esc(ref.url)}" target="_blank" rel="noopener noreferrer">View source ↗</a>` : ""}</li>`).join("");
    dialogContent.innerHTML = `<p class="eyebrow">${esc(a.category)}</p><h1 id="dialogTitle">${esc(a.title)}</h1>
      <div class="dialog-meta">${esc(a.date).toUpperCase()} &nbsp; · &nbsp; ${a.readingTime} MIN READ</div>
      <div class="article-body">${body}</div>
      ${refs ? `<section class="references"><h2>References & further reading</h2><ol>${refs}</ol></section>` : ""}`;
    dialog.showModal();
    dialog.scrollTop = 0;
  }

  document.addEventListener("click", event => {
    const open = event.target.closest("[data-open]");
    if (open) openArticle(open.dataset.open);
    const category = event.target.closest("[data-category]");
    if (category) { activeCategory = category.dataset.category; renderFilters(); renderArticles(); }
  });
  search.addEventListener("input", renderArticles);
  document.getElementById("closeDialog").addEventListener("click", () => dialog.close());
  dialog.addEventListener("click", event => { if (event.target === dialog) dialog.close(); });

  const themeToggle = document.getElementById("themeToggle");
  const savedTheme = localStorage.getItem("mm-theme");
  if (savedTheme === "dark") document.documentElement.dataset.theme = "dark";
  function updateThemeLabel() {
    const dark = document.documentElement.dataset.theme === "dark";
    themeToggle.querySelector(".theme-label").textContent = dark ? "Light mode" : "Dark mode";
    themeToggle.setAttribute("aria-label", dark ? "Switch to light mode" : "Switch to dark mode");
  }
  themeToggle.addEventListener("click", () => {
    const dark = document.documentElement.dataset.theme !== "dark";
    if (dark) document.documentElement.dataset.theme = "dark";
    else delete document.documentElement.dataset.theme;
    localStorage.setItem("mm-theme", dark ? "dark" : "light");
    updateThemeLabel();
  });
  updateThemeLabel();
  document.getElementById("year").textContent = new Date().getFullYear();
  renderFeatured(); renderFilters(); renderArticles();
})();