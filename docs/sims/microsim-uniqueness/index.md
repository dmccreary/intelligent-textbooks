---
title: "MicroSim Uniqueness Interactive Venn Diagram"
description: "An interactive three-circle Venn diagram demonstrating what makes MicroSims unique at the intersection of Simplicity, Accessibility, and AI Generation."
image: /sims/microsim-uniqueness/microsim-uniqueness.png
og:image: /sims/microsim-uniqueness/microsim-uniqueness.png
twitter:image: /sims/microsim-uniqueness/microsim-uniqueness.png
social:
  cards: false
quality_score: 100
---
# MicroSim Uniqueness Interactive Venn Diagram

<iframe src="main.html" width="100%" height="484" scrolling="no"></iframe>

[Run MicroSim Uniqueness Interactive Venn Diagram Fullscreen](main.html){ .md-button .md-button--primary }
[Edit in the p5.js Editor](https://editor.p5js.org/dmccreary/sketches/h-6-1s-qr)

Copy this iframe to your website:

```html
<iframe src="https://dmccreary.github.io/intelligent-textbooks/sims/microsim-uniqueness/main.html" width="100%" height="484" scrolling="no"></iframe>
```

## Description

This interactive MicroSim visualizes the unique position of MicroSims in educational technology through a three-circle Venn diagram. The three circles represent:

- **Simplicity**: Focused simulations with clear parameters, transparent code, and constrained scope
- **Accessibility**: Universal embedding via iframes, works on any device, platform-independent
- **AI Generation**: Created in seconds by language models through standardized patterns

At the center, where all three circles overlap, sits "MicroSims" - representing how these three characteristics uniquely converge to create a new paradigm in educational content.

### How to Use

Hover your mouse over (or tap) different regions of the Venn diagram to learn about:

- Individual characteristics (single circles)
- Pairwise combinations (two-circle overlaps)
- The unique convergence (center where all three meet)

Each region displays an explanation in the panel below the diagram, based on the *What Makes MicroSims Unique* article.

### Educational Value

This MicroSim demonstrates:

1. **Visual representation of concepts**: Complex relationships shown through overlapping circles
2. **Interactive learning**: Hover interactions reveal detailed information
3. **Set theory**: Visual representation of intersections and unions
4. **Educational technology taxonomy**: Understanding how different characteristics combine

## Lesson Plan

### Learning Objectives

After using this MicroSim, students will be able to:

- **Define** the three characteristics that make MicroSims unique: simplicity, accessibility, and AI generation
- **Interpret** a three-circle Venn diagram by distinguishing single-circle regions, pairwise overlaps, and the central intersection
- **Explain** why a MicroSim sits only at the center, so dropping any one characteristic yields ordinary educational software
- **Predict** which region a given educational artifact belongs to based on its scope, embeddability, and how it was authored

### Target Audience

High school and college students, educators, and instructional designers who are learning what MicroSims are and why they matter.

### Prerequisites

Familiarity with Venn diagrams is helpful. No other prior knowledge is required.

### Activities

1. **Identify the Regions (5 min):** Have students hover over each region and note how many characteristics are present, what makes each combination significant, and why the center represents something unique.
2. **Classify (10 min):** Give students examples (a hand-coded physics applet, a raw SVG drawing, a video, a chatbot-generated p5.js sketch) and ask them to place each in a region and justify the placement.
3. **Create Your Own Venn Diagram (15 min):** Ask students to identify three characteristics of another concept (for example, their school, a sport, or a book), sketch a three-circle Venn diagram, label what exists at each intersection, and discuss what makes the center unique.
4. **Extend the Concept (optional):** Challenge students to add a fourth circle for another dimension, modify the tooltip text with their own insights, or add click interactions that link to more information.

### Assessment

- Ask students to state the three characteristics and give one example of a tool that has only two of them.
- Ask students to explain in a sentence why removing any one circle means the tool is no longer a MicroSim.
- Evaluate the student-created Venn diagram for correct labeling of intersections and a justified center.

## Technical Implementation

The MicroSim follows the standard width-responsive design pattern:

- **Canvas dimensions**: responsive width, 480px total height (370px drawing area + 110px control area)
- **Responsive design**: Adapts to container width using `windowResized()` and `updateCanvasSize()`
- **Interactive regions**: Hover detection tests the mouse position against each of the three ellipses to determine the active region
- **Blend mode**: Uses p5.js `MULTIPLY` blend mode for authentic Venn diagram appearance
- **Dynamic tooltips**: Context-sensitive text wrapping in the control area

## Sample Prompt

!!! prompt
    Create a p5.js MicroSim that displays an interactive three-circle Venn diagram.
    The three circles should be labeled "Simplicity", "Accessibility", and "AI Generation"
    and arranged in an equilateral triangle pattern. Place "MicroSims" at the center where
    all three circles overlap. When users hover over any region (single circles,
    two-circle overlaps, or the center), display a tooltip explaining that region's
    significance. Use semi-transparent colors with blend mode for proper Venn diagram
    visualization. Make it width-responsive following the standard MicroSim patterns.

## Extensions

Possible enhancements:

1. **Click interactions**: Click regions to navigate to detailed documentation
2. **Animation**: Animate circles growing from center on load
3. **Statistics**: Show percentage breakdown of each characteristic
4. **Comparison mode**: Toggle to show different educational technology paradigms
5. **Export feature**: Save the diagram as an image

## References

1. [MicroSims: A Framework for AI-Generated, Scalable Educational Simulations](https://arxiv.org/abs/2511.19864) - 2025 - arXiv - the formal framework describing the characteristics of MicroSims.
2. [Venn diagram](https://en.wikipedia.org/wiki/Venn_diagram) - Wikipedia - background on Venn diagrams and set intersections.
3. [Set theory](https://en.wikipedia.org/wiki/Set_theory) - Wikipedia - the mathematics of unions and intersections.
4. [p5.js blendMode() Reference](https://p5js.org/reference/p5/blendMode/) - p5.js Contributors - the blend mode used to show the overlapping regions.
5. [p5.js Reference](https://p5js.org/reference/) - p5.js Contributors - documentation for the library used to build this MicroSim.
