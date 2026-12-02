---
title: Rover camera control and signal analysis
summary: A MATLAB study of closed-loop camera positioning and frequency-domain filtering for a simulated rover.
type: University team project
status: Completed
categories: [Control systems]
skills: [MATLAB, Feedback control, Transfer functions, Fourier analysis, Image filtering]
contribution: I worked on the camera-control and signal-analysis coursework, including simulation and interpretation of the responses.
outcome: The report demonstrated a simulated camera pan and evaluated filtering on noisy image data.
image:
  path: images/rover-camera-control/project-illustration.webp
  alt: An illustrated wheeled rover with a pivoting camera above its chassis.
  caption: Rover camera positioning. Concept illustration.
  width: 800
  height: 450
gallery:
  - path: images/rover-camera-control/rover-initial-feedback.webp
    alt: Simulated camera position step response that overshoots and oscillates before settling.
    caption: Initial position-feedback model from the report. The overshoot and oscillations motivated the gain sweep.
    width: 1280
    height: 720
  - path: images/rover-camera-control/rover-filter-comparison.webp
    alt: The same rover image before filtering and after five passes, when the landscape is easier to see.
    caption: The same received image before filtering and after five passes with the selected filter.
    width: 1280
    height: 720
showSummary: false
showCaseImage: false
order: 18
---

## Problem

The EGB242 team examined several tasks in a simulated rover mission. Two of them were positioning a camera for a panoramic sweep and recovering useful image detail from a noisy transmitted signal.

## Approach

We modelled the camera’s DC motor and compared its open-loop response with a position-feedback model. The first feedback response settled at a steady angle, but it overshot by about 45% in simulation. We varied the forward and feedback gains to examine the trade-off between a faster response and less overshoot. For the image task, we reconstructed the noisy pixel stream and compared the result across successive filter passes.

## Tools and how we used them

- We used **MATLAB transfer-function and step-response models** to examine camera position, settling and overshoot.
- We used **position feedback and gain sweeps** to compare candidate responses before running the simulated pan.
- We used the **fast Fourier transform and frequency-domain filtering** to locate noise and assess the trade-off between denoising and image detail.

## Outcome

The report shows a simulated pan from **30° to 210°** and compares the effect of repeated filtering on the reconstructed images. The separate audio denoising exercise still had residual distortion in the reported result.
