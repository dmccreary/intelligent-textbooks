---
title: "Workflow for Generating Intelligent Textbooks"
description: "An interactive infographic of the workflow used to create an intelligent textbook, from the course description through concept enumeration and the learning graph to chapters, glossary, FAQ, MicroSims and assessments."
image: /sims/book-gen-workflow/book-gen-workflow.png
og:image: /sims/book-gen-workflow/book-gen-workflow.png
twitter:image: /sims/book-gen-workflow/book-gen-workflow.png
social:
  cards: false
quality_score: 95
---
# Book Build Workflow

<iframe src="main.html" width="100%" height="604" scrolling="no"></iframe>

[Run the Book Build Workflow Fullscreen](main.html){ .md-button .md-button--primary }

Copy this iframe to your website:

```html
<iframe src="https://dmccreary.github.io/intelligent-textbooks/sims/book-gen-workflow/main.html" width="100%" height="604" scrolling="no"></iframe>
```

## Description

This interactive infographic summarizes the workflow used to generate an intelligent textbook with generative AI.
The diagram has three rows:

1. **Row 1 - the path to the Learning Graph**: Course Description, 2001 Bloom Taxonomy, Concept Enumeration, Concept Dependencies and Learning Graph, with a Concept Taxonomy step that feeds the graph so concepts can be color-coded.
2. **Row 2 - book-level content** that the learning graph powers: Chapters and Sections, Glossary of Terms, Word Cloud, FAQ and Summaries.
3. **Row 3 - chapter-level content**: Figures, Diagrams and Charts, Interactive Infographics, MicroSims, Graphic Novel Stories and Assessments.

### How to Use

- **Hover** over any box to read a description of that step in the panel at the bottom of the canvas.
- **Click** a box that shows a pointer cursor to open the matching documentation page in a new tab. Boxes without a documentation page do not open a link.
- The layout is responsive and resizes with its container.

## Lesson Plan

### Learning Objectives

After using this MicroSim, students will be able to:

- **Trace** the textbook-generation pipeline from the course description to the learning graph
- **Identify** the book-level and chapter-level components that a learning graph powers
- **Explain** why a detailed course description (audience, prerequisites, objectives and scope) must come first
- **Describe** how Bloom's Taxonomy is used early in the pipeline to organize learning objectives into six cognitive levels

### Target Audience

Educators, instructional designers, authors and students who want to build an intelligent textbook or understand how one is built.

### Prerequisites

- Basic familiarity with what an intelligent textbook is (see [Five Levels of Intelligent Textbooks](../book-levels/index.md))
- Familiarity with learning objectives and Bloom's Taxonomy is helpful (see [Bloom's Taxonomy](../blooms-taxonomy/index.md))

### Activities

1. **Explore (5 min)**: Hover over every box, from left to right across Row 1 and then Rows 2 and 3.
2. **Sequence (5 min)**: Without looking, list the Row 1 steps in order and explain why each depends on the one before it.
3. **Investigate (10 min)**: Click three boxes and read the documentation pages. Write one sentence on what each output contributes to the book.
4. **Plan (10 min)**: Write a two-paragraph course description for a topic of your choice that includes audience, prerequisites, objectives and scope.

### Assessment

- Ask students to draw the three-row workflow from memory.
- Ask students to explain what would go wrong if concept dependencies were skipped before building the learning graph.
- Ask students to match each output (glossary, FAQ, MicroSims and so on) with the workflow step that supplies its input.

## Related Pages

- [Workflow Introduction](../../workflow/index.md)
- [Course Description](../../workflow/course-description.md)
- [Learning Graph](../../workflow/learning-graph.md)

## References

1. [Intelligent Textbook Workflow](https://dmccreary.github.io/intelligent-textbooks/workflow/) - 2025 - Intelligent Textbooks site - step-by-step documentation for each box in this diagram
2. [Bloom's taxonomy - Wikipedia](https://en.wikipedia.org/wiki/Bloom%27s_taxonomy) - ongoing - Wikipedia - background on the taxonomy used in the second step
3. [Knowledge space - Wikipedia](https://en.wikipedia.org/wiki/Knowledge_space) - ongoing - Wikipedia - the prerequisite-structure theory behind learning graphs
4. [ISO/IEC 11179 - Wikipedia](https://en.wikipedia.org/wiki/ISO/IEC_11179) - ongoing - Wikipedia - the metadata standard used for glossary definitions
5. [p5.js Reference](https://p5js.org/reference/) - ongoing - p5.js - documentation for the library that powers this MicroSim
