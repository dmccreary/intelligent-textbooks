---
title: "Learning Graph Data and Viewer"
description: "The original learning graph viewer and data files for Building Intelligent Textbooks, a vis-network diagram of the top concepts and their prerequisite dependencies, color coded by taxonomy category."
image: /sims/learning-graph/learning-graph.png
og:image: /sims/learning-graph/learning-graph.png
twitter:image: /sims/learning-graph/learning-graph.png
social:
  cards: false
quality_score: 100
---
# Learning Graph Data and Viewer

<iframe src="main.html" width="100%" height="824" scrolling="no"></iframe>

[Run the Learning Graph Viewer Fullscreen](main.html){ .md-button .md-button--primary }

Copy this iframe to your website:

```html
<iframe src="https://dmccreary.github.io/intelligent-textbooks/sims/learning-graph/main.html" width="100%" height="824" scrolling="no"></iframe>
```

## Description

This directory holds the concept dependency data for *Building Intelligent Textbooks* and the original
vis-network viewer that draws it. Each dot is a concept, each arrow points from a concept to a prerequisite it
depends on, and the color of a dot shows its taxonomy category (see the legend on the left). Foundational concepts
are pinned to the left edge and goal concepts to the right edge, so the graph reads from basic ideas to advanced ones.

The newer [Graph Viewer](../graph-viewer/index.md) adds search, category filters and statistics. The older address
`graph-viewer.html` still works and redirects to `main.html`.

### Data Files

| File | Purpose |
|------|---------|
| `intelligent-textbooks.csv` | Concept list with dependencies and taxonomy IDs. The source of truth, easy to edit in a spreadsheet. |
| `intelligent-textbooks.json` | The same graph in vis-network `nodes` / `edges` format, read by the viewer. |
| `concept-labels.csv` | Concept labels. |
| `dependencies.csv` | Concept dependency pairs. |
| `topic-headers.csv` | Taxonomy category names. |

### How to Use

1. Wait a few seconds for the physics layout to settle.
2. Drag to pan and scroll to zoom. Drag a dot to rearrange it.
3. Use the legend to match a dot color to its category.
4. Use the hamburger button to collapse the sidebar and give the graph more room.

## Lesson Plan

### Learning Objectives

After using this MicroSim, students will be able to:

- **Describe** (Understand) what a node and a directed edge represent in a learning graph.
- **Identify** (Remember) the foundational and goal concepts of a course.
- **Analyze** (Analyze) which categories depend most heavily on other categories.

### Target Audience

Instructional designers, teachers and college students.

### Prerequisites

Familiarity with the idea of prerequisites between topics.

### Activities

1. **Read the legend (5 min).** Which category has the most concepts in the picture?
2. **Follow an arrow (10 min).** Pick any dot and name its direct prerequisites.
3. **Find the bridges (10 min).** Look for concepts that connect two differently colored clusters and explain why they link them.

### Assessment

Students sketch a six-concept learning graph for a topic they know well and mark its foundational and goal concepts.

## References

1. [Knowledge space](https://en.wikipedia.org/wiki/Knowledge_space) - 2024 - Wikipedia - Mathematical theory behind prerequisite structures.
2. [vis-network documentation](https://visjs.github.io/vis-network/docs/network/) - 2024 - vis.js - Library used to draw the graph.
3. [Learning Graph](../../learning-graph/index.md) - 2026 - Building Intelligent Textbooks - How the learning graph was generated and checked.
