---
title: AI Task Completion Time Doubling Every 5-7 Months
description: Interactive visualization of AI task completion capabilities, showing the 5-7 month doubling time discovered by METR research, with an optional regression extrapolation to 2030.
---

# AI Task Completion Time Doubling Every 5-7 Months

An interactive chart showing the exponential growth of AI task completion capabilities, based on research from METR (Model Evaluation and Threat Research).

<iframe src="./main.html" width="100%" height="520px" style="border: none;"></iframe>

[View Full Screen](./main.html){ .md-button .md-button--primary }

## Overview

The METR methodology measures AI capabilities by the **task horizon**—the duration of a human task that an AI system can complete with 50% probability of success. This metric provides a practical, real-world measure of AI capability growth.

## Key Findings

### The 5-7 Month Doubling Time

The chart plots METR's **Time Horizon 1.1** results, the longest task (measured by how long a human expert takes) that each frontier model completes with 50% success. A least-squares fit on a log scale gives a doubling time of about **6.0 months**. METR's own fits are 6.2 months over all time and about 4.2 months for models since 2023, which is why the title says 5-7 months.

- **GPT-2 (Feb 2019)**: about 3 seconds
- **GPT-4 (Mar 2023)**: 4 minutes
- **GPT-5 (Aug 2025)**: 203 minutes (about 3.4 hours)
- **Claude Opus 4.6 (Feb 2026)**: 719 minutes (about 12 hours)
- **Claude Mythos Preview, early (Apr 2026)**: 1,045 minutes (about 17 hours)

### Caution about long horizons

METR warns that measurements above 16 hours are unreliable with its current task suite, so the Mythos Preview point is drawn hollow and left out of the regression. METR's data page was last updated on September 8, 2026 and is no longer actively updated, so models released after April 2026 are not shown.

### Extrapolation to 2030

Checking **Extrapolate to 2030** draws the dashed regression line. If the trend continued at a 6.0-month doubling, the line gives:

| Date | Task Horizon (50% success) |
|------|--------------|
| Dec 2026 | about 13 hours |
| Dec 2027 | about 2 days |
| Dec 2028 | about 9 days |
| Dec 2030 | about 5 months |

These are extrapolations of a trend line, not predictions. They also lie far above the 16-hour range where METR considers its measurements reliable.

## Interactive Features

- **Scale Toggle**: Switch between linear and logarithmic views
- **Extrapolate to 2030**: Check to draw the dashed least-squares regression line and extend the chart to 2030 (by default the chart ends at Dec 2026)
- **Hover**: See model names, dates and exact values

## Implications for Education

If the trend holds, AI systems will handle tasks lasting days within a couple of years:

- Current frontier models handle tasks that take a human expert hours
- Multi-day autonomous projects become plausible within a few years
- Content creation costs fall as AI handles longer creative tasks

## Reference

- [METR Task-Completion Time Horizons of Frontier AI Models](https://metr.org/time-horizons/) (data: [benchmark_results_1_1.yaml](https://metr.org/assets/benchmark_results_1_1.yaml))
- [METR: Measuring AI Ability to Complete Long Tasks](https://metr.org/blog/2025-03-19-measuring-ai-ability-to-complete-long-tasks/)
