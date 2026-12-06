---
title: List of Concepts for The Next Evolution of OER
description: The numbered concepts covered in the OER and AI talk, grouped by category, with the slide that introduces each.
---

# List of Concepts

This is the complete list of the **82 concepts** discussed in the talk *The Next Evolution of OER: From Open Repositories to Interactive Intelligent Textbooks*. Each ConceptID matches the `ConceptID` column in `learning-graph.csv` and the node `id` in `learning-graph.json`.

The dependencies listed for each concept are the concepts a learner should understand first.

## OER Foundations (`OER`)

Open educational resources, the cost barrier, and the 5 Rs (plus the proposed 6th).

| ID | Concept | Prerequisites | Introduced on slide |
|---:|---------|---------------|---------------------|
| 1 | Textbook Cost Barrier | — | The Worldwide Need for OER |
| 2 | Open Educational Resources | 1 | The Worldwide Need for OER |
| 3 | Five Rs of OER | 2 | OER's Foundation: The 5 Rs |
| 4 | Retain | 3 | OER's Foundation: The 5 Rs |
| 5 | Reuse | 3 | OER's Foundation: The 5 Rs |
| 6 | Revise | 3 | OER's Foundation: The 5 Rs |
| 7 | Remix | 3 | OER's Foundation: The 5 Rs |
| 8 | Redistribute | 3 | OER's Foundation: The 5 Rs |
| 9 | Regenerate (Sixth R) | 3, 35, 62 | OER's Foundation: The 5 Rs |
| 10 | Free Personalized Learning | 2, 18 | The Worldwide Need for OER |

## Limits of Traditional Books (`LIM`)

Why static books and one-pace direct instruction fall short.

| ID | Concept | Prerequisites | Introduced on slide |
|---:|---------|---------------|---------------------|
| 11 | Static Printed Textbooks | — | The Limits of Direct Instruction and Printed Textbooks |
| 12 | Direct Instruction | — | The Limits of Direct Instruction and Printed Textbooks |
| 13 | One-Size-Fits-All Teaching | 12 | The Limits of Direct Instruction and Printed Textbooks |
| 14 | Passive Reading | 11 | The Limits of Direct Instruction and Printed Textbooks |
| 15 | Engagement Crisis | 14, 13 | The Limits of Direct Instruction and Printed Textbooks |
| 16 | No Feedback Loop | 11 | The Limits of Direct Instruction and Printed Textbooks |
| 17 | Teacher Overload | 13 | The Limits of Direct Instruction and Printed Textbooks |
| 18 | Personalization Barrier | 13, 16, 17 | The Worldwide Need for OER |

## Learning Sciences (`LSCI`)

Research on how people learn: cognitive load and active learning.

| ID | Concept | Prerequisites | Introduced on slide |
|---:|---------|---------------|---------------------|
| 19 | Learning Sciences | — | What the Learning Sciences Teach Us |
| 20 | Working Memory | 19 | What the Learning Sciences Teach Us |
| 21 | Cognitive Load | 20 | What the Learning Sciences Teach Us |
| 22 | Active Learning | 19, 14 | From Passive Reading to Active Learning |

## AI-Native Schools (`AINS`)

How AI tutors and human coaches change the school day.

| ID | Concept | Prerequisites | Introduced on slide |
|---:|---------|---------------|---------------------|
| 23 | Factory-Model School Day | 12 | AI-Native Schools |
| 24 | Adaptive AI Tutor | 18, 58 | AI-Native Schools |
| 25 | Human Coach | 24 | AI-Native Schools |
| 26 | Projects and Making | 22 | AI-Native Schools |
| 27 | AI-Native School Day | 23, 24, 25, 26 | AI-Native Schools |
| 28 | Teacher as Mentor | 27 | AI-Native Schools |
| 29 | Isolation Risk | 27 | AI-Native Schools |

## Learning Graph (`KG`)

The concept DAG that is the ground truth for generation and personalization.

| ID | Concept | Prerequisites | Introduced on slide |
|---:|---------|---------------|---------------------|
| 30 | Knowledge Representation | — | About Dan McCreary |
| 31 | Knowledge Graph | 30 | About Dan McCreary |
| 32 | Concept | — | The Key Data Structure: The Learning Graph |
| 33 | Prerequisite Dependency | 32 | The Key Data Structure: The Learning Graph |
| 34 | Directed Acyclic Graph | 31 | The Key Data Structure: The Learning Graph |
| 35 | Learning Graph | 34, 32, 33 | The Key Data Structure: The Learning Graph |
| 36 | ISO 11179 Definition | 32 | The Key Data Structure: The Learning Graph |
| 37 | Ground Truth for Generation | 35, 36 | The Key Data Structure: The Learning Graph |
| 38 | Next Concept Recommendation | 35 | The Key Data Structure: The Learning Graph |
| 39 | Hyper-Personalization | 38, 48, 18 | The Key Data Structure: The Learning Graph |

## Intelligent Textbooks (`ITB`)

MicroSims, interactivity, the five levels, and the movement.

| ID | Concept | Prerequisites | Introduced on slide |
|---:|---------|---------------|---------------------|
| 40 | Interactive Content | 22 | From Passive Reading to Active Learning |
| 41 | Levels of Interactivity | 40 | From Passive Reading to Active Learning |
| 42 | Intelligent Textbook | 40, 35 | The Interactive Intelligent Textbook Movement |
| 43 | Intelligent Textbook Movement | 42, 2 | The Interactive Intelligent Textbook Movement |
| 44 | MicroSim | 40 | High-Reuse MicroSims |
| 45 | Iframe Embedding | 44 | High-Reuse MicroSims |
| 46 | Write Once, Reuse Everywhere | 44, 5 | High-Reuse MicroSims |
| 47 | Five Levels of Textbooks | 42 | The Five Levels of Intelligent Textbooks |

## Feedback and Standards (`DATA`)

xAPI, LRS and the open standards that let a book observe learning.

| ID | Concept | Prerequisites | Introduced on slide |
|---:|---------|---------------|---------------------|
| 48 | Learning Event Tracking | 16, 42 | Feedback and Monitoring: xAPI and the LRS |
| 49 | Open Standards | — | Feedback and Monitoring: xAPI and the LRS |
| 50 | xAPI | 48, 49 | Feedback and Monitoring: xAPI and the LRS |
| 51 | Actor-Verb-Object Statement | 50 | Feedback and Monitoring: xAPI and the LRS |
| 52 | Learning Record Store | 50 | Feedback and Monitoring: xAPI and the LRS |
| 53 | Learning Management System | — | Feedback and Monitoring: xAPI and the LRS |
| 54 | LTI | 53, 49 | Feedback and Monitoring: xAPI and the LRS |
| 55 | Caliper Analytics | 52, 49 | Feedback and Monitoring: xAPI and the LRS |
| 56 | Comprehensive Learner Record | 53, 49 | Feedback and Monitoring: xAPI and the LRS |
| 57 | MicroSim Learning Events | 44, 51 | High-Reuse MicroSims |

## AI Generation and Skills (`GEN`)

AI capability growth, agent skills, and the textbook generation pipeline.

| ID | Concept | Prerequisites | Introduced on slide |
|---:|---------|---------------|---------------------|
| 58 | AI Capability Growth | — | AI Capability Is Doubling Every ~5 Months |
| 59 | Task Time Horizon | 58 | AI Capability Is Doubling Every ~5 Months |
| 60 | Five-Month Doubling | 59 | AI Capability Is Doubling Every ~5 Months |
| 61 | AI Agent | 58 | From 10,000 Hours to 10 Hours |
| 62 | Agent Skill | 61 | 130+ Case Studies |
| 63 | Curated Skill Library | 62 | 130+ Case Studies |
| 64 | Course Description | 32 | From 10,000 Hours to 10 Hours |
| 65 | Textbook Generation Pipeline | 64, 35, 62 | From 10,000 Hours to 10 Hours |
| 66 | Chapter Generation | 65 | From 10,000 Hours to 10 Hours |
| 67 | MicroSim Generation | 65, 44 | From 10,000 Hours to 10 Hours |
| 68 | Glossary, FAQs, and Quizzes | 65, 35 | From 10,000 Hours to 10 Hours |
| 69 | Quality Report | 66, 67, 68 | From 10,000 Hours to 10 Hours |
| 70 | 10,000 Hours to 10 Hours | 60, 69 | From 10,000 Hours to 10 Hours |
| 71 | Textbook Fleet | 70, 63 | 130+ Case Studies |
| 72 | Case Studies | 71 | 130+ Case Studies |

## Responsible Use (`RESP`)

Guardrails the OER community must own.

| ID | Concept | Prerequisites | Introduced on slide |
|---:|---------|---------------|---------------------|
| 73 | Responsible AI Use | 39, 65 | Responsible Use of AI-Native Textbooks |
| 74 | Content Accuracy | 73 | Responsible Use of AI-Native Textbooks |
| 75 | Bias and Equity | 73 | Responsible Use of AI-Native Textbooks |
| 76 | Student Data Privacy | 73, 48 | Privacy Is the Level-3 Inflection Point |
| 77 | FERPA | 76 | Feedback and Monitoring: xAPI and the LRS |
| 78 | Privacy Inflection Point | 76, 47 | Privacy Is the Level-3 Inflection Point |
| 79 | AI Transparency | 73 | Responsible Use of AI-Native Textbooks |
| 80 | AI Content Licensing | 73, 3 | Responsible Use of AI-Native Textbooks |
| 81 | Human Accountability | 73 | Responsible Use of AI-Native Textbooks |
| 82 | Community Governance | 73, 49 | Responsible Use of AI-Native Textbooks |
