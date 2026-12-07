---
title: "Implementation Decision Matrix"
description: "A 3 x 3 decision matrix that helps organizations choose which of the five intelligent textbook levels to target, based on their technical capability and their data and privacy readiness."
image: /sims/implementation-matrix/implementation-matrix.png
og:image: /sims/implementation-matrix/implementation-matrix.png
twitter:image: /sims/implementation-matrix/implementation-matrix.png
social:
  cards: false
quality_score: 100
---
# Implementation Decision Matrix

<iframe src="main.html" width="100%" height="514" scrolling="no"></iframe>

[Run Implementation Decision Matrix Fullscreen](main.html){ .md-button .md-button--primary }

Copy this iframe to your website:

```html
<iframe src="https://dmccreary.github.io/intelligent-textbooks/sims/implementation-matrix/main.html" width="100%" height="514" scrolling="no"></iframe>
```

## Description

This matrix helps organizations decide which intelligent textbook level to target based on their capabilities and infrastructure. It is a static infographic: each of the nine cells names a recommended approach and the level (L1 to L5) it delivers, and three callouts below the grid summarize the main strategic advice. For background on the levels themselves, see [Five Levels of Intelligent Textbooks](../../concepts/five-levels-of-intelligent-textbooks.md).

### How to Use This Matrix

1. Rate your organization's **technical capability and investment** (AI expertise, development resources, LLM access) as Low, Medium, or High. This is the vertical axis.
2. Rate your **data infrastructure and privacy readiness** (privacy compliance, student data infrastructure, LRS capability) as Low, Medium, or High. This is the horizontal axis.
3. Find the cell where the two ratings meet. The cell shows the level to target and a short description of what it involves.
4. Read the three callouts below the grid (Start Here, Leapfrog Option, and Strategic Investment) to understand how to move from your current cell toward a more capable one.

### Axes

- **Y-Axis (Technical Capability)**: AI expertise, development resources, LLM access
- **X-Axis (Data Readiness)**: Privacy compliance, student data infrastructure, LRS capability

### The Nine Cells

| Technical Capability | Low Data Readiness | Medium Data Readiness | High Data Readiness |
|----------------------|--------------------|-----------------------|---------------------|
| **High** | L4 Chatbot Path | L4 Full L4 | L5 Future-Ready |
| **Medium** | L2 Enhanced L2 | L3 Adaptive | L3+ Advanced L3 |
| **Low** | L1 Static | L2 Basic Interactive | L2 + Analytics |

### Key Insights

1. **Start with Level 2**: Most organizations should begin here - low risk, high value
2. **Leapfrog to L4**: High-capability organizations can skip L3's data requirements
3. **L3 is strategic**: Building data infrastructure now positions you for the future

### Strategic Considerations

| Starting Point | Recommended Path |
|----------------|------------------|
| New to ed-tech | L1 → L2 → L3 |
| Strong tech, weak privacy | L2 → L4 (skip L3) |
| Strong privacy compliance | L2 → L3 → L4 |
| Research institution | L3 → L4 → L5 pilots |

## Lesson Plan

### Learning Objectives

After using this MicroSim, students will be able to:

- **Identify** the two axes of the decision matrix: technical capability (AI expertise, LLM access) and data readiness (privacy compliance, student data infrastructure).
- **Explain** why most organizations should begin at Level 2 interactive content before pursuing adaptive or chatbot-enabled textbooks.
- **Evaluate** an organization's position on the matrix to recommend a target intelligent textbook level.
- **Compare** upgrade paths, such as leapfrogging from Level 2 to Level 4 versus the Level 2-3-4 route, based on an organization's privacy compliance strength.

### Target Audience

Instructional designers, school and university administrators, educational technology leaders, and textbook authors who must decide how far to take an intelligent textbook project.

### Prerequisites

- Familiarity with the five levels of intelligent textbooks (static, interactive, adaptive, chatbot, and autonomous)
- Basic awareness of student data privacy requirements

### Activities

1. **Locate your organization (5 min).** Individually, rate your organization's technical capability and data readiness, then find your cell on the matrix.
2. **Compare cells (10 min).** In small groups, pick two cells and explain what an organization would have to add to move from one to the other.
3. **Plan a path (10 min).** Using the Strategic Considerations table, write a recommended L1-to-target roadmap for a case study organization (for example, a rural school district with strong privacy compliance but little AI expertise).
4. **Debate the leapfrog (5 min).** Discuss the risks and benefits of skipping Level 3 when a team has strong technical capability but weak student-data infrastructure.

### Assessment

- Give learners three short organization profiles and ask them to place each on the matrix and justify the recommended level.
- Ask learners to explain, in two or three sentences, why an organization with weak privacy compliance might choose a chatbot (L4) without student tracking.
- Ask learners to describe what infrastructure they would need to build now to be ready for L4 and L5 capabilities later.

## References

1. [Five Levels of Intelligent Textbooks](../../concepts/five-levels-of-intelligent-textbooks.md) - this textbook - defines the five levels that the matrix recommends
2. [Five Levels of Intelligent Textbooks](https://dmccreary.medium.com/five-levels-of-intelligent-textbooks-b81a4c1525a0) - 2024 - Dan McCreary, Medium - the original article describing the maturity model
3. [Experience API (xAPI)](https://en.wikipedia.org/wiki/Experience_API) - Wikipedia - the standard for recording learner activity in a learning record store (LRS)
4. [Family Educational Rights and Privacy Act](https://en.wikipedia.org/wiki/Family_Educational_Rights_and_Privacy_Act) - Wikipedia - the U.S. student-data privacy law behind many data-readiness requirements
