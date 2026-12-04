---
layout: page
permalink: /publications/
title: publications
description: Papers and preprints, newest first.
nav: true
nav_order: 1
bare: true
---

{% capture paper_total %}{% bibliography_count %}{% endcapture %}
{% capture entry_years %}{% bibliography --template bib_year --group_by none %}{% endcapture %}
{% assign years = entry_years | strip_html | split: ' ' | uniq | sort | reverse %}

<div class="pub-tools mono">
  <span>{{ paper_total }} papers</span>
  {% include bib_search.liquid %}
</div>

{% for year in years %}
{% capture year_count %}{% bibliography_count --query @*[year={{ year }}]* %}{% endcapture %}
{% assign year_count = year_count | plus: 0 %}

<section class="pub-year" aria-labelledby="y{{ year }}">
  <div class="year-head">
    <h2 id="y{{ year }}">{{ year }}</h2>
    <span class="mono">{{ year_count }} {% if year_count == 1 %}paper{% else %}papers{% endif %}</span>
  </div>
  {% bibliography --group_by none --query @*[year={{ year }}]* %}
</section>
{% endfor %}

<p class="lede mono" id="bibsearch-empty" hidden>No papers match this filter.</p>
