---
title: Line-following robot with infrared tracking
summary: A mobile robot prototype that follows a marked course and aims a two-axis infrared tracker at a target in the slow zone.
type: University team project
status: Prototype
date: "2025"
categories: [Embedded systems, Control systems, Robotics]
skills: [Embedded C++, PID control, PCB design, UART]
contribution: I led the infrared tracker software, designed and soldered its PCBs, and helped debug the drive code and UART connection.
outcome: The infrared subsystem tracked a target from 400 mm in standalone tests. An unresolved UART fault affected automatic activation during the integrated demonstration.
image:
  path: images/line-following-robot/line-following-chassis.webp
  alt: CAD model of the EGB220 robot with the line-sensor assembly at the front and infrared tracker above the chassis.
  caption: The team’s CAD model showing the line-following base and its infrared payload.
  width: 960
  height: 540
caseHighlight:
  title: Making the tracker more compact
  description: I started with a wider proof-of-concept board. The smaller revision reduced the spacing between sensing positions from 65 mm to 28 mm to fit the compact tracking head. I tested the sensor response and servo movements on the bench before checking how the tracker behaved with the drive controller.
  image:
    path: images/line-following-robot/ir-board-iterations.webp
    alt: Two fabricated circular infrared tracker boards with different diameters.
    caption: The smaller PCB revision sits beside the original proof-of-concept board.
    width: 1280
    height: 720
gallery:
  - path: images/line-following-robot/line-following-chassis.webp
    alt: CAD model of the EGB220 robot with the line-sensor assembly at the front and infrared tracker above the chassis.
    caption: The line-following base and infrared tracker in the team’s CAD model.
    width: 960
    height: 540
  - path: images/line-following-robot/ir-tracker-assembly.png
    alt: CAD model showing the circular circuit board mounted at the front of the two-axis tracker.
    caption: CAD model of the infrared tracker assembly.
    width: 532
    height: 441
  - path: images/line-following-robot/ir-emitter-board.png
    alt: Green circular PCB with a central opening and four component positions around the ring.
    caption: Circular PCB for the infrared light emitter.
    width: 681
    height: 669
  - path: images/line-following-robot/teensy-carrier-board.png
    alt: Green PCB with a central Teensy mounting area and labelled connector headers.
    caption: CAD model of the carrier board that holds the Teensy controller.
    width: 776
    height: 711
  - path: images/line-following-robot/teensy-controller-board.webp
    alt: Manufactured green controller PCB with headers and a status LED for the tracker’s Teensy board.
    caption: The manufactured Teensy carrier board I designed for the infrared tracker.
    width: 960
    height: 540
showSummary: false
showCaseImage: false
featured: true
practicalBuild: true
order: 10
---

## Project brief

Our EGB220 team built one robot with two subsystems. The drive base had to follow a marked course and detect the slow zone. Once there, the onboard infrared tracker had to find and follow a light source.

## What I built

I led the tracker software and designed and soldered custom PCBs, including the Teensy carrier. I also helped debug the line-following code and the UART connection between the two boards.

## Line-following subsystem

The drive base sampled its line sensors and used their readings to estimate how far the robot had drifted from the line. The controller adjusted motor output to correct that error. It also detected the course markers that indicated when to activate or stop the infrared tracker.

## Infrared tracking subsystem

Four infrared phototransistors measured light around the tracking head. Comparing readings from opposite sensors gave the tracker a direction to move. Two servos corrected the horizontal and vertical aim. The tracker waited for a message from the drive base before searching.

## Bench test and integration fault

In standalone tests, the tracker followed a target from **400 mm**, showed its status on the LEDs and reported tracking to the Spark board. An unresolved UART fault affected automatic activation during the final integrated demonstration. The standalone test confirmed that the tracker could sense and follow the target. The integrated test exposed a failure in the automatic activation path.

## What I would test next

I would log the drive board’s start command and the tracker’s received messages during repeated slow-zone entries. Comparing those logs with the tracker’s state transitions would help narrow down where activation fails.

## Tools and how we used them

- We used a **Spark board with an ATmega32U4** to sample the line sensors with ADC interrupts and run the PID motor controller.
- I used **Arduino C++ on a Teensy 2.0** to implement the tracker’s idle, search and tracking states and control both servos.
- I designed **custom PCBs** for the infrared phototransistors and for connecting the Teensy to the sensors, servos and status LEDs.
- We used **UART** to pass start and stop commands to the tracker and send tracking status back to the drive base.
