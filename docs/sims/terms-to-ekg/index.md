---
title: "Terms to Enterprise Knowledge Graph"
description: "Interactive infographic MicroSim of the ten steps to move from a simple list of business terms to an agentic EKG"
image: /sims/terms-to-ekg/terms-to-ekg.png
og:image: /sims/terms-to-ekg/terms-to-ekg.png
twitter:image: /sims/terms-to-ekg/terms-to-ekg.png
social:
  cards: false
quality_score: 100
---

# Terms to Enterprise Knowledge Graph

<iframe src="main.html" width="100%" height="624" scrolling="no"></iframe>

[Run Terms to Enterprise Knowledge Graph Fullscreen](main.html){ .md-button .md-button--primary }

[Edit in the p5.js Editor](https://editor.p5js.org/dmccreary/sketches/DH-rcSx9i)

Copy this iframe to your website:

```html
<iframe src="https://dmccreary.github.io/intelligent-textbooks/sims/terms-to-ekg/main.html" width="100%" height="624" scrolling="no"></iframe>
```

## Description

This infographic shows the ten stages an organization passes through as it moves from a raw list of business terms
to a real-time, AI-assisted Enterprise Knowledge Graph (EKG). Each stage adds structure and meaning to the
one before it, and each stage is a prerequisite for the next.

**How to use it:**

- **Hover** over (or touch) a stage box on the left to read a description of that stage on the right.
- **Click** a stage to open its entry in the textbook glossary in a new tab.

### The Ten Stages

1. **Terms List**: an inventory of terms and acronyms without definitions
2. **Business Glossary**: terms with informal, human-readable definitions
3. **Controlled Vocabulary**: a single approved definition per term, following ISO 11179 conventions
4. **Taxonomy**: a hierarchy of broader and narrower terms
5. **Ontology**: richer relationships such as synonyms, related terms, and part-whole
6. **Semantic Ontology**: every relationship has a formally approved type with clear semantics
7. **Knowledge Graph**: a formal, typed graph optimized for graph traversal
8. **Enterprise Knowledge Graph (EKG)**: concepts used consistently by people and AI agents across the enterprise
9. **AI Enhanced EKG**: a graph continuously created, enhanced, and monitored by AI agents
10. **Real-Time EKG**: a dynamic graph that continuously monitors products, customers, sales, and competitors

## Lesson Plan

### Learning Objectives

After using this MicroSim, students will be able to:

- **Sequence** the ten stages from a raw Terms List through Business Glossary, Controlled Vocabulary, Taxonomy, Ontology, and Semantic Ontology to a Real-Time EKG
- **Distinguish** a Business Glossary's informal definitions from a Controlled Vocabulary's single authoritative ISO 11179 definitions
- **Compare** a Taxonomy's broader/narrower hierarchy with an Ontology's richer synonym, related-term, and part-whole relationships
- **Explain** how a Semantic Ontology's formally typed relationships (partOf, causedBy, requires) enable logical reasoning that earlier stages cannot support
- **Identify** what an AI Enhanced EKG and a Real-Time EKG add beyond a static Enterprise Knowledge Graph

### Target Audience

Business analysts, data governance staff, information architects, and students in information-systems or
data-management courses (college level and professional development).

### Prerequisites

- Familiarity with the idea of a glossary or data dictionary
- Basic awareness of what a graph (nodes and relationships) is
- No programming background is required

### Activities

1. **Hover tour (5 minutes):** Hover over each of the ten stages in order and read its description. Summarize in one sentence what each stage adds to the previous one.
2. **Find the stage (10 minutes):** Given a list of artifacts from your own organization (a spreadsheet of acronyms, a data dictionary, an org-wide metadata catalog), decide which stage each one represents.
3. **Glossary dive (5 minutes):** Click the Controlled Vocabulary, Taxonomy, and Ontology boxes and compare their glossary definitions.
4. **Roadmap discussion (10 minutes):** In groups, choose the next stage your organization should aim for and list what people, process, and tools would be needed.

### Assessment

- Ask students to place a set of unlabeled examples (for instance, "a hierarchy of product categories" or "a list of acronyms") on the ten-stage ladder and justify each placement.
- Short answer: "What can a Semantic Ontology do that a Taxonomy cannot?"
- Short answer: "What does an AI Enhanced EKG add to an EKG, and what does a Real-Time EKG add beyond that?"

## References

1. [Controlled vocabulary](https://en.wikipedia.org/wiki/Controlled_vocabulary) - Wikipedia - what a controlled vocabulary is and how it reduces ambiguity
2. [ISO/IEC 11179](https://en.wikipedia.org/wiki/ISO/IEC_11179) - Wikipedia - the metadata registry standard whose naming and definition rules underpin controlled vocabularies
3. [Ontology (information science)](https://en.wikipedia.org/wiki/Ontology_(information_science)) - Wikipedia - formal representation of concepts and relationships
4. [Knowledge graph](https://en.wikipedia.org/wiki/Knowledge_graph) - Wikipedia - overview of knowledge graphs and their uses
5. [Knowledge Graphs](https://arxiv.org/abs/2003.02320) - 2021 - Hogan et al., ACM Computing Surveys (arXiv preprint) - a comprehensive survey of knowledge graph models, schemas, and quality
6. [Glossary of this textbook](https://dmccreary.github.io/intelligent-textbooks/glossary/) - Intelligent Textbooks - the definitions each stage box links to
7. [p5.js reference](https://p5js.org/reference/) - p5.js - the JavaScript library used to draw this infographic
