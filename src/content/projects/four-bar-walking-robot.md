---
title: Four-bar linkage walking robot
summary: A mechanical prototype that turns a rotating motor input into a repeating leg motion using a four-bar linkage.
type: University coursework
status: Prototype
date: "2025"
categories: [Mechanical design, Robotics]
skills: [Four-bar linkages, Kinematic analysis, Fusion 360, 3D printing]
contribution: My project work covered linkage design, kinematic analysis and physical prototyping.
outcome: The assembled prototype walks in a recorded floor test.
image:
  path: images/four-bar-walking-robot/walking-linkage-motion-path.webp
  alt: Linkage study showing the connections between the leg pivots and the curved path of a foot.
  caption: Original linkage motion study showing the foot path.
  width: 960
  height: 540
gallery:
  - path: images/four-bar-walking-robot/linkage-layout.webp
    alt: Dimensioned drawing showing how the front and rear leg linkages connect to their pivots.
    caption: My linkage layout with link lengths and pivot positions.
    width: 1280
    height: 720
  - path: images/four-bar-walking-robot/walking-linkage-motion-path.webp
    alt: Linkage study with a curved loop traced by the foot during one crank rotation.
    caption: The motion study I used to examine the foot’s ground contact and return path.
    width: 960
    height: 540
video:
  path: media/four-bar-walking-robot/walking-floor-test.mp4
  poster: images/four-bar-walking-robot/walking-floor-test-poster.webp
  captions: media/four-bar-walking-robot/walking-floor-test.vtt
  description: A silent excerpt from the original floor test. The assembled, motor-driven linkage robot takes repeated steps beside a tape measure.
  transcript: |-
    From above, the assembled robot is visible beside a tape measure.
    The front and rear links cycle as the robot takes repeated steps.
    The robot advances across the floor as the camera follows it.
showSummary: false
showCaseImage: false
featured: false
practicalBuild: true
order: 5
---

## Problem

The EGB321 project was to design a walking mechanism driven by rotary actuation. The leg needed to return to its starting position on each cycle while leaving enough clearance for its links to move through their full range.

## Approach

A four-bar linkage couples the driving crank to the moving leg. I drew the linkage and traced the foot path to see how the leg would contact the ground and lift during the return stroke. I also built a physical prototype to check how the links fitted and moved when driven together.

The drawing records the lengths and pivot locations I worked from. The traced foot path let me check the motion before assembly. Running the complete motor-and-gearbox prototype on the floor then showed whether that motion produced repeated forward steps under its own weight.

## Tools and how I used them

- I used **four-bar kinematics** to relate crank rotation to the path of the foot.
- I used **Fusion 360** to develop the linkage geometry and check how the moving parts fit together.
- I used **3D-printed prototypes** to examine clearances and see how the assembled mechanism moved.

## Outcome

The floor-test video shows the assembled, motor-driven prototype taking repeated steps beside a tape measure. The footage confirms that the linkages generated forward movement on the floor.
