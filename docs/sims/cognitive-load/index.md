---
title: "Cognitive Load Visualizer MicroSim"
description: "Interactive p5.js infographic that shows how intrinsic, extraneous, and germane cognitive load fill working memory, with good and bad instructional design examples and live overload feedback."
image: /sims/cognitive-load/cognitive-load.png
og:image: /sims/cognitive-load/cognitive-load.png
twitter:image: /sims/cognitive-load/cognitive-load.png
social:
  cards: false
quality_score: 100
---
# Cognitive Load Visualizer MicroSim

<iframe src="main.html" width="100%" height="604" scrolling="no"></iframe>

[Run Cognitive Load Visualizer Fullscreen](main.html){ .md-button .md-button--primary }

[Edit in the p5.js Editor](https://editor.p5js.org/dmccreary/sketches/ueWljgjNV)

Copy this iframe to your website:

```html
<iframe src="https://dmccreary.github.io/intelligent-textbooks/sims/cognitive-load/main.html" width="100%" height="604" scrolling="no"></iframe>
```

## Description

Cognitive Load Theory explains how our working memory has limited capacity and how different types of mental effort affect learning. This interactive MicroSim helps you explore the three types of cognitive load and understand how instructional design choices impact learning effectiveness.

### The Three Types of Cognitive Load

#### Intrinsic Load (Yellow)

The inherent difficulty of the content being learned. This depends on:

- Complexity of the material
- Number of interconnected elements
- Learner's prior knowledge

**Example**: Learning calculus has higher intrinsic load than basic arithmetic.

**Designer Control**: Limited - but can be managed through prerequisites and chunking

#### Extraneous Load (Red)

Mental effort wasted on poor instructional design. Caused by:

- Cluttered layouts
- Confusing navigation
- Irrelevant information
- Split attention between sources

**Example**: A diagram with labels far from the elements they describe.

**Designer Control**: High - this is what good instructional design minimizes!

#### Germane Load (Green)

Mental effort devoted to learning processes. Includes:

- Schema construction
- Making connections
- Deep processing
- Meaningful practice

**Example**: Comparing and contrasting two concepts to build understanding.

**Designer Control**: High - good design maximizes this productive load

### Interactive Features

**Three Load Sliders**: Adjust the amount of each type of cognitive load independently

**Working Memory Visualization**: Watch the "brain" fill up as total load increases

**Load Bars**: See the relative contributions of each load type, plus the total

**Real-time Feedback**: Get immediate guidance on whether the current load is optimal

**Example Buttons**:

- **Good Design Example** - Shows optimal balance with low extraneous load
- **Bad Design Example 1** - Shows cognitive overload from high extraneous load, high intrinsic load, and low germane load
- **Bad Design Example 2** - Shows that a clean design can still overload working memory when too much germane effort is piled on top of hard content
- **Reset to Default** - Returns the sliders to their starting values (40%, 30%, 20%)

**Visual Indicators**:

- Blue fill = Manageable load
- Orange fill = Near capacity (above 80%)
- Red fill = Cognitive overload (above 100%)

### How to Use

#### Exploration Mode

1. Start by adjusting each slider independently
2. Notice how the working memory visualization changes
3. Watch for the feedback messages at different total loads
4. Try to create a balanced load profile

#### Compare Examples

1. Click "Good Design Example" to see an optimal configuration
    - Low extraneous load (clean design)
    - Moderate intrinsic load (appropriate difficulty)
    - Good germane load (supports learning)

2. Click "Bad Design Example 1" to see cognitive overload
    - High extraneous load (poor design)
    - High intrinsic load (too complex)
    - Low germane load (doesn't support learning)
    - Total exceeds 100% capacity!

3. Click "Bad Design Example 2" to see overload without clutter
    - Low extraneous load (clean design)
    - High intrinsic load (hard content)
    - Very high germane load (too much deep-processing effort at once)
    - Total again exceeds 100% capacity

#### Design Practice

1. Think of a learning material you're designing
2. Estimate its intrinsic load (content difficulty)
3. Assess potential extraneous load (design quality)
4. Plan for germane load (learning support)
5. Ensure total stays under 100%

### Understanding the Visualization

#### Working Memory Capacity

The "brain" represents working memory with a 100% capacity limit. When total load exceeds this:

- Learning effectiveness drops dramatically
- Information may not be processed
- Learners become frustrated and overwhelmed

#### The Goal

Effective instructional design aims to:

1. **Minimize extraneous load** - Remove unnecessary complexity
2. **Manage intrinsic load** - Chunk content appropriately
3. **Optimize germane load** - Support meaningful learning
4. **Keep total under capacity** - Enable successful processing

## Lesson Plan

### Learning Objectives

After using this MicroSim, students will be able to:

- **Identify** the three types of cognitive load (intrinsic, extraneous, and germane)
- **Explain** how each type of load affects learning
- **Recognize** when total cognitive load exceeds working memory capacity
- **Apply** cognitive load principles to improve instructional design
- **Evaluate** design choices based on their cognitive load impact

### Target Audience

Undergraduate students in education, instructional design, or psychology; teachers, textbook authors, and MicroSim designers who want to reduce wasted mental effort in their learning materials.

### Prerequisites

- A basic understanding of how learning works
- Familiarity with instructional design concepts (helpful, not required)

### Activities

1. **Warm-up (3 min).** Ask students to recall a time they felt overwhelmed by a lesson. Record whether the cause was the content itself or how it was presented.
2. **Guided exploration (5 min).** Click through the Good Design Example and both Bad Design Examples. For each one, name which load type is the main problem.
3. **Predict and test (5 min).** In pairs, take turns setting the sliders to make a prediction ("this will turn orange"), then check the visualization and feedback message.
4. **Try This Challenge (5 min).** See the challenge below, then compare solutions with a neighbor.
5. **Design critique (10 min).** Apply the three load types to a real page of a textbook or slide deck and list changes that would reduce extraneous load.

### Assessment

- Ask students to identify which type of load each design element in a sample page creates.
- Ask students to justify load estimates for specific learning materials, and to explain how the estimates would change for a novice versus an expert.
- Have students redesign a high-load page so extraneous load falls and germane load rises while the total stays under 100%.

## Key Principles

### 1. Extraneous Load is the Designer's Responsibility

Poor design choices directly waste limited cognitive resources:

- Unclear instructions
- Decorative but irrelevant graphics
- Small fonts requiring extra effort to read
- Split attention between multiple sources

**Action**: Ruthlessly eliminate extraneous load through clean, focused design.

### 2. Intrinsic Load Can Be Managed

While you can't change content difficulty, you can:

- Ensure prerequisites are met
- Break complex topics into smaller chunks
- Use worked examples to reduce initial load
- Build from simple to complex

**Action**: Structure content to match learner capacity.

### 3. Germane Load is Productive

Not all cognitive load is bad! Germane load includes:

- Actively processing new information
- Connecting to prior knowledge
- Practicing retrieval
- Building mental models

**Action**: Design activities that promote deep processing.

## Discussion Questions

1. **Analysis**: Think of a textbook or course you found confusing. What type of cognitive load was the main problem?

2. **Application**: How would you redesign a cluttered slide presentation to reduce extraneous load?

3. **Evaluation**: A student says "This is too hard!" Are they experiencing high intrinsic load or high extraneous load? How can you tell?

4. **Synthesis**: Design a learning activity that minimizes extraneous load while maximizing germane load.

5. **Transfer**: How do MicroSims themselves help manage cognitive load compared to static text?

## Practical Applications

### For Textbook Design

- Use consistent layouts (reduce extraneous load)
- Integrate text with diagrams (avoid split attention)
- Provide worked examples (manage intrinsic load)
- Include practice problems (increase germane load)

### For MicroSim Creation

- Keep interfaces simple and intuitive
- Focus on one concept at a time
- Provide clear instructions
- Enable immediate feedback

### For Multimedia Learning

- Avoid redundant text and narration
- Place labels near diagram elements
- Remove decorative elements
- Provide meaningful interactivity

## Common Design Mistakes

**Overload**: Trying to teach too much at once (high intrinsic load)

**Clutter**: Unnecessary decorations and information (high extraneous load)

**Passive**: No opportunities for active processing (low germane load)

**Complexity**: Confusing navigation or instructions (high extraneous load)

**Instead**: Simple, focused, interactive, and supportive design

## Reflection

Consider your own experiences as a learner:

- When have you felt cognitively overwhelmed?
- What design choices contributed to the overload?
- How could better design have helped?
- What strategies do you use when facing high cognitive load?

## Try This Challenge

Can you create a configuration where:

1. Total load is exactly at 100% capacity?
2. Germane load is the highest component?
3. Extraneous load is zero?
4. All three loads are equal?

Use the sliders to experiment and discover how different configurations feel!

## Related Concepts

- Multimedia Learning Principles - Applying cognitive load theory to media
- Chunking Strategies - Breaking content into manageable pieces
- Scaffolding - Providing support to manage load
- Working Memory - Understanding the underlying capacity limits

## Credits

This MicroSim was created to support the Intelligent Textbooks project and demonstrate cognitive load theory interactively. The visualization helps make abstract cognitive science concepts concrete and explorable.

## References

1. [Cognitive load](https://en.wikipedia.org/wiki/Cognitive_load) - Wikipedia - overview of Cognitive Load Theory and the intrinsic, extraneous, and germane load types
2. Sweller, J., Ayres, P., & Kalyuga, S. (2011). *Cognitive Load Theory*. Springer - the standard book-length treatment of the theory
3. Mayer, R. E. (2021). *Multimedia Learning* (3rd ed.). Cambridge University Press - design principles for reducing extraneous load in text and graphics
4. van Merriënboer, J. J. G., & Sweller, J. (2005). Cognitive load theory and complex learning. *Educational Psychology Review, 17*(2), 147-177 - review of load management in complex learning
5. Paas, F., Renkl, A., & Sweller, J. (2003). Cognitive load theory and instructional design: Recent developments. *Educational Psychologist, 38*(1), 1-4 - overview of the three load types in instructional design
6. [p5.js Reference](https://p5js.org/reference/) - p5.js - documentation for the library that draws this MicroSim
