---
title: "Bouncing Ball"
description: 'A "Hello World" MicroSim of a ball bouncing inside a drawing region, with a start/pause button and a slider that controls the ball''s speed. Shows motion, velocity, and collision detection.'
image: /sims/bouncing-ball/bouncing-ball.png
og:image: /sims/bouncing-ball/bouncing-ball.png
twitter:image: /sims/bouncing-ball/bouncing-ball.png
social:
  cards: false
quality_score: 100
---
# Bouncing Ball

<iframe src="main.html" width="100%" height="434" scrolling="no"></iframe>

[Run Bouncing Ball Fullscreen](main.html){ .md-button .md-button--primary }

[Edit in the p5.js Editor](https://editor.p5js.org/dmccreary/sketches/icpiK4UjE)

Copy this iframe to your website:

```html
<iframe src="https://dmccreary.github.io/intelligent-textbooks/sims/bouncing-ball/main.html" width="100%" height="434" scrolling="no"></iframe>
```

## Description

The bouncing ball is the "Hello World!" of the educational MicroSims. It contains the key
elements that show the power of width-responsive MicroSim graphics: movement and user
interaction. When we design MicroSims, we also want clearly visible user interface elements
in the control area that can control the running of our simulations. This version contains
a **Start/Pause** button and a **Speed** slider that controls how fast the ball moves.

### How to Use

1. Click **Start** to set the ball in motion. The button changes to **Pause**; click it again to freeze the ball.
2. Drag the **Speed** slider (0 to 20) to change how many pixels the ball moves on every animation frame. The default is 3. At 0 the ball stops even while the simulation is running.
3. Watch the ball bounce off each of the four walls. The ball always travels at a 45 degree angle, because its horizontal and vertical speeds are always equal.
4. Resize the browser window. The drawing region and the slider resize to fit the width of the page.

### Concepts Illustrated

- **Position and velocity:** on every frame the ball's `x` and `y` positions are increased by its velocity components `dx` and `dy`.
- **Collision detection:** the program compares the ball's edge (its center plus or minus the radius) with each wall.
- **Reflection:** when a wall is reached, the sign of one velocity component is reversed, so the ball bounces while its speed stays the same.
- **Interactive controls:** a built-in p5.js button and slider change the simulation while it is running.
- **Responsive design:** the canvas width is read from the container so the same code works on a phone, a laptop, or a classroom projector.

## Lesson Plan

### Learning Objectives

After using this MicroSim, students will be able to:

- **Describe** how the ball's position changes each animation frame by adding its x and y velocity components.
- **Predict** the ball's new direction after a collision with a wall, recognizing that a vertical wall reverses the sign of the x velocity and a horizontal wall reverses the sign of the y velocity.
- **Explain** how the speed slider changes the magnitude of the velocity while the bounce angles stay the same.
- **Trace** the boundary-detection test that compares the ball's edge with the walls to trigger a bounce.

### Target Audience

Middle school and high school students in introductory physics, computer science, or creative coding, and educators who are learning to build MicroSims.

### Prerequisites

- A basic understanding of motion and speed
- Familiarity with an x-y coordinate system (the y axis points down on a computer screen)

### Activities

1. **Predict and observe (5 min).** Before pressing Start, ask students to sketch the path they expect from the ball. Press Start and compare the sketch with the observed path.
2. **Speed experiment (5 min).** Set the slider to 1, 5, 10, and 20. For each setting, count how many seconds the ball takes to cross the width of the drawing region and record the results in a table.
3. **Collision trace (10 min).** Pause the ball near a corner. Have students write down the signs of `dx` and `dy` before and after the next two collisions.
4. **Code reading (10 min, optional).** Open the sketch in the p5.js editor, find the collision test inside `draw()`, and change the ball radius or color to see the effect.

### Assessment

- Ask students to explain, in one or two sentences, why the ball changes direction but not speed when it hits a wall.
- Give students a starting position and velocity and ask them to predict the position of the ball after the third frame, and then check the answer with the simulation.
- Ask students to describe one change to the code that would make the ball lose speed on each bounce.

## References

1. [p5.js Reference](https://p5js.org/reference/) - 2024 - p5.js - documentation for createCanvas, createSlider, createButton, and the other functions used in this sketch
2. [The Nature of Code](https://natureofcode.com/) - 2024 - Daniel Shiffman - a free book that introduces vectors, position, and velocity using bouncing-ball examples in p5.js
3. [Kinematics](https://en.wikipedia.org/wiki/Kinematics) - Wikipedia - background on describing motion in terms of position, velocity, and acceleration
4. [Collision detection](https://en.wikipedia.org/wiki/Collision_detection) - Wikipedia - background on how programs detect when moving objects touch a boundary
5. [MicroSims: A Framework for AI-Generated, Scalable Educational Simulations](https://arxiv.org/abs/2511.19864) - 2025 - arXiv - the MicroSim design framework this sim follows
