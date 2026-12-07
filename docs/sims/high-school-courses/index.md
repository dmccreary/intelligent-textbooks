---
title: "High School Courses Dependency Graph"
description: "Interactive vis-network graph of the prerequisite relationships among 39 typical high school courses, with a left-to-right hierarchical layout and a force-directed layout."
image: /sims/high-school-courses/high-school-courses.png
og:image: /sims/high-school-courses/high-school-courses.png
twitter:image: /sims/high-school-courses/high-school-courses.png
social:
  cards: false
quality_score: 100
---
# High School Courses Dependency Graph

<iframe src="main.html" width="100%" height="604"></iframe>

[Run High School Courses Dependency Graph Fullscreen](main.html){ .md-button .md-button--primary }

Copy this iframe to your website:

```html
<iframe src="https://dmccreary.github.io/intelligent-textbooks/sims/high-school-courses/main.html" width="100%" height="604"></iframe>
```

## Description

An interactive visualization tool that maps the prerequisite relationships between typical high school courses. This MicroSim helps students, parents, and educators understand course sequencing and plan academic pathways through high school. The graph has 39 courses and 37 prerequisite arrows. An arrow points from a course to a more advanced course that typically comes later.

### Features

- **Interactive Graph Visualization**: Explore course dependencies using the vis-network library
- **Two Layout Modes**:
    - **Left to Right**: Hierarchical layout showing progression from foundational to advanced courses
    - **Force Directed**: Physics-based layout that clusters related courses naturally
- **Color-Coded Levels**: Each course is color-coded by level (red for foundational courses, progressing through orange, yellow, and green, to cyan for the most advanced)
- **Size Indicates Impact**: Node size reflects the number of courses that depend on it (for example, Algebra I is large because 11 courses list it as a prerequisite)
- **Draggable Nodes**: In Force Directed mode, drag nodes to reposition them - physics will readjust for 5 seconds
- **Navigation Controls**: Pan, zoom, and navigate the graph with the mouse, the on-screen buttons, or the keyboard

### How to Use

1. **View Dependencies**: Arrows point from prerequisite courses to dependent courses
2. **Switch Layouts**: Use the radio buttons to toggle between Left to Right and Force Directed views
3. **Interact with Nodes**:
    - Click to select and highlight a course
    - Drag nodes in Force Directed mode to reorganize
4. **Navigate**: Use the mouse wheel to zoom, drag the background to pan, or use the arrow and zoom buttons in the corners of the graph

### Educational Value

This visualization helps answer questions like:

- What courses do I need before taking AP Calculus AB?
- Which courses depend on Algebra I?
- What's the typical sequence for science courses?
- How do different subject areas progress through high school?

### Course Categories

The graph includes courses from:

- **Mathematics**: Algebra I, Geometry, Algebra II, Pre-Calculus / Trig, AP Calculus AB, Statistics, AP Statistics
- **Science**: Biology, Chemistry, Physics, Environmental Science, AP Biology
- **English/Language Arts**: English 9, English 10, American Literature, World Literature / Composition, AP English Lang & Comp
- **Social Studies**: World History / World Geo, U.S. History, Government / Civics, Economics, Psychology / Sociology, AP U.S. History, AP Government & Politics, AP Psychology
- **World Languages**: Spanish I, Spanish II
- **Arts**: Art I (Foundations), Graphic Design / Digital Media, Band / Orchestra / Choir
- **Technology**: Computer Apps / Intro Tech, Computer Programming, Engineering / Robotics
- **Business**: Business / Marketing Fundamentals, Accounting, Personal Finance
- **Other**: Physical Education (PE), Health Education, Culinary Arts / FACS

### Insights

- **Algebra I is foundational**: 11 courses directly depend on it (Geometry, Algebra II, Biology, Chemistry, Physics, Economics, Graphic Design / Digital Media, Computer Programming, Engineering / Robotics, Accounting, and Personal Finance)
- **Math sequence**: Algebra II is the hub of the upper math courses, leading to Pre-Calculus / Trig, Statistics, and AP Statistics. Geometry is a terminal course in this graph.
- **AP courses sit at the end of their sequences**: AP English Lang & Comp has three direct prerequisites (English 10, American Literature, and World Literature / Composition), while AP Biology and AP Psychology each have two.
- **Interdisciplinary connections**: Math skills support science, technology, business, and social science courses
- **Standalone courses**: Physical Education, Health Education, Band / Orchestra / Choir, and Culinary Arts / FACS have no prerequisite arrows in or out of them.

### Technical Details

- **Library**: [vis-network](https://visjs.github.io/vis-network/docs/network/) for graph visualization
- **Layout Algorithms**:
    - Hierarchical (left to right) using the `level` value of each course
    - ForceAtlas2-based physics for organic clustering
- **Data Format**: `data.json` with `nodes` (courses and levels) and `edges` (prerequisites)
- **Responsive**: Adapts to different screen sizes

## Lesson Plan

### Learning Objectives

After using this MicroSim, students will be able to:

- **Identify** the prerequisite courses that must be completed before a target course such as AP Calculus AB.
- **Trace** a multi-year pathway from a foundational ninth-grade course to an advanced course by following the arrows.
- **Explain** why a course with many outgoing arrows, such as Algebra I, is foundational for many subject areas.
- **Plan** a four-year course sequence that satisfies the prerequisites shown in the graph.

### Target Audience

Middle school and high school students, their parents or guardians, school counselors, and curriculum planners.

### Prerequisites

- Familiarity with the names of typical high school courses
- No prior knowledge of graph theory is needed. The only idea required is that an arrow means "comes before."

### Activities

1. **Find your starting point (5 min).** In the Left to Right layout, locate the courses you have already taken and the red ninth-grade courses at the left edge.
2. **Trace a pathway (10 min).** Choose a goal course, such as AP Calculus AB or AP Biology, and follow the arrows backward to list every prerequisite.
3. **Compare layouts (5 min).** Switch to Force Directed and drag Algebra I. Observe how many courses move with it, then discuss what that tells you about its impact.
4. **Draft a four-year plan (15 min).** Using the graph, write a plan for grades 9-12 that reaches a goal course without skipping any prerequisite.

### Assessment

- Ask students to list the prerequisites of a named course and to justify each one.
- Ask students to identify which two courses with the most outgoing arrows are most important to take early, and to explain their choice.
- Ask students to critique the graph: which prerequisite arrows would their own school add or remove?

## References

1. [vis-network Documentation](https://visjs.github.io/vis-network/docs/network/) - vis.js community - documentation for the network library, including hierarchical layout and physics options
2. [Prerequisite](https://en.wikipedia.org/wiki/Prerequisite) - Wikipedia - background on prerequisite requirements in education
3. [Directed graph](https://en.wikipedia.org/wiki/Directed_graph) - Wikipedia - the graph structure used to model course dependencies
4. [Learning Graphs](../../concepts/learning-graph.md) - this textbook - how concept dependency graphs are used in intelligent textbooks
