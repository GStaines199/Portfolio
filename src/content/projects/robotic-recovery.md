---
title: Robotic failure detection and recovery
summary: A MuJoCo simulation that tests how a robot arm detects lost grip and retries a bottle-handling task.
type: Research capstone
status: Ongoing
date: "2026"
categories: [Robotics, AI, Research]
skills: [Python, MuJoCo, Inverse kinematics, Experimental design]
contribution: I developed a single-arm simulation, implemented controlled failure conditions and scripted retries, and recorded trial outcomes.
outcome: Under simulated insufficient grip, 98 of 100 bottle tasks completed with recovery and 0 of 100 completed without it.
image:
  path: images/robotic-recovery/fastener-simulation.webp
  alt: Simulated xArm7 gripper above an upright bolt beside a fixed nut on a dark plate.
  caption: MuJoCo frame from the separate single-arm fastener alignment prototype.
  width: 1280
  height: 720
gallery:
  - path: images/robotic-recovery/bottle-trial-completions.webp
    alt: Bar chart of 99 nominal completions, zero with insufficient grip without recovery, and 98 with scripted recovery, each out of 100.
    caption: Completion counts plotted from the three matched simulation conditions in Table 2 of my progress report.
    width: 1280
    height: 720
  - path: images/robotic-recovery/lid-alignment-presentation.webp
    alt: Simulated robot arm positioning a lid above an upright blue container.
    caption: Lid alignment scene from my progress presentation. I tested the same positioning task under fixed and varied starting conditions.
    width: 1280
    height: 720
showSummary: false
featured: true
order: 3
---

## Research question

Can a robot detect a failure during manipulation and recover at the point of failure? The broader project concerns bimanual nut-and-bolt assembly. The initial experiment used a single simulated arm and a bottle-handling task to isolate one failure mode.

## What I built and how I tested it

I built staged manipulation logic in MuJoCo for a simulated UFACTORY xArm7. In the bottle task, the scripted recovery detects contact loss, increases the grip command and repeats the interrupted movement. I reused the same 100 sets of trial inputs across conditions so that differences in starting pose, material properties and pose-estimation error were controlled.

## What the experiment found

The October 2026 progress report records **99 of 100** completions with nominal grip. Under injected insufficient grip, **98 of 100** completed with scripted recovery and **0 of 100** completed with recovery disabled. I logged failures by stage. The two unsuccessful recovery runs regained contact and then failed at placement, identifying a separate issue to diagnose.

## Lid positioning tests

The lid-positioning prototype completed **10 of 10** simulated trials with fixed starting conditions and **8 of 20** with varied starts. Changing the starting conditions exposed alignment failures that the fixed-start runs did not reveal.

## Fastener alignment prototype

I built a separate single-arm scene with an upright bolt and a fixed nut to isolate acting-arm alignment before adding bimanual coordination. In the four fixed-scene verification runs shown in my progress presentation, grasp, lift and pre-alignment passed, but **engagement failed in all four** with recovery disabled. The engagement check used a simplified simulation model. I recorded the failed stage and the lateral error to guide the next diagnosis.

## What I would test next

I would replay the two placement failures, inspect the object pose and contact history before release, and compare them with successful trials. On the same trial inputs, I would also compare the scripted retry with a full reset and restart, measuring completion rate and time to finish. The current results cover the single-arm simulation. Physical robot validation and bimanual manipulation are future work.

## Tools and how I used them

- I used **MuJoCo** and a model of the **UFACTORY xArm7** to simulate grasping, lifting and placement. Simulated contact readings let the controller detect when the gripper lost contact with the bottle.
- I used **inverse kinematics** to turn target gripper poses into arm joint targets. This let the controller repeat the interrupted movement after increasing grip.
- I used **Python evaluation scripts** and fixed random seeds to run matched trials across conditions. I logged completion, recovery attempts and failure stages to **CSV** so I could compare the same trial with and without recovery.
