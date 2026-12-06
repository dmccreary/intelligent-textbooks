---
title: The Next Evolution of OER
description: A 30-minute talk for the LibreTexts OER + AI panel on moving from open textbook repositories to interactive, AI-powered intelligent textbooks.
image: slides/oer-and-ai/thumbnail.png
og:image: /slides/oer-and-ai/thumbnail.png
twitter:image: /slides/oer-and-ai/thumbnail.png
social:
  cards: false
hide:
  - toc
---
# The Next Evolution of OER

### From Open Repositories to Interactive Intelligent Textbooks

- Dan McCreary — Head of the Intelligent Textbook OER Movement
- LibreTexts Panel: *OER Meets AI*
- Monday, December 8, 2026
- LinkedIn: [https://www.linkedin.com/in/danmccreary/](https://www.linkedin.com/in/danmccreary/)
- Slides: [https://dmccreary.github.io/intelligent-textbooks/slides/oer-and-ai/](https://dmccreary.github.io/intelligent-textbooks/slides/oer-and-ai/)

<img src="../../img/mascot/axiom-welcome.png" alt="Axiom, the intelligent textbooks mascot" style="position: fixed; left: 60px; bottom: 60px; width: 110px; height: auto; margin: 0;">

<img src="./qr-code.png" alt="QR code linking to this slide deck" title="Scan to open these slides" style="position: fixed; left: calc(70% + 20px); transform: translateX(-50%); bottom: 120px; width: 220px; height: 220px; margin: 0; border-radius: 6px; background: #fff; padding: 8px;">

## About Dan McCreary

- BA in Physics / Computer Science, Carleton College
- MSEE, University of Minnesota
- DSP hardware at **Bell Laboratories**
- Worked for Steve Jobs at **NeXT Computer**
- Co-founded the **NoSQL Now!** conferences; co-authored *Making Sense of NoSQL*
- Distinguished Engineer at UnitedHealth Group / Optum — helped build one of the world's largest healthcare knowledge graphs
- Former **Head of AI at TigerGraph** (Silicon Valley)
- Today: using GenAI and agent skills to generate **interactive intelligent textbooks**

*"The key to artificial intelligence is knowledge representation."* - Jeff Hawkins

## The Worldwide Need for OER

How would the world change if a 12-year-old girl in a remote village in Africa had access to the **same quality** of education as every student at MIT?

- Most of the world's learners **cannot afford** commercial textbooks — often **US $200+** each
- Printed books are **static** (printed in 2019, still used in 2026) and usually **one language**
- OER removed the **cost** barrier for open content worldwide
- AI can now remove the **personalization** barrier
- My mission: ultra-high-quality, hyper-personalized learning using interactive intelligent textbooka — **free for every child on Earth**

## OER's Foundation: The 5 Rs (and a Proposed 6th)

David Wiley's **5 Rs** define what "open" means: **Retain, Reuse, Revise, Remix, Redistribute**.

AI suggests a **6th R — Regenerate**: recreate a textbook from its underlying *learning graph* and reusable *skills*, not just from its rendered chapters.

<iframe src="../../sims/five-rs-oer/main.html" height="802px" width="100%" scrolling="no"></iframe>

[The 5Rs of OER MicroSim](../../sims/five-rs-oer/index.md)

## The Limits of Direct Instruction and Printed Textbooks

- **"Direct instruction"** = one pace, one path, one voice for 30 different students
- One-size-fits-all **fails the 80%**: advanced learners are bored, struggling learners are lost
- Passive reading ≠ learning — the **engagement crisis**
- No feedback loop: the book never knows whether the student understood
- Teachers are **drowning** — no time to personalize for every learner
- Decades of evidence show lecture-and-read leaves most learners behind

## From Passive Reading to Active Learning

The learning sciences are clear: students learn more when content is **interactive**, not static.

<iframe src="../../sims/levels-of-interactivity/main.html" height="505px" width="100%" scrolling="no"></iframe>

[Levels of Interactivity](../../sims/levels-of-interactivity/index.md)

## AI-Native Schools: The Factory Day vs. the AI-Native Day

Same building, used differently — the whole argument of the book in one picture.

- **Morning:** an **adaptive AI tutor** at each student's own pace, with a **coach** circulating
- **Afternoon:** **projects, making, and performance** — the pro-social core
- The teacher moves from grading late at night to **mentoring one student at a time**
- The isolation risk is real — **screen-time limits and small-group coaching** are the answer

<iframe src="https://dmccreary.github.io/ai-native-schools/sims/factory-vs-ai-native-day/main.html" height="720px" width="100%" scrolling="no"></iframe>

[AI-Native Schools](https://dmccreary.github.io/ai-native-schools/)

## What the Learning Sciences Teach Us

Good design manages **cognitive load** — don't overwhelm a learner's working memory.

<iframe src="../../sims/cognitive-load/main.html" height="550px" width="100%" scrolling="no"></iframe>

[Cognitive Load Visualizer](../../sims/cognitive-load/index.md)

## The Key Data Structure: The Learning Graph

- A **Directed Acyclic Graph (DAG)** of concepts and the order in which to learn them
- Each concept has a precise, **ISO 11179**-style definition and explicit prerequisites
- It is the **ground truth** behind content generation and hyper-personalization
- It lets the book answer the core question: *what should this student learn next?*

<iframe src="graph-viewer.html" height="680px" width="100%" scrolling="no"></iframe>

## The Interactive Intelligent Textbook Movement

Decades of ideas — from Piaget and knowledge spaces to generative AI — now converge.

<iframe src="../../sims/intelligent-textbook-timeline/main.html" height="730px" width="100%" scrolling="no"></iframe>

[History of Intelligent Textbooks](../../sims/intelligent-textbook-timeline/index.md)

## High-Reuse MicroSims

A **MicroSim** is a small, embeddable, interactive simulation — the atom of an intelligent textbook.

- Generated by AI, embedded anywhere with a simple `<iframe>`
- **Write once, reuse everywhere** — one sine-wave sim serves physics, math, and signal processing
- Every diagram becomes interactive (and can emit learning events)
- Over **5,000** MicroSims built across our textbook fleet
- Detailed metadata generated to promote reuse over multiple textbooks

<iframe src="../../sims/microsim-uniqueness/main.html" height="485px" width="100%" scrolling="no"></iframe>

## The Five Levels of Intelligent Textbooks

A maturity model — from a static PDF all the way to a fully personalized AI tutor.

<iframe src="../../sims/book-levels/main.html" height="500px" width="100%" scrolling="no"></iframe>

[The Five Levels of Intelligent Textbooks](../../sims/book-levels/index.md)

## Feedback and Monitoring: xAPI and the LRS

To personalize, a book must **observe** learning — through open standards, not walled gardens.

- **xAPI** records each activity as a statement: *actor – verb – object*
- An **LRS** (Learning Record Store) stores those statements for analysis
- **LTI / Caliper / CLR** connect to the LMS and carry portable credentials
- **FERPA** and privacy rules govern the data

<iframe src="../../sims/standards-ecosystem/main.html" height="520px" width="100%" scrolling="no"></iframe>

## Privacy Is the Level-3 Inflection Point

The moment a book begins tracking individuals, privacy becomes the central design constraint.

<iframe src="../../sims/privacy-threshold-chart/main.html" height="480px" width="100%" scrolling="no"></iframe>

[Privacy Threshold Chart](../../sims/privacy-threshold-chart/index.md)

## AI Capability Is Doubling Every ~5 Months

**Task-completion time horizon** (METR): the length of a task — measured in *human* time — that an agent finishes at a stated reliability.

- The horizon has been **doubling roughly every 5 months**
- Like Moore's Law, but for *agentic* capability
- What is impractical today becomes routine within a year

<iframe src="../../sims/metr-task-horizon/main.html" height="520px" width="100%" scrolling="no"></iframe>

## From 10,000 Hours to 10 Hours

What does a ~5-month doubling actually buy an educator?

- A task that once took a team **10,000 hours** — a 1,000-page textbook with 100 interactive MicroSims — can now be produced in roughly **10 hours** of agent time
- The pipeline: **course description → learning graph → chapters → MicroSims → glossary, FAQs, quizzes → quality report**
- Reusable **agent skills** make each step repeatable and consistently high quality
- This is why a small team can now maintain a whole **fleet** of intelligent textbooks

## 130+ Case Studies — Built with AI Agent Skills

- A fleet of **130+** interactive intelligent textbooks, generated with reusable **agent skills**
- A **skill** is a reusable package that teaches an agent to do one task the same way every time
- A curated skill library gave us a **~100×** improvement in MicroSim quality
- Titles span Python, Calculus, Chemistry, Biology, Signal Processing, Quantum Computing, Dementia Care, and more
- Fully open and reproducible: a course description goes in, a complete textbook comes out

[Intelligent Textbook Case Studies](https://dmccreary.github.io/intelligent-textbooks/case-studies/)

## Responsible Use of AI-Native Textbooks

Power this large demands guardrails. Open questions the OER community must own:

1. **Accuracy** — who verifies AI-generated content against ground truth?
2. **Bias and equity** — does personalization close learning gaps, or widen them?
3. **Privacy** — who owns and protects student learning records?
4. **Transparency** — disclose when content or feedback is AI-generated
5. **Licensing** — how do the 5 Rs apply to AI-*regenerated* content?
6. **Human accountability** — the educator stays responsible for the pedagogy
7. **Sustainability** — community-governed infrastructure, not vendor lock-in

## Conclusion and Call to Action

- OER removed the **cost** barrier; AI removes the **personalization** barrier
- The next OER is **integrated, community-governed, and intelligent** — not just a repository
- Open standards (**xAPI / LRS**), a shared **learning graph**, and reusable **skills** are the infrastructure
- Try it yourself: *"Use Dan McCreary's iBook Skills to generate me a textbook from this course description."*

**Because every child on Earth can be Nell from Diamond Age.**

**Thank You!**

<img src="../../img/cover.png" alt="Intelligent textbook cover" style="position: fixed; right: 60px; bottom: 60px; width: 210px; height: auto; margin: 0; border-radius: 6px;">
