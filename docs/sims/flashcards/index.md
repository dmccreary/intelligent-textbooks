---
title: "Flashcards and Spaced Repetition"
description: "Resources for building AI-generated flashcards for intelligent textbooks, including a React flashcard app source, a sample generation prompt and a tutorial on spaced repetition algorithms."
quality_score: 30
---
# Flashcards and Spaced Repetition

Flashcards are one of the simplest and most effective study tools, and generative AI can
create a deck from a topic description or from pasted text in seconds. This page collects the
source and the documentation for the flashcard resources in this book.

!!! note "Source only, not an embedded MicroSim"
    `react-app.js` is a React component written for the Claude artifact runtime (it calls
    `window.claude.complete` to generate cards), so it cannot run as a standalone `main.html`
    on a static site. Paste it into a Claude artifact to try it. Turning it into a static MicroSim
    that loads a pre-built deck from JSON is a good follow-up project.

## What Is in This Directory

| File | Purpose |
|------|---------|
| [Spaced Repetition Algorithms](spaced-repitition.md) | A complete tutorial on the forgetting curve, SM-2, FSRS and the SuperMemo algorithms. |
| [Sample prompts](sample-prompts.md) | The prompt used to ask a generative AI to build the flashcard app. |
| `react-app.js` | The React flashcard app source: describe a topic or paste text, generate 3-10 cards, flip and step through them. |

## Description

The flashcard app has two ways to create a deck:

1. **Describe a topic.** The AI writes term and definition pairs about the topic.
2. **Paste text.** The AI extracts the key terms and their definitions from the text you paste.

In study mode each card shows a term on the front. Click the card to flip it with a horizontal animation to see the definition,
and use the arrows to move through the deck.

## Lesson Plan

### Learning Objectives

After using these resources, students will be able to:

- **Explain** (Understand) the spacing effect and the forgetting curve.
- **Generate** (Apply) a flashcard deck from course text with a generative AI.
- **Compare** (Analyze) the SM-2 and FSRS scheduling algorithms.

### Target Audience

High school and college students, and instructors who want to add retrieval practice to a course.

### Prerequisites

None for generating cards. The algorithm tutorial assumes basic algebra.

### Activities

1. **Generate (10 min).** Each student pastes a paragraph from a chapter and generates a deck.
2. **Edit (10 min).** Students remove or fix cards that are wrong or vague.
3. **Schedule (15 min).** Read the SM-2 section of the tutorial and compute the next interval for three cards by hand.

### Assessment

Collect each student's edited deck and a short explanation of which cards the AI got wrong and how they could tell.

## References

1. [Spaced repetition](https://en.wikipedia.org/wiki/Spaced_repetition) - 2024 - Wikipedia - Overview of the technique and its history.
2. [Forgetting curve](https://en.wikipedia.org/wiki/Forgetting_curve) - 2024 - Wikipedia - Ebbinghaus's model of memory decay.
3. [Spaced Repetition Algorithms Tutorial](spaced-repitition.md) - 2026 - Building Intelligent Textbooks - SM-2, FSRS and SuperMemo algorithms explained.
