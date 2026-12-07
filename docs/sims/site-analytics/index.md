---
title: "Intelligent Textbook Page Views"
description: "Interactive Chart.js bar chart of Google Analytics page views over the last 90 days for every published intelligent textbook, ranked from most to least visited."
image: /sims/site-analytics/site-analytics.png
og:image: /sims/site-analytics/site-analytics.png
twitter:image: /sims/site-analytics/site-analytics.png
social:
   cards: false
quality_score: 100
---

# Intelligent Textbook Page Views

<iframe src="main.html" width="100%" height="2008" scrolling="no"></iframe>

[Run Intelligent Textbook Page Views Fullscreen](main.html){ .md-button .md-button--primary }

Copy this iframe to your website:

```html
<iframe src="https://dmccreary.github.io/intelligent-textbooks/sims/site-analytics/main.html" width="100%" height="2008" scrolling="no"></iframe>
```

## Description

This chart shows Google Analytics page-view totals for the **last 90 days**
across every published intelligent textbook in the collection. Each bar is one
textbook, ranked from most-visited to least-visited, with the exact count
labeled at the end of the bar.

The chart loads its data at runtime from
[`ga4-pageviews-results.csv`](ga4-pageviews-results.csv) in this same directory,
so refreshing the report (see below) updates the chart with no code changes.

### How to Use

- **Hover** over any bar to see its exact page-view count in a tooltip.
- Bars are **sorted descending**, so the most-used textbooks appear at the top.
- The subtitle reports the number of textbooks and the combined total.

### Height and Data Size

The chart reserves 20 pixels per bar, so the iframe height depends on the number of rows in the CSV
(93 textbooks in the 1 Dec 2026 report give a 2004 pixel chart and a 2008 pixel iframe). If a refresh adds or
removes textbooks, update the iframe `height` here and the `CANVAS_HEIGHT` value in `site-analytics.js`
and `canvasHeight` in `metadata.json` to match (20 pixels per row).

Page views count every page load, not unique readers, and may include visits by the textbook's author and by automated
traffic that runs JavaScript, so treat the totals as relative indicators of use rather than audience size.

## How the Data Is Generated

The CSV is produced by `src/site-analytics/ga4-pageviews-report.py`, which:

1. Scans every `~/Documents/ws/*/mkdocs.yml` for its Google Analytics property ID.
2. Maps each ID to its numeric GA4 property via the Analytics Admin API.
3. Queries the GA4 Data API for `screenPageViews` over the last 90 days.

To refresh this chart, regenerate and copy the CSV:

```bash
conda activate google-analytics
python src/site-analytics/ga4-pageviews-report.py --csv
cp src/site-analytics/ga4-pageviews-results.csv docs/sims/site-analytics/
```

See `src/site-analytics/README.md` for full setup details.

## Lesson Plan

This MicroSim doubles as a **data-literacy** example: reading and interpreting a
ranked horizontal bar chart.

### Learning Objectives

After using this MicroSim, learners will be able to:

1. **Interpret** a ranked horizontal bar chart to identify the most-visited and least-visited textbooks.
2. **Estimate** a bar's value from the axis and verify it against the labeled page-view count.
3. **Compare** textbooks by page views and **explain** at least three factors besides content quality that can cause traffic to differ.

### Target Audience

Educators, textbook authors and data-literacy learners at the undergraduate or professional-development level. Duration: 5-10 minutes.

### Prerequisites

- Reading a bar chart and its axis
- Basic idea of what a page view is

### Activities

1. **Read the ranking** (2 min): Identify the three most-visited and three
   least-visited textbooks.
2. **Estimate vs. exact** (3 min): Estimate a mid-range bar's value from the
   axis, then hover to check against the labeled count.
3. **Interpret** (5 min): Discuss why traffic varies — topic popularity,
   publication date, promotion, and content depth.

### Assessment

- Learners list the top three and bottom three textbooks without hovering.
- Learners' estimates fall within about 10% of the labeled count for a chosen mid-range bar.
- Learners write two or three sentences explaining why a recently published textbook might show fewer page views than an older one.

## References

1. [Chart.js Documentation](https://www.chartjs.org/docs/latest/) - Chart.js project - documentation for the charting library used by this MicroSim.
2. [Chart.js Bar Chart (horizontal)](https://www.chartjs.org/docs/latest/charts/bar.html#horizontal-bar-chart) - Chart.js project - the `indexAxis: 'y'` horizontal bar configuration used here.
3. [chartjs-plugin-datalabels](https://chartjs-plugin-datalabels.netlify.app/) - Chart.js community plugin - draws the exact count at the end of each bar.
4. [GA4 Data API](https://developers.google.com/analytics/devguides/reporting/data/v1) - Google - the API that produces the `screenPageViews` totals in the CSV.
