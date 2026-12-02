---
title: Sensor fusion for GPS-denied UAV navigation
summary: A literature review and evaluation proposal comparing how inertial, vision and range sensors can support drone localisation when GPS is unavailable.
type: Literature review
status: Completed
date: "2026"
categories: [Robotics, Research]
skills: [Sensor fusion, UAV localisation, Visual-inertial odometry, Literature review]
contribution: I compared published sensing methods, proposed a consistent evaluation and explored localisation trends in synthetic data.
outcome: The project identified gaps in published comparisons and proposed a repeatable evaluation using common routes and metrics.
image:
  path: images/gps-denied-uav-navigation/synthetic-localisation-analysis.webp
  alt: Four scatter plots relating synthetic localisation error to IMU drift, lighting quality, range noise and fusion level.
  caption: Exploratory plots from 210 synthetic cases used in the research proposal.
  width: 1280
  height: 720
showSummary: false
order: 6
---

## Research question

How can combining inertial, vision and range measurements improve drone localisation when GPS is unavailable or unreliable? I investigated this question through a literature review and a short research presentation.

## What I compared

I looked at visual-inertial odometry, LiDAR-inertial navigation and ultra-wideband positioning. The applications included bridge inspection, estimating visual scale from landmarks and combining visual-inertial and ultra-wideband measurements for docking.

## Methods I reviewed

- **Inertial measurement units and camera odometry** provided complementary motion measurements. I looked at how visual features can help constrain drift in an inertial estimate.
- **LiDAR and ultra-wideband ranging** supplied distance measurements. The review considered what their availability meant in different operating environments.
- **Extended Kalman and error-state filters** were examples of how studies combined these measurements into a localisation estimate.

## Proposed evaluation

Different studies reported different metrics and tested in different environments, which made their accuracy figures difficult to compare directly. I proposed comparing the sensor configurations on the same routes, with a shared reference trajectory and common measures of position error, drift, path deviation and completion.

## Preliminary analysis

I used 210 synthetic cases to illustrate how those comparisons could be analysed. The dataset showed an association between higher fusion levels and lower localisation error, with a correlation of **−0.487**. Higher simulated IMU drift was associated with higher error. The plots illustrate the proposed analysis using synthetic inputs. Flight validation remains future work.
