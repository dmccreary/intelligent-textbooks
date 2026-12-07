---
title: "The AI Flywheel"
description: "An infographic MicroSim of the AI Flywheel causal loop in which Data creates a Model, the Model makes Predictions, Predictions generate Feedback, and Feedback provides more Data."
image: /sims/ai-flywheel/ai-flywheel.png
og:image: /sims/ai-flywheel/ai-flywheel.png
twitter:image: /sims/ai-flywheel/ai-flywheel.png
social:
  cards: false
quality_score: 100
---
# AI Flywheel

<iframe src="main.html" width="100%" height="474" scrolling="no"></iframe>

[Run the AI Flywheel Fullscreen](main.html){ .md-button .md-button--primary }
[Edit in the p5.js Editor](https://editor.p5js.org/dmccreary/sketches/HC-HjkNpm)

Copy this iframe to your website:

```html
<iframe src="https://dmccreary.github.io/intelligent-textbooks/sims/ai-flywheel/main.html" width="100%" height="474" scrolling="no"></iframe>
```

## Description

This infographic MicroSim illustrates the AI flywheel archetype as a causal loop diagram. Four concepts are
arranged in a fixed circle: **Data** (top), **Model** (right), **Prediction** (bottom) and **Feedback** (left).
Curved arrows show how each concept feeds the next, so that every pass around the loop improves the system.

### How to Use

- **Hover** over any of the four circles to read what the concept is and what role it plays in the flywheel. The description appears in the panel at the bottom of the canvas.
- Follow the arrows clockwise from Data to see the full cycle.
- The diagram re-centers itself when the window or container is resized.

### The Four Components

| Component | Color | Role in the flywheel |
|-----------|-------|----------------------|
| Data | Green | Training data, usage data and user interactions. Quality and quantity of data directly affect model performance. |
| Model | Blue | The algorithm trained on the data. Better data leads to better models. |
| Prediction | Orange | The output or decision the model makes, such as recommendations, classifications or forecasts. |
| Feedback | Purple | Explicit (ratings, clicks) and implicit (usage patterns) user responses to the predictions. |

### The Loop

1. Data is "Used to Create" a Model.
2. The Model is "Used to Create" Predictions.
3. Predictions "Generate" Feedback.
4. Feedback "Provides More" Data, which starts the next turn of the flywheel.

## Lesson Plan

### Learning Objectives

After using this MicroSim, students will be able to:

- **Identify** the four components of the AI flywheel: Data, Model, Prediction and Feedback
- **Trace** the causal loop from data to model to prediction to feedback and back to data
- **Explain** why the flywheel is a self-reinforcing cycle in which each pass improves the system
- **Predict** how weakening one link, such as losing user feedback, would slow the whole flywheel

### Target Audience

High school and college students, educators, and business or technology professionals who want a first mental model of how AI products improve over time.

### Prerequisites

- A basic idea of what an AI model or machine learning system is
- Familiarity with the idea of a feedback loop (helpful but not required)

### Activities

1. **Explore (3 min)**: Hover over each concept and read its description.
2. **Trace the loop (5 min)**: Say the four links aloud in order: "Data is used to create a Model" and so on.
3. **Apply (10 min)**: Choose a real product, such as a music recommender or a spam filter, and name its Data, Model, Prediction and Feedback.
4. **Break the loop (7 min)**: Remove one link, for example no user feedback, and describe what happens to the other three components over time.

### Assessment

- Ask students to draw the flywheel from memory and label every arrow.
- Ask students to explain why a product with more users can become harder to compete with.
- Ask students to name a product where the feedback link is missing and explain what that means for model quality.

## Sample Prompt

The original MicroSim was generated from a prompt like this one:

!!! prompt
    AI Flywheel Infographic

    Please generate a new MicroSim using vis.js.  The MicroSim is a causal loop diagram that illustrates the AI flywheel architype.

    The title should be at the top and centered.  The title is "AI Flywheel"

    There are four concepts in the diagram arranged in a circle: "Data", "Model", "Prediction" and "Feedback"

    Data (top) is connected through an arc called "Used to Create" to Model (right).
    Model is connected through an arc to Prediction (bottom) with the label "Used to Create".
    Prediction is connected with an arc to Feedback with the label "Generates".
    Feedback is connected with an arc to Data with the label "Provides More".

    Freeze the positions and do not allow the objects to move.

    When the user hovers over an object, display an infobox at the bottom of the canvas that describes what the object is and its function in the AI Flywheel.

    Make the background of the canvas aliceblue.  Recenter the objects if the container is resized.

The final version was implemented directly in p5.js rather than vis.js: nodes have fixed positions, curved arrows carry the edge labels, and a hover info panel sits below the diagram.

## References

1. [Flywheel effect - Wikipedia](https://en.wikipedia.org/wiki/Flywheel_effect) - ongoing - Wikipedia - the business "flywheel" idea behind self-reinforcing growth
2. [Causal loop diagram - Wikipedia](https://en.wikipedia.org/wiki/Causal_loop_diagram) - ongoing - Wikipedia - notation used for the reinforcing loop in this MicroSim
3. [Feedback - Wikipedia](https://en.wikipedia.org/wiki/Feedback) - ongoing - Wikipedia - reinforcing and balancing feedback loops
4. Collins, J. - 2001 - HarperBusiness - *Good to Great*, which popularized the flywheel metaphor in business strategy
5. [p5.js Reference](https://p5js.org/reference/) - ongoing - p5.js - documentation for the library that powers this MicroSim
