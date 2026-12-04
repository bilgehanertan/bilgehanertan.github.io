---
layout: page
permalink: /cv/
title: CV
nav: true
nav_order: 4
description: Curriculum Vitae
bare: true
---

{% assign cv_url = site.data.socials.cv_pdf | relative_url %}

<div class="cv-actions mono">
  <a class="btn btn-strong" href="{{ cv_url }}" download>Download PDF <span class="arr" aria-hidden="true">↓</span></a>
  <a class="btn" href="{{ cv_url }}" target="_blank" rel="noopener">Open in a new tab <span class="arr" aria-hidden="true">↗</span></a>
</div>

<iframe class="cv-frame" src="{{ cv_url }}#navpanes=0&view=FitH" title="CV of {% include name.liquid %} (PDF)" loading="lazy"></iframe>
