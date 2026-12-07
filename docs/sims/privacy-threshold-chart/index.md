---
title: "Privacy Threshold Chart"
description: "Visualization showing how data collection requirements escalate at Level 3 intelligent textbooks and above."
image: /sims/privacy-threshold-chart/privacy-threshold-chart.png
og:image: /sims/privacy-threshold-chart/privacy-threshold-chart.png
twitter:image: /sims/privacy-threshold-chart/privacy-threshold-chart.png
social:
  cards: false
quality_score: 100
---
# Privacy Threshold by Textbook Level

This chart illustrates the critical privacy inflection point at Level 3 intelligent textbooks.

<iframe src="main.html" width="100%" height="444" scrolling="no"></iframe>

[Run Privacy Threshold Chart Fullscreen](main.html){ .md-button .md-button--primary }

Copy this iframe to your website:

```html
<iframe src="https://dmccreary.github.io/intelligent-textbooks/sims/privacy-threshold-chart/main.html" width="100%" height="444" scrolling="no"></iframe>
```

## Description

This Chart.js bar chart plots the relative **data collection intensity** required at each of the five levels of intelligent textbooks. A dashed red line between Level 2 and Level 3 marks the **privacy threshold**: bars to its left (green) are minimal risk, and bars to its right (yellow, orange, red) require regulation. Hover over any bar to see a short description of what data is collected at that level.

The vertical axis is a qualitative, relative scale (None to Very High), not a measured quantity. It is meant to show the shape of the jump in data collection, not exact amounts.

### The Privacy Threshold

Below Level 3, intelligent textbooks can function with minimal or no student-specific data:

- **Level 1 (Static)**: No data collection
- **Level 2 (Interactive)**: Anonymous usage analytics only.
  Example: Web analytics logging such as how many users visited what pages
  and when they accessed the pages.  Minimal tracking of return visitors
  using web browser cookies.  Users can indicate what concepts they
  have mastered and a learning graph running in the browser can
  recommend the next concepts and content to learn.

At Level 3 and above, personalization requires detailed individual tracking:

- **Level 3 (Adaptive)**: Individual learning histories, performance data.
  Quiz and assessment results, prediction of next concepts, customization
  of learning path based on prior mastery of skills such as understanding
  an explanation using mathematical equations.
- **Level 4 (Chatbot)**: Conversation logs, question patterns,
  intent matching.
- **Level 5 (Autonomous)**: Comprehensive cognitive profiles
  including student fatigue, needed repetition levels for fact memorization.

### Regulatory Implications

This threshold triggers compliance requirements:

- **FERPA** (US): Education records protection
- **COPPA** (US): Children's privacy for K-12
- **GDPR** (EU): Consent, data minimization, right to erasure

## Lesson Plan

### Learning Objectives

After using this MicroSim, students will be able to:

- **Compare** the type and amount of student data collected at each of the five levels of intelligent textbooks
- **Explain** why the move from Level 2 to Level 3 is a privacy threshold
- **Identify** which regulations (FERPA, COPPA, GDPR) apply once individual student data is collected
- **Evaluate** the privacy trade-offs of adding adaptivity, chatbots, or autonomous tutoring to a textbook

### Target Audience

Textbook authors, instructional designers, educators, school administrators, and graduate students in educational technology.

### Prerequisites

- Familiarity with the five levels of intelligent textbooks
- A basic idea of what student data and privacy mean in education

### Activities

1. **Explore (5 min):** Hover over each bar and read the description of the data collected at that level.
2. **Locate the threshold (5 min):** Discuss why the chart shows a small step from Level 1 to Level 2 but a large jump to Level 3.
3. **Map regulations (10 min):** In small groups, choose one level and list which data would be collected, which regulations apply (FERPA, COPPA, GDPR), and what consent or minimization steps would be needed.
4. **Design trade-off (10 min):** Propose a Level 3 feature that personalizes learning while collecting as little data as possible.

### Assessment

- Ask students to explain in two or three sentences why Level 3 is the privacy threshold.
- Ask students to match each of the five levels with the type of data it collects.
- Evaluate the data-minimizing design proposal for its protection of student privacy.

## References

1. [Family Educational Rights and Privacy Act (FERPA)](https://studentprivacy.ed.gov/ferpa) - U.S. Department of Education - the US law protecting education records.
2. [Children's Online Privacy Protection Rule (COPPA)](https://www.ftc.gov/legal-library/browse/rules/childrens-online-privacy-protection-rule-coppa) - U.S. Federal Trade Commission - rules on collecting data from children under 13.
3. [General Data Protection Regulation](https://en.wikipedia.org/wiki/General_Data_Protection_Regulation) - Wikipedia - overview of the EU GDPR: consent, data minimization and the right to erasure.
4. [Five Levels of Intelligent Textbooks](https://dmccreary.medium.com/five-levels-of-intelligent-textbooks-b81a4c1525a0) - 2024 - Medium - the five-level model on which the chart's horizontal axis is based.
5. [Chart.js Documentation](https://www.chartjs.org/docs/latest/) - Chart.js Contributors - documentation for the charting library used by this MicroSim.
