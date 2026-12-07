---
title: "Book Concept Count Histogram"
description: "Chart.js histogram of the distribution of concept counts across 55 intelligent textbooks, binned into 15 equal-width ranges, with hover tooltips that list the books in each bin."
image: /sims/concept-count-histogram/concept-count-histogram.png
og:image: /sims/concept-count-histogram/concept-count-histogram.png
twitter:image: /sims/concept-count-histogram/concept-count-histogram.png
social:
  cards: false
quality_score: 100
---
# Book Concept Count Histogram

<iframe src="main.html" width="100%" height="458" scrolling="no"></iframe>

[Run Book Concept Count Histogram Fullscreen](main.html){ .md-button .md-button--primary }

Copy this iframe to your website:

```html
<iframe src="https://dmccreary.github.io/intelligent-textbooks/sims/concept-count-histogram/main.html" width="100%" height="458" scrolling="no"></iframe>
```

## Description

This histogram visualizes the number of concepts in each of 55 intelligent
textbooks generated using the Learning Graph Generator. Each book's
concept count comes from its `docs/learning-graph/concept-list.md` file
and is summarized in
[book-concept-counts.csv](../concept-analytics/book-concept-counts.csv).

The horizontal axis is divided into 15 equal-width bins (about 29 concepts wide)
covering the observed range of 140 to 580 concepts. The vertical axis is the number
of books that fall into each bin. A summary line under the chart shows the number
of books, the minimum, maximum, mean (280), and median (250).

### How to Use

1. Hover over (or tap) any bar to see the exact concept range, the number of books in that bin, and the names of the books (up to 8) along with their concept counts.
2. Compare bar heights to find the most common concept-count range.
3. Look at the right side of the chart for the textbooks with unusually large concept inventories.

### How to Read It

- A bin labeled `199-228`, for example, contains every book whose
  concept count is at least 199 and less than 228 (the last bin also includes the maximum, 580).
- The tallest bin (`199-228`, 22 books) marks the most common concept-count range. 18 of the 55 books have exactly 200 concepts.
- Outliers on the right tail are textbooks with unusually large
  concept inventories (Information Systems at 580, Learning Linux at 550,
  Bioinformatics at 480, and Token Efficiency at 475).
- The single book in the leftmost bin is the lowest-count textbook
  (Unicorns and Other Mythical Beasts at 140).
- The mean (280) is higher than the median (250) because a few very large books pull the average up. This is the signature of a right-skewed distribution.

### Data Source

Concept counts are extracted from each textbook's
`docs/learning-graph/concept-list.md` by counting unique numbered list
items. The summary CSV lives at
[/sims/concept-analytics/book-concept-counts.csv](../concept-analytics/book-concept-counts.csv).
The counts are copied into the `books` array at the top of `concept-count-histogram.js`.

## Lesson Plan

### Learning Objectives

After using this MicroSim, students will be able to:

- **Interpret** a histogram by relating bin ranges and bar heights to the number of books in each range.
- **Identify** the most common concept-count range and the outliers in the distribution.
- **Compare** the mean and median and **explain** why the mean is larger for a right-skewed distribution.
- **Analyze** what the spread of concept counts says about the scope of the textbooks in the collection.

### Target Audience

Undergraduate students and educators in data literacy, statistics, or instructional design, and textbook authors who want to judge whether a planned learning graph is typical in size.

### Prerequisites

- Ability to read a bar chart and its axes
- Basic familiarity with the terms mean and median
- Awareness that an intelligent textbook is organized around a learning graph of concepts

### Activities

1. **Predict (3 min).** Before looking at the chart, ask students to sketch the distribution they expect for the concept counts of 55 textbooks.
2. **Explore (7 min).** Hover over every bar and record the number of books in each bin. Identify the tallest bin and the empty bins.
3. **Explain the skew (5 min).** Discuss why the mean (280) is larger than the median (250) and which books pull the mean up.
4. **Place your own book (5 min).** Ask authors to decide where their planned textbook falls on the chart and whether that concept count matches the scope of their course.

### Assessment

- Ask students to find the bin that contains a named book (for example, Biology at 380) and to state the bin's range.
- Ask students to explain why the first bin is much shorter than the third bin even though the bins have equal width.
- Ask students to describe how the chart would change if the bin count were 5 instead of 15.

## References

1. [Chart.js Documentation](https://www.chartjs.org/docs/latest/) - Chart.js - documentation for the charting library used by this MicroSim
2. [Histogram](https://en.wikipedia.org/wiki/Histogram) - Wikipedia - definition of histograms and the effect of bin width
3. [Skewness](https://en.wikipedia.org/wiki/Skewness) - Wikipedia - why the mean exceeds the median in a right-skewed distribution
4. [Book Concept Counts (CSV)](../concept-analytics/book-concept-counts.csv) - this repository - the data behind the histogram
