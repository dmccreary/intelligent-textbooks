---
title: One Year of Intelligent Textbooks
description: A 25-minute talk on how AI agent skills improved the quality of 130+ intelligent textbooks in 2026, and what 2027 may bring for AI-native schools.
image: slides/one-year-of-progress/thumbnail.png
og:image: /slides/one-year-of-progress/thumbnail.png
twitter:image: /slides/one-year-of-progress/thumbnail.png
social:
  cards: false
hide:
  - toc
---
# One Year of Intelligent Textbooks

### What Changed in 2026, and What Comes Next

- Dan McCreary — Head of the Intelligent Textbook OER Movement
- December 2026
- LinkedIn: [https://www.linkedin.com/in/danmccreary/](https://www.linkedin.com/in/danmccreary/)
- Slides: [https://dmccreary.github.io/intelligent-textbooks/slides/one-year-of-progress/](https://dmccreary.github.io/intelligent-textbooks/slides/one-year-of-progress/)

<div style="display: flex; align-items: center; justify-content: space-between; gap: 1em; margin: 1em 0;">
<img src="../../img/mascot/axiom-welcome.png" alt="Axiom, the intelligent textbooks mascot" style="width: 110px; height: auto; margin: 0;">
<img src="./qr-code.png" alt="QR code linking to this slide deck" title="Scan to open these slides" style="width: 180px; height: 180px; margin: 0; border-radius: 6px; background: #fff; padding: 8px;">
</div>

## The Year in Three Sentences

- In **2025**, I fixed what AI made
- In **2026**, I wrote down what good looks like, and AI followed it
- In **2027**, the question is what schools will do with the time they get back

## The Library More Than Tripled

Books listed on the case studies page:

<div style="display: flex; flex-direction: column; gap: 0.7em; margin: 1.2em 0;">
<div style="display: flex; align-items: center; gap: 0.8em;"><span style="width: 7em;">Dec 2025</span><span style="width: 21%; height: 1.5em; background: #ffb74d; border-radius: 4px;"></span><strong>39</strong></div>
<div style="display: flex; align-items: center; gap: 0.8em;"><span style="width: 7em;">Mar 2026</span><span style="width: 38%; height: 1.5em; background: #4a90e2; border-radius: 4px;"></span><strong>72</strong></div>
<div style="display: flex; align-items: center; gap: 0.8em;"><span style="width: 7em;">Jun 2026</span><span style="width: 55%; height: 1.5em; background: #4a90e2; border-radius: 4px;"></span><strong>103</strong></div>
<div style="display: flex; align-items: center; gap: 0.8em;"><span style="width: 7em;">Sep 2026</span><span style="width: 62%; height: 1.5em; background: #4a90e2; border-radius: 4px;"></span><strong>117</strong></div>
<div style="display: flex; align-items: center; gap: 0.8em;"><span style="width: 7em;">Dec 2026</span><span style="width: 70%; height: 1.5em; background: #43a047; border-radius: 4px;"></span><strong>132</strong></div>
</div>

- One book, *AI Assisted Geometry*, went from **25 to 173 MicroSims**
- The bigger story is **quality**, not count

[Intelligent Textbook Case Studies](https://dmccreary.github.io/intelligent-textbooks/case-studies/)

## One Pipeline, From Course Description to Evidence

Each step limits what the next step can get wrong.

<iframe src="../../sims/book-gen-workflow/main.html" height="604px" width="100%" scrolling="no"></iframe>

[Book Generation Workflow](../../sims/book-gen-workflow/index.md)

## Same MicroSim, One Year Apart

<div style="display: flex; gap: 2%; align-items: flex-start;">
<div style="flex: 1; min-width: 0;"><strong>2025</strong><img src="./waveform-fft-2025.png" alt="2025 version of the waveform FFT MicroSim, with a frequency bar drawn through its own label and no scale on the vertical axes" style="width: 100%; height: auto; margin: 0.4em 0;"></div>
<div style="flex: 1; min-width: 0;"><strong>2026</strong><img src="./waveform-fft-2026.png" alt="2026 version of the waveform FFT MicroSim, with scaled axes, gridlines, a labeled frequency bar and a full-width slider" style="width: 100%; height: auto; margin: 0.4em 0;"></div>
</div>

- **2025:** the frequency bar runs through its own label, and the vertical axes have no scale
- **2026:** every axis has numbers, the harmonic is labeled, and the period is calculated

[Run the 2026 version](https://dmccreary.github.io/signal-processing/sims/fft-waveform-types/)

## Better Layout, Better Teaching

<div style="display: flex; gap: 2%; align-items: flex-start;">
<div style="flex: 1; min-width: 0;"><strong>2025</strong><img src="./sine-wave-2025.png" alt="2025 version of the sine wave MicroSim, showing a curve with no numbers on either axis" style="width: 100%; height: auto; margin: 0.4em 0;"></div>
<div style="flex: 1; min-width: 0;"><strong>2026</strong><img src="./sine-wave-2026.png" alt="2026 version of the sine wave MicroSim, with a live equation, units, and amplitude and period marked on the curve" style="width: 100%; height: auto; margin: 0.4em 0;"></div>
</div>

- **2025:** you could move a slider and watch a curve change
- **2026:** you can see **what** changed, in the equation, the units, and on the curve

[Run the 2026 version](https://dmccreary.github.io/signal-processing/sims/sine-wave/)

## Every Mistake Became a Rule

We stopped fixing MicroSims one at a time and started fixing the **skills** that make them.

- **April:** every diagram must be interactive
- **May:** the agent looks at its own screenshot and reviews the layout
- **July:** one toolkit handles all MicroSim quality checks
- **October:** simulations load paused, so the student starts them

A fix found in one book now helps every book that follows.

## The Content Generation Guide

Since June 2026, one file has told every agent how to write the book.

- **Voice:** one consistent guide speaks to the student
- **Depth:** concepts that many others depend on get more words and a worked example
- **No padding:** a short, correct chapter beats a long one
- **Show, don't tell:** add an example or a MicroSim, not another paragraph

The rules moved out of my head and into the repository.

## Mascots With a Job

The first mascot callouts appeared in February 2026. Now **70+ mascots** guide our readers.

<div style="display: flex; align-items: flex-end; justify-content: space-between; gap: 2%; margin: 1em 0; text-align: center;">
<div style="flex: 1; min-width: 0;"><img src="../../img/mascot/axiom-welcome.png" alt="Axiom waving welcome" style="height: 130px; width: auto; max-width: 100%; object-fit: contain; margin: 0 auto;">Why this matters</div>
<div style="flex: 1; min-width: 0;"><img src="../../img/mascot/axiom-thinking.png" alt="Axiom thinking" style="height: 130px; width: auto; max-width: 100%; object-fit: contain; margin: 0 auto;">Key idea</div>
<div style="flex: 1; min-width: 0;"><img src="../../img/mascot/axiom-tip.png" alt="Axiom giving a tip" style="height: 130px; width: auto; max-width: 100%; object-fit: contain; margin: 0 auto;">Shortcut</div>
<div style="flex: 1; min-width: 0;"><img src="../../img/mascot/axiom-warning.png" alt="Axiom giving a warning" style="height: 130px; width: auto; max-width: 100%; object-fit: contain; margin: 0 auto;">Common mistake</div>
<div style="flex: 1; min-width: 0;"><img src="../../img/mascot/axiom-encourage.png" alt="Axiom encouraging the reader" style="height: 130px; width: auto; max-width: 100%; object-fit: contain; margin: 0 auto;">Hard part ahead</div>
</div>

- Each pose is a **signal** to the reader
- If a callout teaches nothing, it gets cut

## The Five Levels of Intelligent Textbooks

Most of our books are at Level 2. The next steps need a place to store evidence of learning.

<iframe src="../../sims/book-levels/main.html" height="621px" width="100%" scrolling="no"></iframe>

[The Five Levels of Intelligent Textbooks](../../sims/book-levels/index.md)

## Watch a MicroSim Report What a Student Did

Move the slider, press Start, and read the xAPI statements as they appear.

<iframe src="https://dmccreary.github.io/learning-record-store/sims/bouncing-ball/main.html" height="830px" width="100%" scrolling="no" style="background: #fff;"></iframe>

[Bouncing Ball with xAPI](https://dmccreary.github.io/learning-record-store/sims/bouncing-ball/)

## Our First Learning Record Store

A **Learning Record Store (LRS)** keeps the evidence, so a book can respond to each student.

- **Level 3:** adapt the path to what this student has mastered
- **Level 4:** a tutor that knows what the student has tried
- **Level 5:** new lessons generated for one learner

We now have a **working prototype**, with dashboards for teachers, authors, and administrators.

**Level 3 is the privacy line.** Each school must decide whether its security policy allows student records, and who can see them.

[Learning Record Store](https://dmccreary.github.io/learning-record-store/)

## AI Agents Keep Taking On Longer Tasks

METR measures the length of task, in human time, that an agent completes half of the time.

<iframe src="../../sims/metr-task-horizon/main.html" height="487px" width="100%" scrolling="no"></iframe>

[AI Task Horizon Chart](../../sims/metr-task-horizon/index.md)

## What One More Year of Doubling Means

If task length keeps doubling at this rate, it grows this much by the end of 2027:

<div style="display: flex; flex-direction: column; gap: 0.7em; margin: 1.2em 0;">
<div style="display: flex; align-items: center; gap: 0.8em;"><span style="width: 19em;">Every 5 months (our planning number)</span><span style="width: 22%; height: 1.5em; background: #4a90e2; border-radius: 4px;"></span><strong>about 5 times</strong></div>
<div style="display: flex; align-items: center; gap: 0.8em;"><span style="width: 19em;">Every 4.2 months (METR, models since 2023)</span><span style="width: 31%; height: 1.5em; background: #4a90e2; border-radius: 4px;"></span><strong>about 7 times</strong></div>
<div style="display: flex; align-items: center; gap: 0.8em;"><span style="width: 19em;">Every 3.6 months (METR, November 2026)</span><span style="width: 44%; height: 1.5em; background: #43a047; border-radius: 4px;"></span><strong>about 10 times</strong></div>
</div>

- These are mostly **software tasks**, not a measure of teaching or learning
- A trend is not a promise, so we plan for a range

[METR Q4 2026 Capability Update](https://metr.org/blog/2026-11-20-q4-2026-capability-update/)

## What I Expect in 2027

- Whole books **checked and repaired** by agents, not only generated
- MicroSims that **report evidence** by default
- The first **Level 3 pilots** in schools whose policies permit them
- Content that costs almost nothing, so **trust and review** become the scarce part

## Predictions for 2027: AI That Sees and Listens

New models will be much faster at **recognizing what is on the screen** and **responding to your voice**.

- **Already here:** OpenAI launched **Skydive** for ChatGPT in December 2026. OpenAI says it reacts to the screen **17 times faster** than ChatGPT's earlier computer use
- It watches the screen, listens to the microphone, and can start working **while you are still talking**
- **Next:** a student says *"make the ball go faster"* and the simulation changes
- The AI sees the result and asks, *"What do you think will happen next?"*
- Students who cannot easily use a mouse or keyboard gain a new way to explore

[OpenAI: Meet Skydive](https://openai.com/index/meet-skydive/)

## Predictions for 2027: Personal Agents Create and Review

A **personal agent** does multi-step work for you, and comes back when it is done or needs a decision.

<div style="display: flex; gap: 2%; align-items: stretch; margin: 1em 0;">
<div style="flex: 1; min-width: 0; border-top: 6px solid #4a90e2; background: rgba(128, 128, 128, 0.15); border-radius: 6px; padding: 0.7em 1em;"><strong>Agents that create</strong><div style="margin-top: 0.5em;">Draft the course description</div><div style="margin-top: 0.5em;">Watch for new research and suggest updates</div><div style="margin-top: 0.5em;">Build and repair MicroSims</div><div style="margin-top: 0.5em;">Adapt examples for a local class</div></div>
<div style="flex: 1; min-width: 0; border-top: 6px solid #ffb74d; background: rgba(128, 128, 128, 0.15); border-radius: 6px; padding: 0.7em 1em;"><strong>Agents that review</strong><div style="margin-top: 0.5em;">Check facts and references</div><div style="margin-top: 0.5em;">Read each chapter as a new student would</div><div style="margin-top: 0.5em;">Test every MicroSim on a phone and a laptop</div><div style="margin-top: 0.5em;">Look for bias and hard-to-read text</div></div>
<div style="flex: 1; min-width: 0; border-top: 6px solid #43a047; background: rgba(128, 128, 128, 0.15); border-radius: 6px; padding: 0.7em 1em;"><strong>People who decide</strong><div style="margin-top: 0.5em;">Set the goals</div><div style="margin-top: 0.5em;">Judge what is true and what matters</div><div style="margin-top: 0.5em;">Listen to real students</div><div style="margin-top: 0.5em;">Approve what gets published</div></div>
</div>

- Five major personal agent products arrived in **2026**
- The agent that **reviews** should not be the agent that **wrote** it

[My talk on personal agents and research](https://dmccreary.github.io/ai-for-ee-research/slides/overview-microsims/)

## AI-Native Schools: Mornings With AI, Afternoons With Each Other

<iframe src="https://dmccreary.github.io/ai-native-schools/sims/factory-vs-ai-native-day/main.html" height="720px" width="100%" scrolling="no"></iframe>

[AI-Native Schools](https://dmccreary.github.io/ai-native-schools/)

## Pro-Social Time Must Be Designed

If students learn the core subjects in less time, what fills the rest of the day?

- **Make:** music, theater, art, robotics, maker spaces
- **Move:** sports, dance, outdoor time
- **Serve:** community projects, mentoring younger students
- **Belong:** clubs, teams, and an adult who knows you

Teachers do more **coaching and mentoring**, and less lecturing. Our example school needs about **10% more** adult time, not less.

Without a plan, free time can turn into more screen time.

## What Still Needs People

1. **Proof of learning:** we can show better books, but we have not yet shown better learning
2. **Accuracy:** experts must still check what AI writes
3. **Privacy:** schools must own the decision about student data
4. **Fairness:** every school should benefit, not only wealthy ones
5. **Care:** no agent replaces an adult who believes in a student

## Help Us With the Next Year

- **Teachers:** try one MicroSim in class and tell us what happened
- **Schools:** pilot one book, and help us measure learning
- **Authors:** write a course description and build a book with our skills
- **Experts:** review a chapter in your field

**In 2026 we learned how to make better textbooks. In 2027, let's learn how to make better school days.**

**Thank You!**<br>
Dan McCreary<br>
LinkedIn: [https://www.linkedin.com/in/danmccreary/](https://www.linkedin.com/in/danmccreary/)

## References

- **[Case Studies](https://dmccreary.github.io/intelligent-textbooks/case-studies/)** — 130+ intelligent textbooks
- **[iBook Skills](https://dmccreary.github.io/ibook-skills/)** — the agent skills that build them
- **[MicroSims paper](https://arxiv.org/abs/2511.19864)** — Lockhart, McCreary, and Peterson, 2025
- **[Five-Level Model of Intelligent Textbooks](https://github.com/dmccreary/intelligent-textbooks/blob/main/papers/five-levels/abstract.md)** — the classification framework
- **[Learning Record Store](https://dmccreary.github.io/learning-record-store/)** — storing evidence of learning
- **[AI-Native Schools](https://dmccreary.github.io/ai-native-schools/)** — redesigning the school day
- **[AI for EE Research](https://dmccreary.github.io/ai-for-ee-research/)** — working with a team of personal agents
- **[METR Time Horizons](https://metr.org/time-horizons/)** — measuring AI agent capability
