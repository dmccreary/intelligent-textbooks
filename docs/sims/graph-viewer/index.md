---
title: "Learning Graph Viewer"
description: "An interactive vis-network viewer for the 150-concept learning graph of Building Intelligent Textbooks, with concept search, category filters and live node and edge statistics."
image: /sims/graph-viewer/graph-viewer.png
og:image: /sims/graph-viewer/graph-viewer.png
twitter:image: /sims/graph-viewer/graph-viewer.png
social:
  cards: false
quality_score: 100
---
# Learning Graph Viewer

<iframe src="main.html" width="100%" height="604" scrolling="no"></iframe>

[Run the Learning Graph Viewer Fullscreen](main.html){ .md-button .md-button--primary }

Copy this iframe to your website:

```html
<iframe src="https://dmccreary.github.io/intelligent-textbooks/sims/graph-viewer/main.html" width="100%" height="604" scrolling="no"></iframe>
```

## Description

This interactive viewer lets you explore the learning graph for *Building Intelligent Textbooks*:
150 concepts and their 180 dependencies, drawn from the data in the [learning-graph](../learning-graph/index.md)
MicroSim. A learning graph is a directed graph in which an arrow from one concept to another means
"you need to understand this first". The graph renders on an aliceblue canvas so it stays legible
when embedded on a dark background.

### Features

- **Search:** type in the search box to find specific concepts and click a result to focus on that node.
- **Category filtering:** use the checkboxes to show or hide groups of related concepts, or the *Check All* / *Uncheck All* buttons for bulk changes.
- **Interactive navigation:** click and drag to pan, scroll to zoom, and click a node to highlight its connections. Labels appear as you zoom in, so zoom toward a cluster to read the concept names.
- **Statistics:** the sidebar shows real-time counts of visible nodes, visible edges and foundational concepts.

### Graph Structure

- **Foundational concepts** (left side): prerequisites that have no dependencies of their own.
- **Advanced concepts** (right side): topics that build on multiple prerequisites.
- **Edges:** arrows point from a concept to its prerequisites.
- **Node size:** larger labels belong to concepts with a higher Concept Impact Score (how many other concepts depend on them).

## Lesson Plan

### Learning Objectives

After using this MicroSim, students will be able to:

- **Identify** (Remember) the foundational concepts that have no prerequisites.
- **Trace** (Analyze) a prerequisite path from a foundational concept to an advanced one.
- **Compare** (Analyze) the number and density of concepts in different categories.
- **Propose** (Evaluate) a learning order for a new student based on the graph.

### Target Audience

Instructional designers, teachers and college students who are planning or studying a course sequence.

### Prerequisites

Familiarity with the idea of a prerequisite. No graph theory is required.

### Activities

1. **Orient (5 min).** Find two foundational concepts and one advanced concept using the search box.
2. **Trace (10 min).** Pick an advanced concept and follow its arrows back to the foundations. How many steps is the longest path?
3. **Filter (10 min).** Uncheck all categories and enable them one at a time. Which category has the most cross-category dependencies?
4. **Plan (10 min).** Write a six-concept study path for a beginner and justify the order using the arrows.

### Assessment

Have each student submit a prerequisite path of at least four concepts with a one-sentence reason for each link,
and one concept they would reorder in the book with an explanation.

## References

1. [Knowledge space](https://en.wikipedia.org/wiki/Knowledge_space) - 2024 - Wikipedia - The theory of prerequisite structures that underlies learning graphs.
2. [vis-network documentation](https://visjs.github.io/vis-network/docs/network/) - 2024 - vis.js - The library used to draw and interact with the graph.
3. [Learning Graph](../../learning-graph/index.md) - 2026 - Building Intelligent Textbooks - How this graph was generated and validated.
