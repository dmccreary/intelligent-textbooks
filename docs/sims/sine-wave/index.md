---
title: "Sine Wave"
description: "Interactive p5.js sine wave MicroSim with three sliders that change the amplitude, period and phase of a wave drawn on a Cartesian grid."
image: /sims/sine-wave/sine-wave.png
og:image: /sims/sine-wave/sine-wave.png
twitter:image: /sims/sine-wave/sine-wave.png
social:
  cards: false
quality_score: 100
---
# Sine Wave

<iframe src="main.html" width="100%" height="479" scrolling="no"></iframe>

[Run the Sine Wave MicroSim Fullscreen](main.html){ .md-button .md-button--primary }

[Edit the Sine Wave MicroSim in the p5.js Editor](https://editor.p5js.org/dmccreary/sketches/0SEATs3jW)

Copy this iframe to your website:

```html
<iframe src="https://dmccreary.github.io/intelligent-textbooks/sims/sine-wave/main.html" width="100%" height="479" scrolling="no"></iframe>
```

## Description

In this demo, we use three range control sliders to change
the ways a sine wave is drawn on a canvas.
The three parameters are:

1. amplitude
2. period
3. and phase

The wave is drawn on a Cartesian grid with (0,0) at the center of the drawing area and larger y values toward the top.
The dashed gray lines are the x and y axes.

### How to Use

- **Amplitude** (0 to 2.00): drag the top slider to make the wave taller or shorter. The wave is up to 200 pixels tall; the label shows the amplitude in units of 100 pixels.
- **Period** (1 to 100): drag the middle slider to stretch or compress the wave horizontally. The sketch plots y = amplitude · sin((x − phase) / period), so a larger period slider value produces a longer wavelength (2π × period pixels).
- **Phase** (−314 to 314): drag the bottom slider to slide the whole wave left or right (in pixels) without changing its shape.

The sliders update the plot continuously, and the readout to the left of each slider shows its current value.

## Lesson Plan

### Learning Objectives

After using this MicroSim, students will be able to:

1. **Describe** the basic properties of a sine wave: amplitude, period and phase.
2. **Predict** how changing each slider changes the wave's height, length or horizontal position.
3. **Demonstrate** the effect of each parameter by setting the sliders to match a target wave.
4. **Explain** how amplitude, period and phase relate to real waves such as sound and light.

### Target Audience

9th grade geometry students (grades 9-10). Duration: 1-2 class periods (40-80 minutes).
Tools needed: computers with internet access, the p5.js web editor, and a projector for demonstrations.

### Prerequisites

- Cartesian coordinates and graphing points
- Basic idea of a function (input x produces output y)
- Right-triangle trigonometry (sine) is helpful but not required

### Activities

1. **Introduction (10 minutes)**: Begin with a brief overview of sine waves and their significance in mathematics and the real world (e.g., sound waves, light waves). Introduce the p5.js tool and its purpose in visualizing mathematical concepts.
2. **Demonstration (15 minutes)**: Project the MicroSim on the screen and explain each control slider:

    - **Amplitude:** Height of the wave peaks.
    - **Period:** Distance between successive wave peaks.
    - **Phase:** Horizontal shift of the entire wave.
3. **Interactive Activity (30 minutes)**: Students use the p5.js web editor to experiment with the sine wave. Tasks for students:

    1. Adjust the amplitude and observe changes.
    2. Modify the period and note the effects.
    3. Change the phase and discuss how the wave shifts.

    Encourage students to note their observations and any patterns they discover.
4. **Group Discussion (10 minutes)**: Regroup and discuss the findings. Ask students to explain how each parameter affects the wave, and discuss practical applications of sine waves.
5. **Homework (optional)**: Students create their own p5.js sketch that includes a sine wave with adjustable properties and write a brief report, with screenshots, explaining how changing each property affects the wave.
6. **Extensions (optional)**: Introduce frequency and angular velocity; explore other trigonometric functions such as cosine and tangent using p5.js.

### Assessment

- A short quiz or worksheet (5-15 minutes) asking students to match wave diagrams with their corresponding amplitude, period and phase settings.
- Students explain in a sentence each how amplitude, period and phase change the graph.
- Optional: the homework sketch and report above.

### Resources

- Access to the p5.js web editor and basic tutorials.
- Diagrams and explanations of sine waves and their properties.

### Prompts Used

The lesson plan above was generated with this prompt:

```linenums="0"
Generate a lesson plan for a 9th grade geometry class 
that accompanies the following p5.js demonstration:

The users see a sine wave on the screen.
There are three range control sliders under the sine wave.
One slider changes the amplitude of the sine wave.
One slider changes the period of the sine wave.
One slider changes the phase of the sine wave.
```

## Prompts and Code

### Prompt

```linenums="0"
Generate a static sine wave on a grid of cartesian coordinates. 
Make (0,0) be at the center of an 600x400 canvas and larger y at the top.  
Add sliders for period, amplitude and phase.
Provide the label and values to the left of the sliders.
Make the sliders span the width less the leftSliderMargin of 100.
Draw and label the X and Y Axis.
```

[Edit the original prompt-generated sketch in the p5.js Editor](https://editor.p5js.org/dmccreary/sketches/f7E377T03)

### Result

The first version of the sketch generated from this prompt (the deployed MicroSim above is a later, responsive version that adds a control area and resizes with its container):

```js
// sine wave with 3 sliders
let width = 600;
let height = 400;
let halfWidth = width / 2
let halfHeight = height / 2
let amplitude = 100;
let phase = 0;

let amplitudeSlider, periodSlider, phaseSlider;
let labelValueMargin = 120;

function setup() {
  createCanvas(width, height);
  textSize(16)
  
  // Create sliders
  amplitudeSlider = createSlider(0, 200, 100);
  amplitudeSlider.position(labelValueMargin, height - 20);
  amplitudeSlider.style('width', width - labelValueMargin + 'px')
  
  periodSlider = createSlider(1, 100, 50);
  periodSlider.position(labelValueMargin, height - 40);
  periodSlider.style('width', width - labelValueMargin + 'px')
  
  phaseSlider = createSlider(-PI*100, PI*100, 0, 0.01);
  phaseSlider.position(labelValueMargin, height - 60);
  phaseSlider.style('width', width - labelValueMargin + 'px')
}

function draw() {
  background(240);
  
  amplitude = amplitudeSlider.value();
  period = periodSlider.value();
  phase = phaseSlider.value();
  
  // draw on the standard axis to keep text upright
  drawAxis();
  translate(width / 2, height / 2); // Shift origin to center
  scale(1, -1); // Flip y-axis to make positive y up
  
  drawSineWave(amplitude, 1/period, phase);
}

function setLineDash(list) {
  drawingContext.setLineDash(list);
}

function drawAxis() {
  fill('black')
  strokeWeight(0)
  text('y', halfWidth-20, 15)
  text('x', width-20, halfHeight + 20)
  stroke('gray')
  strokeWeight(1)
  setLineDash([5, 5])
  
  // horizontal line
  line(0, halfHeight, width, halfHeight)
  // vertical line
  line(halfWidth, 0, halfWidth, height)
  
  stroke(0)
  strokeWeight(0);
  fill('black'); // Text color
  text('Amplitude: ' + amplitude/100,    10, height - 5);
  text('Period: '    + period,           10, height - 25);
  text('Phase: '     + phase.toFixed(2), 10, height - 45);
}

function drawSineWave(amplitude, frequency, phase) {
  stroke('blue');
  strokeWeight(3)
  noFill();
  // turn off dash line
  setLineDash([1, 0])
  beginShape();
    for (let x = -width / 2; x < width / 2; x++) {
      let y = amplitude * sin(frequency * (x - phase));
      vertex(x, y);
    }
  endShape();
}
```

!!! Challenge
    Create your own trigonometry demos by drawing
    the cosine and tangent functions.

## References

1. [Sine wave](https://en.wikipedia.org/wiki/Sine_wave) - Wikipedia - definition of the sine wave and its amplitude, frequency and phase parameters.
2. [Phase (waves)](https://en.wikipedia.org/wiki/Phase_(waves)) - Wikipedia - explains phase shift of a periodic wave.
3. [p5.js Reference](https://p5js.org/reference/) - p5.js project - documentation for createSlider(), createCanvas() and the drawing functions used by this MicroSim.
