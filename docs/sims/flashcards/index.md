---
title: Flashcards with Spaced Repetition
description: A free, no-server flashcard MicroSim that runs in any browser. Flip through a deck of book glossary terms, review with a spaced repetition scheduler, or paste in your own deck.
image: /sims/flashcards/flashcards.png
og:image: /sims/flashcards/flashcards.png
twitter:image: /sims/flashcards/flashcards.png
social:
  cards: false
quality_score: 100
---
# Flashcards with Spaced Repetition

<iframe src="main.html" width="100%" height="604" scrolling="no"></iframe>

[Run the Flashcards Fullscreen](main.html){ .md-button .md-button--primary }

Copy this iframe to your website:

```html
<iframe src="https://dmccreary.github.io/intelligent-textbooks/sims/flashcards/main.html" width="100%" height="604" scrolling="no"></iframe>
```

## Description

This MicroSim is a complete flashcard tool that runs entirely in your browser. There is no server,
no account and no AI service to call, so it works on any static site such as GitHub Pages. It starts with
a deck of the 50 terms from this book's [glossary](../../glossary.md).

**Three tabs**

- **Study.** Browse the deck in order or shuffled. Click the card (or press Space) to flip it, and use Prev and Next
  (or the left and right arrow keys) to move.
- **Spaced Review.** Flip a card, then rate how well you remembered it: **Again**, **Hard**, **Good** or **Easy**.
  The buttons show when you will see the card next. Cards you miss come back before the session ends, and cards you know
  are pushed further into the future. Keys **1** to **4** also rate a card.
- **Make a Deck.** Paste your own cards, load a file, or download the current deck as JSON.

Your review progress and your own deck are saved in your browser (`localStorage`) so you can return later. Nothing is sent anywhere.

### How the Scheduler Works

The review tab uses a simplified version of the SM-2 algorithm described in the
[Spaced Repetition Algorithms tutorial](spaced-repitition.md). Each card keeps an *ease* factor (starting at 2.5), a number of
successful repetitions and an interval in days.

| Rating | Effect on the card |
|--------|--------------------|
| Again | Repetitions reset to 0, interval 0 (shown again this session), ease drops by 0.20 |
| Hard | Interval grows by 20% (at least 1 day), ease drops by 0.15 |
| Good | First success: 1 day, second: 3 days, then interval times ease |
| Easy | First success: 3 days, then interval times ease times 1.3, ease rises by 0.15 |

### Making Your Own Deck

Open **Make a Deck** and paste cards in any of these formats, one card per line:

```text
Photosynthesis :: How plants turn light, water and carbon dioxide into sugar and oxygen
Mitochondria | The organelle that makes most of a cell's ATP
Osmosis,"Movement of water across a membrane toward the higher solute concentration"
```

You can also paste a JSON array such as `[{"front": "Term", "back": "Definition"}]`, or a file in any of these formats with **Load file**.

**Using an AI to write the cards.** Because this page cannot call an AI itself, open *Need help writing cards?*, type a topic
(or paste text to summarize) and press **Copy prompt**. Paste the prompt into any AI chatbot, copy its JSON answer and paste it into the
cards box. This replaces the earlier version of this MicroSim, which only worked inside the Claude artifact environment.

### Files

| File | Purpose |
|------|---------|
| `main.html`, `style.css`, `flashcards.js` | The MicroSim. Plain HTML, CSS and JavaScript with no libraries. |
| `deck.json` | The built-in deck (`{"title": ..., "cards": [{"front": ..., "back": ...}]}`). Edit it to ship your own default deck. |
| [spaced-repitition.md](spaced-repitition.md) | A tutorial on the forgetting curve, SM-2, FSRS and SuperMemo. |
| [sample-prompts.md](sample-prompts.md) | The prompts used to build and extend this MicroSim. |

## Lesson Plan

### Learning Objectives

After using this MicroSim, students will be able to:

- **Recall** (Remember) the key terms of a course by flipping through a deck.
- **Explain** (Understand) why spacing reviews improves long-term retention.
- **Create** (Create) a deck of accurate cards for a topic they are studying.
- **Evaluate** (Evaluate) their own confidence honestly by rating each card.

### Target Audience

High school and college students, and instructors who want to add retrieval practice to a course.

### Prerequisites

None. Reading the [spaced repetition tutorial](spaced-repitition.md) is helpful but optional.

### Activities

1. **Warm-up (5 min).** Study the glossary deck without rating. Which terms did you already know?
2. **Spaced review (10 min).** Switch to Spaced Review and work through a session of 10 new cards. Notice how the intervals shown on the buttons differ for Again and Easy.
3. **Make a deck (15 min).** In pairs, write 8 to 10 cards from a chapter, or have an AI draft them and fix every card that is wrong or vague. Share decks by downloading the JSON file.
4. **Reflect (5 min).** Come back the next day. Which cards are due and why?

### Assessment

Collect each pair's deck and a short note describing which cards an AI got wrong (if used) and how they were corrected.
A good deck has one idea per card, short answers and no ambiguous fronts.

## References

1. [Spaced repetition](https://en.wikipedia.org/wiki/Spaced_repetition) - 2024 - Wikipedia - Overview of the technique and its history.
2. [Forgetting curve](https://en.wikipedia.org/wiki/Forgetting_curve) - 2024 - Wikipedia - Ebbinghaus's model of memory decay that motivates spaced review.
3. [Spaced Repetition Algorithms Tutorial](spaced-repitition.md) - 2026 - Building Intelligent Textbooks - SM-2, FSRS and SuperMemo algorithms explained.
4. [Web Storage API](https://developer.mozilla.org/en-US/docs/Web/API/Web_Storage_API) - 2024 - MDN Web Docs - How the page saves your deck and progress in your browser.
