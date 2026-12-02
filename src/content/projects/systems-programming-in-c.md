---
title: Interprocess communication in C
summary: Systems programming work using shared memory and TCP to coordinate processes and a simulated lift controller.
type: University coursework
status: Prototype
date: "2024"
categories: [Software]
skills: [C, Shared memory, POSIX synchronisation, TCP sockets]
contribution: I worked on shared-memory controller and worker code and a TCP client for the lift simulation.
outcome: The coursework produced examples of exchanging requests between processes and modelling the state of a simulated lift.
sourceCode:
  url: https://github.com/GStaines199/cab403_pracs_code/tree/main/assignment01
  label: Shared-memory example on GitHub
image:
  path: images/systems-programming-in-c/project-illustration.webp
  alt: An illustrated lift shaft and cab linked to a separate control box.
  caption: Lift control and interprocess communication. Concept illustration.
  width: 800
  height: 450
showSummary: false
showCaseImage: false
order: 15
---

## Problem

The CAB403 work explored how independent programs exchange information and update shared state. One exercise paired a controller with a worker. Another modelled lift state and its interaction with a controller.

## Approach

The controller and worker used a shared object for requests and results, with semaphores to signal when work was available and complete. In the lift prototype, the car process maintained floor and door state and exchanged messages with the controller over TCP.

## Tools and how I used them

- I used **C and POSIX shared memory** to give the controller and worker access to the same request and result data.
- I used **semaphores** to coordinate the two processes. The lift prototype also used **mutexes and condition variables** around state changes.
- I used **TCP sockets** in the car process to connect to the controller, register and exchange floor requests.

## Outcome

The lift prototype includes separate call-pad, controller and car processes. The controller queues floor requests, and the car reports movement and arrival while maintaining shared floor and door state. The coursework repository also includes component test sources for the call pad, controller and car.
