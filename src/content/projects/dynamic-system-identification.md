---
title: Dynamic system identification
summary: A control systems study that estimated transfer-function models from generated servo-motor response data and compared their fit.
type: University coursework
status: Completed
date: "2025"
categories: [Control systems]
skills: [MATLAB, System identification, Transfer functions, RMS error]
contribution: I estimated model parameters from response data and compared candidate models using prediction error.
outcome: The study produced candidate transfer-function models and compared the error across different parameters and model orders.
image:
  path: images/dynamic-system-identification/project-illustration.webp
  alt: An illustrated servo motor beside a rising and settling response curve.
  caption: Servo-motor response. Concept illustration.
  width: 800
  height: 450
gallery:
  - path: images/dynamic-system-identification/servo-fit-reference.webp
    alt: Reference servo step response and fitted model response almost overlapping over one second.
    caption: Original Figure 2 from my EGB345 report. The candidate fitted by grid search follows the reference step response closely.
    width: 1280
    height: 720
  - path: images/dynamic-system-identification/elastic-actuator-fit.webp
    alt: Noisy actuator step-response trace and its smoother fitted model, with a peak and damped oscillations.
    caption: Original Figure 4 from the report. The fitted model captures the main transient behaviour of the series elastic actuator response.
    width: 1280
    height: 720
showSummary: false
showCaseImage: false
order: 7
---

## Problem

The EGB345 work asked how well a mathematical model could describe a servo motor’s response. I used generated response data to estimate model parameters and checked how closely the predicted output followed those data.

## Approach

I simulated the step response for candidate servo parameters on a grid and ranked them by root mean square error against the reference series. I overlaid the best fit to check where it diverged in time. In a separate series elastic actuator exercise, I fitted a third-order model by direct optimisation.

## Tools and how I used them

- I used **MATLAB** to read the response data and evaluate the candidate models.
- I fitted **transfer functions** to represent the relationship between the input and output.
- I used **RMS error** to quantify the difference between each predicted response and the reference data.

## Outcome

The example servo fit reported an RMS error of **0.0145**. The series elastic actuator fit reported **0.0200** against its own response data. The overlays show what those values capture and what they hide, including residual differences around the actuator’s peak and damped oscillations.
