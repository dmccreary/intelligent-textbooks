---
title: "Five Levels of Intelligent Textbooks"
description: "An interactive stair-step infographic of the five levels of intelligent textbooks, from static text to autonomous AI, with a progress bar that tracks the levels you explore and a confetti celebration when all five are done."
image: /sims/book-levels/book-levels.png
og:image: /sims/book-levels/book-levels.png
twitter:image: /sims/book-levels/book-levels.png
social:
  cards: false
quality_score: 100
---
# Book Levels MicroSim

<iframe src="main.html" width="100%" height="621" scrolling="no"></iframe>

[Run the Book Levels MicroSim Fullscreen](main.html){ .md-button .md-button--primary }
[Edit in the p5.js Editor](https://editor.p5js.org/dmccreary/sketches/_GLojWgQW)

Copy this iframe to your website:

```html
<iframe src="https://dmccreary.github.io/intelligent-textbooks/sims/book-levels/main.html" width="100%" height="621" scrolling="no"></iframe>
```

## Description

This guide explains how to use the interactive "Five Levels of Intelligent Textbooks" MicroSim to understand the progression from traditional static textbooks to advanced AI-driven educational resources. The iframe above makes it easy to include on any website.

### Overview

The MicroSim presents a visual stair-step diagram showing the five levels of intelligent textbooks:

1. Level 1: Static Textbooks (Red)
2. Level 2: Interactive Content Textbooks (Blue)
3. Level 3: Adaptive Textbooks (Teal)
4. Level 4: Textbooks with Chatbots (Purple)
5. Level 5: Autonomous AI Textbooks (Gold)

### How to Interact with the MicroSim

1. **Hover Interaction**: Move your cursor over any of the five colored step levels to display detailed information about that level.
2. **Touch Interaction**: On touch devices, tap a step to see its description.
3. **Concept Progress Bar**: The bar at the bottom tracks how many of the five levels you have explored. A level counts once you hover over it for about a second or click/tap it, and its segment fills with that level's color.
4. **Confetti Cannons**: When all five segments are filled, the two cannons beside the progress bar fire a burst of confetti. Press **Reset progress** to start over and fire them again.
5. **Responsive Design**: The visualization automatically adjusts to your screen size, making it accessible on various devices.

## Lesson Plan

### Learning Objectives

After using this MicroSim, students will be able to:

- **Identify** the five levels of intelligent textbooks, from static text to autonomous AI textbooks
- **Compare** the features added at each level, such as MicroSims at Level 2 and personalized pathways at Level 3
- **Explain** how student data collection and privacy concerns grow as textbooks move from Level 1 to Level 5
- **Classify** a textbook or courseware product into one of the five levels

### Target Audience

Educators, administrators, instructional designers, authors and college students who choose, build or use digital textbooks.

### Prerequisites

- Experience using a digital or printed textbook
- Basic awareness of terms such as "chatbot" and "adaptive learning" (helpful but not required)

### Activities

1. **Explore (5 min)**: Hover over or tap each of the five levels until the progress bar is full and the confetti fires.
2. **Compare (10 min)**: In pairs, list two features that appear at Level 2 but not Level 1, and two that appear at Level 4 but not Level 3.
3. **Classify (10 min)**: Choose three textbooks or learning platforms you know and place each at a level. Justify the choice using the descriptions.
4. **Discuss privacy (10 min)**: For Levels 3, 4 and 5, list the data that would be collected and one safeguard that an institution should adopt.

### Assessment

- Ask students to name the five levels in order and give one feature of each.
- Ask students to classify a described product into a level and justify the answer.
- Ask students to write a short recommendation on which level suits a given course, weighing benefits against privacy risks.

## Understanding Each Level

### Level 1: Static Textbooks

- **Characteristics**: Traditional printed or digital formats with no interactive elements
- **Usage**: Over 90% of college textbooks remain at this level
- **Applications**: Suitable for simple content delivery where interaction isn't necessary

### Level 2: Interactive Content Textbooks

- **Characteristics**: Digital elements that engage readers beyond passive consumption
- **Features**: Keyword search, hyperlinks, embedded videos, simple quizzes, AI-generated MicroSims
- **Benefits**: Cost-effective enhancements that improve engagement with multimedia elements

### Level 3: Adaptive Textbooks

- **Characteristics**: Dynamic content adjustment based on user input and performance
- **Features**: Personalized learning pathways, concept graph traversal, performance-based content selection
- **Implementation**: Requires data management systems and graph algorithms
- **Privacy Caution**: These systems collect and analyze student learning data to provide adaptivity, raising important privacy considerations that educators should address when implementing

### Level 4: Textbooks with Chatbots

- **Characteristics**: Integration of intelligent conversational interfaces
- **Features**: LLM-powered tutoring assistants, GraphRAG architecture combining multiple AI technologies
- **Implementation**: Balances powerful LLMs with cost-effective smaller models
- **Privacy Caution**: Interactions with chatbots involve collecting potentially sensitive student questions and responses; institutions should implement proper data protection measures and transparency about how this interaction data is used

### Level 5: Autonomous AI Textbooks

- **Characteristics**: Future systems that fully understand individual learner needs
- **Features**: Deep understanding of student knowledge, real-time generation of customized lessons
- **Current Status**: Aspirational, requiring advanced hardware and more reliable LLMs
- **Privacy Caution**: The most advanced system would require extensive student data collection, including detailed cognitive and behavioral patterns; the educational benefits must be balanced against stringent privacy protections and ethical considerations about AI autonomy in educational settings

## Educational Applications

- **Comparative Analysis**: Use the MicroSim to compare the features and capabilities of different textbook technologies
- **Educational Planning**: Help administrators understand the progression of educational technology to make informed decisions about textbook adoption
- **Student Information**: Introduce students to the different types of learning resources they might encounter in their educational journey

## Privacy Considerations Across Levels

As textbooks advance from static (Level 1) to autonomous (Level 5), data collection and privacy concerns increase significantly:

- **Level 1-2**: Minimal privacy concerns as little or no student-specific data is collected
- **Level 3**: Begins collecting student performance and behavior data to enable adaptation
- **Level 4**: Stores conversation histories and student queries that may contain personal information
- **Level 5**: Would require comprehensive student profiling to deliver fully personalized experiences

Educational institutions implementing higher-level intelligent textbooks should:

1. Develop clear data privacy policies
2. Obtain informed consent from students
3. Implement robust data security measures
4. Consider data minimization principles
5. Provide transparency about how AI systems use student data
6. Offer opt-out options where feasible

## Technical Notes
The MicroSim is built using p5.js and adapts to different screen sizes by:

- Adjusting step sizes and text formatting based on screen width
- Shortening labels on smaller screens for better readability
- Maintaining touch functionality for mobile devices

By exploring this MicroSim, users can gain a deeper understanding of how educational content is evolving with technology and the important considerations that come with these advancements.

## Related Concepts

- [Five Levels of Intelligent Textbooks](../../concepts/five-levels-of-intelligent-textbooks.md)
- [Workflow for Generating Intelligent Textbooks](../book-gen-workflow/index.md)

## References

1. [Five Levels of Intelligent Textbooks - Dan McCreary](https://dmccreary.medium.com/five-levels-of-intelligent-textbooks-b81a4c1525a0) - 2024 - Medium - the maturity model this MicroSim illustrates
2. [Intelligent tutoring system - Wikipedia](https://en.wikipedia.org/wiki/Intelligent_tutoring_system) - ongoing - Wikipedia - background on adaptive and AI-driven instruction
3. [Adaptive learning - Wikipedia](https://en.wikipedia.org/wiki/Adaptive_learning) - ongoing - Wikipedia - background on Level 3 adaptivity
4. [p5.js Reference](https://p5js.org/reference/) - ongoing - p5.js - documentation for the library that powers this MicroSim
