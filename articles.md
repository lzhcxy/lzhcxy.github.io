---
layout: default
title: 文章
description: 按时间浏览全部文章。
permalink: /articles/
---
<section class="page-shell container">
  <header class="page-header archive-header">
    <p class="eyebrow">Archive</p>
    <h1>文章</h1>
    <p class="page-deck">写下来的东西，会慢慢长成自己的知识地图。</p>
  </header>

  <div class="archive-list">
    {% if site.posts.size > 0 %}
      {% assign current_year = "" %}
      {% for post in site.posts %}
        {% assign post_year = post.date | date: "%Y" %}
        {% if post_year != current_year %}
          <section class="archive-year" aria-labelledby="year-{{ post_year }}">
            <h2 id="year-{{ post_year }}">{{ post_year }}</h2>
            <div class="archive-entries">
            {% assign current_year = post_year %}
        {% endif %}

            <a class="archive-entry" href="{{ post.url | relative_url }}">
              <time datetime="{{ post.date | date_to_xmlschema }}">{{ post.date | date: "%m.%d" }}</time>
              <span class="archive-title">{{ post.title | escape }}</span>
              <span class="archive-tags">{{ post.categories | join: " · " }}</span>
              <span class="archive-arrow" aria-hidden="true">↗</span>
            </a>

        {% if forloop.last %}
            </div>
          </section>
        {% else %}
          {% assign next_post = site.posts[forloop.index] %}
          {% assign next_year = next_post.date | date: "%Y" %}
          {% if next_year != post_year %}
            </div>
          </section>
          {% endif %}
        {% endif %}
      {% endfor %}
    {% else %}
      <p class="empty-state">还没有文章，第一篇正在路上。</p>
    {% endif %}
  </div>
</section>
