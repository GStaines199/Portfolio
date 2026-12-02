---
title: IoT design for livestock water monitoring
summary: A design proposal for monitoring remote livestock water points, responding to low water and tracking animal visits.
type: University coursework
status: Completed
date: "2026"
categories: [Embedded systems]
skills: [IoT architecture, LoRaWAN, RFID, Sequence diagrams]
contribution: I documented the device selection, network requirements and message flows for monitoring water levels and livestock visits.
outcome: The coursework delivered a device profile, connectivity design and sequence diagrams for a proposed system.
image:
  path: images/livestock-water-monitoring-iot/livestock-activity-sequence.webp
  alt: Sequence diagram tracing a camera event and RFID record through an IoT gateway and cloud service to a mobile alert.
  caption: Proposed message flow for reviewing animal activity at a water point.
  width: 1600
  height: 900
showSummary: false
order: 26
---

## Problem

Remote water points need monitoring when workers are off-site. This IAB230 design considered how to flag a low trough level and record animal visits while accounting for limited power and connectivity.

## Design

I specified separate paths for water-level telemetry and animal activity. In the proposal, a local gateway checks water readings against a threshold and requests pump activation when needed. The system forwards readings and pump status for remote review. The gateway also filters repeated RFID scans, and the cloud workflow matches visit records with camera events for review in a mobile app.

## Tools and how I used them

- I selected **LoRaWAN** for the low-volume water-level readings and pump-control messages between field devices and the gateway.
- I used an **edge gateway** in the design to handle low-water rules locally and filter repeated RFID scans before forwarding events.
- I used **UML sequence diagrams** to trace water-level responses, camera and RFID events, and mobile alert acknowledgement.

## Outcome

The project produced a proposed architecture, device profile and message flows. The diagrams specify how the components would exchange events and who would respond to an alert.
