---
title: "MicroSim Templates"
description: "A starter p5.js MicroSim template with a drawing area, a control strip and a responsive canvas. Copy it, change the parameter and you have a new MicroSim you can embed anywhere with a single iframe."
image: /sims/templates/templates.png
og:image: /sims/templates/templates.png
twitter:image: /sims/templates/templates.png
social:
  cards: false
quality_score: 100
---
# MicroSim Templates

Use these templates to create a MicroSim that can be added to any website with just a single `iframe` HTML element.

<iframe src="main.html" width="100%" height="454" scrolling="no"></iframe>

[Run the MicroSim Template Fullscreen](main.html){ .md-button .md-button--primary }

[Edit this MicroSim in the p5.js Editor](https://editor.p5js.org/dmccreary/sketches/dJq4nTXE4)

Copy this iframe to your website:

```html
<iframe src="https://dmccreary.github.io/intelligent-textbooks/sims/templates/main.html" width="100%" height="454" scrolling="no"></iframe>
```

## Description

The template draws a blue circle whose radius you control with a slider. It is deliberately small
so that every part of the standard MicroSim layout is easy to see:

- **Drawing area.** The top `drawHeight` pixels (400) show the simulation.
- **Control strip.** The bottom `controlHeight` pixels (50) hold the p5.js built-in controls (here a `createSlider`).
- **Responsive width.** `updateCanvasSize()` is the first call in `setup()` and again in `windowResized()`, so the canvas always fills the width of its container.
- **Editor friendly.** `main.html` uses a bare `<main></main>` element and the sketch calls `canvas.parent(document.querySelector('main'))`, so the JavaScript can be pasted directly into the p5.js editor.

### How to Use

1. Drag the **Radius** slider and watch the circle grow and shrink.
2. Resize the browser window and notice that the canvas and slider resize with it.
3. Open `sketch.js`, replace the circle with your own drawing and the slider with your own parameter.
4. Set `containerHeight = drawHeight + controlHeight` and put the same number (plus 4) in your iframe height.

A second, even smaller starting point, `responsive-template.js`, only shows how a responsive canvas reports its container size.

## Lesson Plan

### Learning Objectives

After using this MicroSim, students will be able to:

- **Identify** (Remember) the drawing area and control strip of a MicroSim.
- **Explain** (Understand) why `updateCanvasSize()` must run first in `setup()`.
- **Adapt** (Apply) the template by changing the drawn shape and the slider parameter.
- **Design** (Create) a new MicroSim concept that fits the drawing area plus control strip layout.

### Target Audience

Teachers, instructional designers and high school or college students who are learning to build simulations with p5.js.

### Prerequisites

Basic familiarity with JavaScript variables and functions. No prior p5.js experience is required.

### Activities

1. **Explore (5 min).** Run the template, use the slider and resize the window.
2. **Read the code (10 min).** In pairs, label which lines draw the background, which draw the circle and which read the slider.
3. **Modify (15 min).** Change the circle to a square, add a second slider, or change the colors.
4. **Share (10 min).** Each pair describes the MicroSim idea they would build next.

### Assessment

Students submit their modified sketch and one paragraph explaining which parts of the template they kept, which they
changed and why.

## References

1. [p5.js Reference](https://p5js.org/reference/) - 2024 - p5.js - Documentation for `createCanvas`, `createSlider` and the other functions used.
2. [p5.js Web Editor](https://editor.p5js.org/) - 2024 - Processing Foundation - Where the template sketch can be edited and shared.
3. [iframe Guidelines](../../concepts/iframe-guidelines.md) - 2024 - Building Intelligent Textbooks - How to size and embed a MicroSim with a single iframe.
