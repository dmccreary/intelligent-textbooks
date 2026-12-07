---
title: "Interactive Glossary Word Cloud"
description: "A clickable word cloud of the key terms in an intelligent textbook. Word size shows importance and clicking any word jumps to its entry in the glossary."
image: /sims/word-cloud/word-cloud.png
og:image: /sims/word-cloud/word-cloud.png
twitter:image: /sims/word-cloud/word-cloud.png
social:
  cards: false
quality_score: 95
---
# Interactive Glossary Word Cloud

<iframe src="main.html" width="100%" height="604" scrolling="no"></iframe>

[Run the Word Cloud Fullscreen](main.html){ .md-button .md-button--primary }

Copy this iframe to your website:

```html
<iframe src="https://dmccreary.github.io/intelligent-textbooks/sims/word-cloud/main.html" width="100%" height="604" scrolling="no"></iframe>
```

## Description

A word cloud is a quick visual summary of the most important concepts in a book.
Each word's font size is proportional to a weight that represents how central the
concept is to the textbook, so the biggest words are the ideas a student should
meet first. The terms shown here come from the glossary of this book, and the
cloud is drawn with the [wordcloud2.js](https://github.com/timdream/wordcloud2.js) library.

**How to use it**

1. Look at the cloud and notice which terms are largest. These are the most heavily weighted concepts.
2. Click any word. The page navigates to that term's entry in the [Glossary of Terms](../../glossary.md).
3. Reload the page to see a new random color and layout for every word.

**Concepts illustrated:** term weighting, visual hierarchy, using a glossary as navigation.

The old address `word-cloud.html` still works; it redirects to `main.html`.

## Adding Glossary Links

We can add links from each word to the [Glossary of Terms](../../glossary.md#glossary).

First, we turn off the link decorations in the CSS:

```css
body {
    font-family: Arial, Helvetica, sans-serif;
}
#wordcloud {
    width: 100%;
    height: 600px;
}
#wordcloud a {
    text-decoration: none;
    color: inherit;
}
```

Next, we add a JavaScript function that converts each term into a lower-case
string with dashes in place of spaces and uses it as the glossary anchor.
Navigating `window.top` makes the link open in the full page instead of
inside the iframe:

```javascript
const wordList = wordData.map(([label, weight]) => {
    return [
        label,
        weight,
        () => { (window.top || window).location.href =
            `../../glossary/#${label.replace(/[^\w\s-]/g, '').trim().replace(/\s+/g, '-').toLowerCase()}`; }
    ];
});
```

To use the cloud in your own book, replace the `wordData` list in `main.html`
with `[term, weight]` pairs for your course. Weights between 25 and 70 work well.
The [word cloud prompt](../../prompts/word-cloud.md) shows how to have a
generative AI build the list from your glossary.

## Lesson Plan

### Learning Objectives

After using this MicroSim, students will be able to:

- **Identify** (Remember) the key terms used in building an intelligent textbook.
- **Explain** (Understand) why a term's weight in a word cloud reflects its importance.
- **Use** (Apply) the glossary link from a term to read its definition.

### Target Audience

High school and college students, and instructors who are planning the vocabulary of a new course.

### Prerequisites

None. Students only need to be able to read a short list of technical terms.

### Activities

1. **Predict (3 min).** Before clicking anything, ask students to predict the five most important terms.
2. **Explore (7 min).** Students click five terms they do not know and read each glossary definition.
3. **Discuss (5 min).** Do the largest words match what the class predicted? Which small words surprised them?
4. **Extend (10 min).** Students propose weights for a word cloud of their own course.

### Assessment

Ask each student to list three terms from the cloud with a one-sentence definition in their
own words, and to justify one weight they would change.

## References

1. [wordcloud2.js](https://github.com/timdream/wordcloud2.js) - 2024 - GitHub - The JavaScript library that lays out and renders the cloud.
2. [Word cloud](https://en.wikipedia.org/wiki/Tag_cloud) - 2024 - Wikipedia - Background on tag and word clouds as a visualization.
3. [Glossary of Terms](../../glossary.md) - 2024 - Building Intelligent Textbooks - The source of the terms and the destination of each click.
