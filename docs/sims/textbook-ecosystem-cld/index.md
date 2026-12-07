---
title: "Intelligent Textbook Ecosystem Dynamics"
description: "A causal loop diagram showing how AI capabilities, MicroSims, faceted search, and teacher adoption interact to transform educational publishing."
image: /sims/textbook-ecosystem-cld/textbook-ecosystem-cld.png
og:image: /sims/textbook-ecosystem-cld/textbook-ecosystem-cld.png
twitter:image: /sims/textbook-ecosystem-cld/textbook-ecosystem-cld.png
social:
  cards: false
quality_score: 90
---

# Intelligent Textbook Ecosystem Dynamics

<iframe src="main.html?menu=true" width="100%" height="882"></iframe>

[Run Intelligent Textbook Ecosystem Dynamics Fullscreen](main.html?menu=true){ .md-button .md-button--primary }

[Run Diagram-Only View Fullscreen](main.html){ .md-button }

Copy this iframe to your website:

```html
<iframe src="https://dmccreary.github.io/intelligent-textbooks/sims/textbook-ecosystem-cld/main.html?menu=true" width="100%" height="882"></iframe>
```

## Description

This interactive Causal Loop Diagram (CLD) visualizes the systems dynamics driving the transformation of educational publishing through AI-generated content and intelligent textbooks.
Each box is a variable in the system. Each arrow is a causal link: a green **+** arrow means the two variables move in the same direction,
and a red **−** arrow means they move in opposite directions. Dashed arrows mark causal links that involve a delay. The circled **R** and **B** markers
identify reinforcing and balancing feedback loops.

**How to use it:**

- **Click a node** to see its description and examples in the Details panel.
- **Click an arrow** to see its source, target, polarity, and explanation.
- **Click an R or B marker** to read what the loop does and how it behaves over time.
- **Click the background** to return to the Key Insights summary.
- **Hover** over any element for a short tooltip.

The embedded page uses `main.html?menu=true` to show the header, details panel, and legend.
Without the `menu=true` parameter (the Diagram-Only View) the page shows only the diagram and legend, which is more compact for use inside a slide or another page.

### Reinforcing Loops (R)

**R1 - Adoption Flywheel**: Teacher adoption improves student outcomes, which increases demand for intelligent textbooks, which drives more teacher awareness and adoption.

**R2 - AI Content Virtuous Cycle**: AI capabilities enable more MicroSim creation, which improves faceted search value, which helps teachers discover resources, improving outcomes and demand.

**R3 - Cost Collapse Loop**: AI reduces content creation costs, enabling more Open Educational Resources, which drives adoption and outcomes.

### Balancing Loop (B)

**B1 - Publisher Resistance**: Demand for intelligent textbooks threatens traditional publisher revenue, creating reluctance to invest in AI tools that could accelerate the transformation.

### Key Leverage Points

1. **Faceted Search Engines**: Investing in discovery platforms dramatically accelerates the entire adoption cycle by helping teachers find the perfect MicroSim for their lessons.

2. **Publisher Mindset Shift**: Converting publisher resistance to active participation could transform a balancing loop into a reinforcing one.

### Implications

The system has multiple reinforcing loops that can create rapid transformation. The single balancing loop (publisher resistance) is a temporary force that market pressure eventually overcomes. The 7-month AI capability doubling time means waiting is increasingly costly for traditional publishers.

## Lesson Plan

### Learning Objectives

After using this MicroSim, students will be able to:

- **Distinguish** the three reinforcing loops (R1 adoption flywheel, R2 AI content virtuous cycle, R3 cost collapse) from the B1 publisher-resistance balancing loop
- **Trace** the R1 causal chain from teacher adoption to student outcomes to demand and back to teacher awareness
- **Explain** why faceted search engines act as a high-leverage point that accelerates the entire adoption cycle
- **Analyze** how demand for intelligent textbooks threatens publisher revenue and feeds back as reluctance to invest in AI tools
- **Predict** how the ecosystem behaves if AI capabilities plateau rather than continuing to double every 7 months

### Target Audience

Educators, instructional designers, education-technology leaders, publishers, and students of systems thinking
(college level and professional development).

### Prerequisites

- Basic familiarity with intelligent textbooks and MicroSims
- No prior systems-dynamics experience is required; the legend explains the notation

### Activities

1. **Notation warm-up (5 minutes):** Read the legend, then click three arrows and state in your own words what each polarity means.
2. **Trace a loop (10 minutes):** Click the R1 marker and follow its arrows around the loop, reading each description aloud. Repeat for R2 and R3.
3. **Find the brake (5 minutes):** Click the B1 marker and explain how it slows the reinforcing loops and why the model suggests the effect is temporary.
4. **What-if discussion (10 minutes):** In groups, answer the discussion questions below. Sketch the new causal link you would add to the diagram.

### Assessment

- Ask students to label an unlabeled copy of the diagram with the R and B loops and mark each arrow's polarity.
- Short answer: "Why is faceted search described as a high-leverage point?"
- Short answer: "What would change in the system if AI capability growth plateaued?"
- Extension: have students add one new variable (for example, school funding) and justify its links and polarities.

### Discussion Questions

- What happens to the system if AI capabilities plateau?
- How might traditional publishers successfully adapt rather than resist?
- What role should institutions play in accelerating or regulating this transformation?
- How do privacy concerns at Level 3+ interact with this ecosystem?

### Technical Details

- Built with [vis-network](https://visjs.github.io/vis-network/docs/network/)
- Interactive: click nodes, edges, or loop indicators for details
- Data stored in `data.json` for easy modification

## References

1. [Causal loop diagram](https://en.wikipedia.org/wiki/Causal_loop_diagram) - Wikipedia - notation for reinforcing and balancing loops and link polarity
2. [System dynamics](https://en.wikipedia.org/wiki/System_dynamics) - Wikipedia - the modeling approach behind causal loop diagrams
3. [Donella Meadows](https://en.wikipedia.org/wiki/Donella_Meadows) - Wikipedia - author of *Thinking in Systems* (2008, Chelsea Green), the standard introduction to feedback loops and leverage points
4. [Measuring AI Ability to Complete Long Tasks](https://arxiv.org/abs/2503.14499) - 2025 - METR (arXiv preprint) - the source of the roughly 7-month doubling time for AI task horizons used in this model
5. [vis-network documentation](https://visjs.github.io/vis-network/docs/network/) - vis.js - the JavaScript library used to draw this diagram
