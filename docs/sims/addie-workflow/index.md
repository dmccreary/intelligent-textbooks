---
title: "ADDIE Workflow Interactive MicroSim"
description: "An interactive p5.js diagram of the ADDIE instructional design model (Analysis, Design, Development, Implementation, Evaluation) with clickable phases, iteration arrows, and an animated flow."
image: /sims/addie-workflow/addie-workflow.png
og:image: /sims/addie-workflow/addie-workflow.png
twitter:image: /sims/addie-workflow/addie-workflow.png
social:
  cards: false
quality_score: 95
---
# ADDIE Workflow Interactive MicroSim

<iframe src="main.html" width="100%" height="724" scrolling="no"></iframe>

[Run ADDIE Workflow Fullscreen](main.html){ .md-button .md-button--primary }

Copy this iframe to your website:

```html
<iframe src="https://dmccreary.github.io/intelligent-textbooks/sims/addie-workflow/main.html" width="100%" height="724" scrolling="no"></iframe>
```

## Description

The ADDIE model is one of the most widely used instructional design frameworks. This interactive MicroSim helps you explore the five phases of ADDIE and understand how they work together to create effective learning experiences.

### The Five Phases

**Analysis** - Identify learning needs and define objectives

**Design** - Create the blueprint for your educational content

**Development** - Build the actual materials and content

**Implementation** - Deploy and deliver to learners

**Evaluation** - Assess effectiveness and gather feedback

### Interactive Features

**Click on Phases**: Click any of the five colored circles to see detailed tasks for that phase

**Show Iteration Arrows**: Enable this to see how you can loop back to earlier phases based on evaluation results

**Animate Flow**: Watch an animated particle move through the ADDIE process

**Show Task Checkboxes**: View the specific tasks within each phase as a checklist

**Animation Speed**: Control how fast the flow animation moves

**Reset All**: Clear the selected phase and stop the animation

### How to Use

1. **Explore Each Phase**: Click on each of the five colored circles to open a details panel showing the key tasks in that phase. Click the same circle again, or the close mark on the panel, to dismiss it.

2. **See the Iteration**: Check "Show Iteration Arrows" to visualize how ADDIE is not strictly linear. You often return to earlier phases to refine your work.

3. **Watch the Process**: Click "Animate Flow" to see a visual representation of moving through the ADDIE workflow, and use the speed slider to slow it down or speed it up.

4. **Track Progress**: Enable "Show Task Checkboxes" to see ADDIE as a project management tool with specific deliverables.

### Understanding ADDIE

#### Linear vs. Iterative

While ADDIE is often shown as a sequential process (Analysis, Design, Development, Implementation, Evaluation), in practice it is highly iterative. The iteration arrows show that:

- Evaluation findings often lead back to Analysis
- Development challenges may require revisiting Design
- Implementation issues might need Development changes
- Any phase can inform improvements to earlier phases

#### Why ADDIE Matters

ADDIE provides a structured approach to instructional design that:

- Ensures learner needs are identified upfront (Analysis)
- Creates clear plans before building (Design)
- Produces quality materials systematically (Development)
- Deploys effectively to learners (Implementation)
- Continuously improves based on data (Evaluation)

## Lesson Plan

### Learning Objectives

After using this MicroSim, students will be able to:

- **Identify** the five phases of the ADDIE model in order
- **Explain** the purpose and key tasks of each phase
- **Describe** why instructional design is iterative rather than strictly linear
- **Apply** the model by recognizing when evidence from one phase should send a designer back to an earlier phase

### Target Audience

Undergraduate students, new instructional designers, teachers, and anyone who creates educational content or intelligent textbooks.

### Prerequisites

- Basic understanding of educational content creation
- Familiarity with learning objectives (see [Bloom's Taxonomy](../blooms-taxonomy/index.md))

### Activities

1. **Explore (5 min)**: Click each phase in order (Analysis, Design, Development, Implementation, Evaluation) and read the task list in the details panel.
2. **Iterate (5 min)**: Enable "Show Iteration Arrows" and consider scenarios where you would loop back:
    - Evaluation reveals learners lack prerequisites: return to Analysis
    - Test users find materials confusing: return to Design
    - Assessments do not align with objectives: return to Development
3. **Animate (3 min)**: Use "Animate Flow" and the speed slider to visualize the continuous cycle of improvement.
4. **Discuss (5 min)**: Work through the discussion questions below in pairs.

### Assessment

- Give students a list of tasks and ask them to name the ADDIE phase each belongs to.
- Ask students to describe a scenario that requires iterating back to an earlier phase, and justify the choice.
- Have students sketch how each phase would apply to a specific project, such as building one chapter of a textbook.

## Discussion Questions

1. Why is Analysis the first phase? What happens if you skip it?

2. How does the iterative nature of ADDIE support continuous improvement?

3. When might you need to return from Implementation back to Design?

4. What types of data would you collect during Evaluation to inform the next iteration?

5. How does ADDIE compare to other instructional design models like SAM or Agile?

## Reflection

Consider a time when you created educational content without following a systematic process. What challenges did you face? How might ADDIE have helped?

## Related Concepts

- [SAM Process Model](../sam-process/index.md) - A more agile alternative to ADDIE
- [Bloom's Taxonomy](../blooms-taxonomy/index.md) - Frameworks for writing learning objectives (used in Analysis and Design phases)
- Assessment Design - Creating effective evaluations (Design and Evaluation phases)
- [Iterative Design (SAM)](../sam-process/index.md) - The philosophy behind cycling through phases

## Credits

This MicroSim was created to support the Intelligent Textbooks project and demonstrate interactive instructional design concepts.

## References

1. [ADDIE Model - Wikipedia](https://en.wikipedia.org/wiki/ADDIE_Model) - ongoing - Wikipedia - overview of the five ADDIE phases and their history
2. Branch, R. M. - 2009 - Springer - *Instructional Design: The ADDIE Approach*, the standard reference for the model
3. Morrison, G. R., Ross, S. J., Morrison, J. R., & Kalman, H. K. - 2019 - Wiley - *Designing Effective Instruction* (8th ed.), covers the instructional design process
4. Dick, W., Carey, L., & Carey, J. O. - 2014 - Pearson - *The Systematic Design of Instruction* (8th ed.), systems approach to instructional design
5. [p5.js Reference](https://p5js.org/reference/) - ongoing - p5.js - documentation for the library that powers this MicroSim
