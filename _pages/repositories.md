---
layout: page
permalink: /repositories/
title: repositories
description: Open-source projects I build and/or contribute to across different organizations.
nav: true
nav_order: 3
bare: true
---

<div class="repo-grid">
{% for repo in site.data.repositories.github_repos %}{% include repository/repo.liquid repository=repo %}{% endfor %}
</div>

<script defer src="{{ '/assets/js/repositories.js' | relative_url | bust_file_cache }}"></script>
