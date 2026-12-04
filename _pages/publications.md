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
{% assign this_year = site.time | date: '%Y' | plus: 0 %}

<div class="pub-tools mono">
  <span>{{ paper_total }} papers</span>
  {% include bib_search.liquid %}
</div>

{% for y in (1990..this_year) reversed %}
{% assign year = y | append: '' %}
{% capture year_count %}{% bibliography_count --query @*[year={{ year }}]* %}{% endcapture %}
{% assign year_count = year_count | plus: 0 %}
{% if year_count > 0 %}

<section class="pub-year" aria-labelledby="y{{ year }}">
  <div class="year-head">
    <h2 id="y{{ year }}">{{ year }}</h2>
    <span class="mono">{{ year_count }} {% if year_count == 1 %}paper{% else %}papers{% endif %}</span>
  </div>
  {% bibliography --group_by none --query @*[year={{ year }}]* %}
</section>
{% endif %}
{% endfor %}

<p class="lede mono" id="bibsearch-empty" hidden>No papers match this filter.</p>
