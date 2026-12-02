---
title: Warehouse robot navigation
summary: A mecanum-drive robot prototype that uses camera detections and heading feedback to navigate to a warehouse picking station.
type: University team project
status: Prototype
date: "2025"
categories: [Robotics, Embedded systems]
skills: [Python, Mecanum drive, IMU feedback, State machines]
contribution: I contributed to the navigation and control subsystem, including sensor-driven transitions and integration with the drive and vision interfaces.
outcome: In a recorded physical test, the robot navigated between model shelves and entered the marked zone.
image:
  path: images/warehouse-robot/warehouse-robot.webp
  alt: Physical warehouse robot with mecanum wheels, a raised chassis and a front gripper.
  caption: The team’s physical warehouse robot prototype.
  width: 960
  height: 540
gallery:
  - path: images/warehouse-robot/navigation-simulator.webp
    alt: Simulated warehouse course with blue shelving aisles, a yellow zone and a small robot.
    caption: The CoppeliaSim warehouse course from the team’s navigation submission. The same navigation task was then demonstrated on the physical course.
    width: 1280
    height: 720
  - path: images/warehouse-robot/navigation-state-plan.webp
    alt: Flowchart of the planned warehouse navigation states from order loading to return.
    caption: Original navigation design flow. It includes later order-handling stages beyond the run in the clip.
    width: 880
    height: 1080
video:
  path: media/warehouse-robot/warehouse-course-run.mp4
  placement: intro
  poster: images/warehouse-robot/warehouse-course-run-poster.webp
  captions: media/warehouse-robot/warehouse-course-run.vtt
  description: A silent excerpt from the physical navigation demo. The robot drives between the model shelves and enters the yellow zone.
  transcript: |-
    The physical robot moves through a lane between blue model shelves.
    The camera follows it across the grey floor toward the yellow area.
    The robot crosses the edge of the yellow area and continues into it.
showSummary: false
showCaseImage: false
featured: true
practicalBuild: true
order: 1
---

## Problem and constraints

The team needed a warehouse robot that could read an order, approach a picking station and move between order-handling stages. A mecanum-drive platform gave the robot the ability to translate laterally. Station detections arrived through a separate vision subsystem, so the navigation code needed to handle uncertain observations and coordinate movement with the rest of the robot.

## My contribution to navigation

I worked on navigation and control in the team’s Python code. The camera pipeline supplied the station’s range and bearing. The IMU supplied yaw. I used a state machine so the robot could acquire the station, align its heading, approach and stop in separate stages. The controller checked detections across successive frames before leaving the acquisition stage. It then corrected bearing before driving closer and used a range threshold to end the approach.

The wheel-drive routines and vision subsystem were integrated into the team controller. My contribution was in navigation and control within that shared system.

## Separate obstacle-handling prototype

I wrote a standalone controller to explore how the robot could respond to different obstacles. It used camera detections to distinguish an upright obstruction from a speed bump and selected a sideways manoeuvre or lower speed. The recorded course run tested station approach.

## What the course test showed

In the recorded run, the physical robot moved between the shelves and crossed into the yellow zone. The simulator image shows the course layout, and the flowchart shows where approach fits into the full order-handling sequence. In the inspected code snapshot, pickup and release were still unfinished.

## What I would measure next

I would repeat the approach from several starting headings and log the final heading error, stopping distance from the station and whether each run entered the zone. That would give me enough evidence to tune the controller and assess repeatability. Ramp drift and full order completion would need separate tests.

## Tools and how we used them

- We used **Python** to organise navigation as a state machine. It coordinated station detection, alignment, approach and later order-handling movements.
- We used **Picamera2 and OpenCV** to capture and process camera frames. The vision code passed the station’s estimated distance and bearing to the navigation controller.
- We read the **MPU-6050 IMU** over I²C using **smbus2** and integrated its gyroscope readings to estimate changes in the robot’s heading.
- We used a **mecanum drive** to turn, move forward or backward, and strafe. The navigation states called separate motor routines for these movements.
