---
title: "Educational Technology Standards Ecosystem"
description: "Interactive diagram showing how xAPI, LRS, LTI, IEEE, and IMS standards interrelate for intelligent textbooks."
image: /sims/standards-ecosystem/standards-ecosystem.png
og:image: /sims/standards-ecosystem/standards-ecosystem.png
twitter:image: /sims/standards-ecosystem/standards-ecosystem.png
social:
  cards: false
quality_score: 100
---

# Educational Technology Standards Ecosystem

<iframe src="main.html" width="100%" height="524" scrolling="no"></iframe>

[Run Educational Technology Standards Ecosystem Fullscreen](main.html){ .md-button .md-button--primary }

Copy this iframe to your website:

```html
<iframe src="https://dmccreary.github.io/intelligent-textbooks/sims/standards-ecosystem/main.html" width="100%" height="524" scrolling="no"></iframe>
```

## Description

This interactive diagram shows how educational technology standards support Level 3+ intelligent textbooks.
Each box is a standard, system, or regulation, colored by the family it belongs to, and each labeled arrow
describes how one relates to another (for example, an intelligent textbook *generates* xAPI statements, and an
xAPI statement is *stored in* a Learning Record Store).

**How to use it:**

- **Hover** over a node to see a one-line tooltip.
- **Click** a node to read a longer description in the panel below the diagram.
- **Click** the empty background to clear the panel.
- **Drag** a node to rearrange the diagram, or use the mouse wheel to zoom.
- Dashed arrows show looser relationships ("describes", "similar to", "subject to"); red arrows show regulatory obligations.

### Standards Categories

#### Core Data Standards (Blue)

- **xAPI**: Tracks learning activities as statements
- **LRS**: Stores learning records

#### IEEE Standards (Purple)

- **IEEE LTSC**: Learning Technology Standards Committee
- **IEEE LOM**: Learning Object Metadata for content description

#### IMS Global Standards (Teal)

- **LTI**: Tool interoperability with LMS
- **Caliper**: Analytics standard
- **CLR**: Portable credentials

#### Systems (Orange)

- **LMS**: Learning management systems such as Canvas, Blackboard, and Moodle
- **Intelligent Textbook (Level 3+)**: Adaptive and AI-powered textbooks

#### Regulatory Requirements (Red)

- **FERPA**: US student privacy
- **GDPR**: EU data protection

### How They Connect

1. **Intelligent textbooks** generate learning data using **xAPI**
2. Data is stored in an **LRS** (institution or student-controlled)
3. **LTI** connects textbooks to **LMS** platforms
4. **IEEE LOM** describes content for discovery
5. All Level 3+ systems must comply with **FERPA/GDPR**

## Lesson Plan

### Learning Objectives

After using this MicroSim, students will be able to:

- **Identify** the role of xAPI in emitting learning activity statements and the LRS in storing those records
- **Classify** each standard as a core data standard, an IEEE standard, an IMS Global standard, a system, or a regulation
- **Trace** the path of learning data from an intelligent textbook through xAPI to an institution-controlled or student-controlled LRS
- **Explain** how LTI connects a textbook to an LMS while IEEE LOM metadata makes its content discoverable
- **Evaluate** how FERPA and GDPR constrain the storage and transfer of student records in a Level 3+ system

### Target Audience

Instructional designers, educators, textbook authors, and technology leaders (college level and professional
development) who are planning or evaluating an intelligent textbook that records learner data.

### Prerequisites

- Familiarity with the idea of a learning management system (LMS)
- Basic awareness of the levels of textbook intelligence (Level 3+ means adaptive or AI-powered)
- No programming background is required

### Activities

1. **Guided exploration (5 minutes):** Click every node once and read its description. Group the nodes by color and name the common purpose of each group.
2. **Trace the data (5 minutes):** Starting at *Intelligent Textbook*, follow the arrows to the LRS and then to CLR. Write down each hop in one sentence.
3. **Regulation hunt (5 minutes):** Find every arrow that points to FERPA or GDPR. Discuss why the LRS, and not only the textbook, is subject to these regulations.
4. **Design discussion (10 minutes):** In small groups, decide whether your institution or the student should control the LRS, and list the privacy trade-offs of each choice.

### Assessment

- Ask students to redraw the diagram from memory with at least eight nodes and labeled relationships, then compare it with the MicroSim.
- Short quiz: "Which standard connects a textbook to an LMS?" (LTI), "Which standard stores xAPI statements?" (LRS), "Which regulations apply to student records?" (FERPA and GDPR).
- Written reflection (one paragraph): how would the data flow change if the textbook were Level 2 instead of Level 3+?

## References

1. [Experience API (xAPI)](https://en.wikipedia.org/wiki/Experience_API) - Wikipedia - overview of the ADL xAPI specification for recording learning activity statements
2. [Learning Record Store](https://en.wikipedia.org/wiki/Learning_record_store) - Wikipedia - what an LRS stores and how it relates to xAPI
3. [Learning Tools Interoperability](https://en.wikipedia.org/wiki/Learning_Tools_Interoperability) - Wikipedia - how LTI connects external tools such as textbooks to an LMS
4. [IMS Caliper Analytics](https://www.imsglobal.org/activity/caliper) - 1EdTech (IMS Global) - the Caliper learning analytics standard compared with xAPI
5. [Learning Object Metadata](https://en.wikipedia.org/wiki/Learning_object_metadata) - Wikipedia - the IEEE LOM standard for describing educational content
6. [Family Educational Rights and Privacy Act (FERPA)](https://www2.ed.gov/policy/gen/guid/fpco/ferpa/index.html) - U.S. Department of Education - US student privacy law
7. [General Data Protection Regulation (GDPR)](https://gdpr-info.eu/) - EU regulation 2016/679 - EU data protection rules for student data
8. [vis-network documentation](https://visjs.github.io/vis-network/docs/network/) - vis.js - the JavaScript library used to draw this diagram
