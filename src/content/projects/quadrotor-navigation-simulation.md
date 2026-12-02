---
title: Quadrotor navigation in simulation
summary: A MATLAB and Simulink project that plans a route through five waypoints and tests how a simulated quadrotor follows it.
type: University coursework
status: Completed
date: "2026"
categories: [Robotics, Control systems]
skills: [MATLAB, Simulink, A* search, State estimation]
contribution: I worked on the aerial mission planner, route tracking, local obstacle avoidance and simulation evaluation.
outcome: The recorded 18 October simulation reached all five waypoints. Earlier logs include incomplete runs.
image:
  path: images/quadrotor-navigation-simulation/simulated-flight-plan.webp
  alt: Planned route connecting five waypoints through a simulated indoor map.
  caption: The logged 18 October mission plan for the quadrotor simulation.
  width: 1280
  height: 720
showSummary: false
order: 20
---

## Problem

The EGH446 project asked a simulated quadrotor to visit five waypoint locations in a supplied indoor map. The mission planner knew the map walls before take-off. The vehicle had to respond to other obstacles using its simulated sensor readings during the flight.

## Design

I worked on the aerial navigation pipeline. It calculated a path between each pair of goals, used those path costs to choose the visiting order, and passed the resulting reference route to the flight controller. Local steering handled detected obstacles and brought the vehicle back to the reference route.

## Tools and how I used them

- I used **MATLAB and A\* search** to find paths between waypoints in the occupancy map.
- I used **Held–Karp dynamic programming** to choose a waypoint order based on the computed path lengths.
- I used **Simulink** to integrate the guidance, state estimation and vehicle dynamics, then log waypoint capture and cross-track error.
- I used simulated **range and bearing measurements** to assess how the vehicle steered around obstacles and returned to the planned route.

## Outcome

The saved 18 October run recorded **five of five waypoint captures**. Earlier runs include incomplete missions, so the observed result applies to that recorded simulation and configuration.
