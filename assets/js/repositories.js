// Fills the repository cards from the public GitHub API, cached in localStorage for six hours.
(function () {
  const TTL = 6 * 60 * 60 * 1000;

  const fmt = (n) => (n >= 1000 ? (n / 1000).toFixed(1).replace(/\.0$/, "") + "k" : String(n || 0));

  function apply(card, d) {
    card.querySelector(".repo-desc").textContent = d.description || "No description provided.";
    const lang = card.querySelector(".repo-lang");
    if (d.language) {
      lang.textContent = d.language;
      lang.hidden = false;
    }
    card.querySelector(".repo-stars").textContent = fmt(d.stargazers_count);
    card.querySelector(".repo-forks").textContent = fmt(d.forks_count);
    card.setAttribute("aria-busy", "false");
  }

  function readCache(repo) {
    try {
      const o = JSON.parse(localStorage.getItem("repocache:" + repo));
      return o && o.d ? o : null;
    } catch (e) {
      return null;
    }
  }

  function load(card) {
    const repo = card.dataset.repo;
    const cached = readCache(repo);
    if (cached && Date.now() - cached.t < TTL) return apply(card, cached.d);

    fetch("https://api.github.com/repos/" + repo, { headers: { Accept: "application/vnd.github+json" } })
      .then((r) => (r.ok ? r.json() : Promise.reject(r.status)))
      .then((data) => {
        const d = {
          description: data.description,
          language: data.language,
          stargazers_count: data.stargazers_count,
          forks_count: data.forks_count,
        };
        try {
          localStorage.setItem("repocache:" + repo, JSON.stringify({ t: Date.now(), d }));
        } catch (e) {}
        apply(card, d);
      })
      .catch(() => {
        // Rate-limited or offline: use a stale cache if there is one.
        if (cached) return apply(card, cached.d);
        card.querySelector(".repo-desc").textContent = "View this repository on GitHub.";
        card.setAttribute("aria-busy", "false");
      });
  }

  document.querySelectorAll(".repo[data-repo]").forEach(load);
})();
