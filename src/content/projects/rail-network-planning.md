---
title: Rail network planning with graphs
summary: A Python implementation that uses graph algorithms to analyse transfers, crew assignments, scheduling conflicts and rail capacity.
type: University coursework
status: Completed
date: "2025"
categories: [Software]
skills: [Python, Graph search, Bipartite matching, Maximum flow]
contribution: I wrote the planning functions that translated rail constraints into graph problems.
outcome: The coursework implementation covers line transfers, candidate crew allocations, train scheduling and capacity estimates.
image:
  path: images/rail-network-planning/project-illustration.webp
  alt: An illustrated train on a branching track with station markers.
  caption: Rail network planning. Concept illustration.
  width: 800
  height: 450
showSummary: false
showCaseImage: false
order: 22
---

## Problem

This CAB203 project modelled a simplified rail network. The four tasks asked how many transfers passengers might need, whether eligible crews could cover the timetable, how many schedules overlapping services required, and how much traffic a network could carry.

## Approach

I connected lines that shared stations and used graph distances to count transfers. For staffing, I modelled eligibility using roles, shift availability and qualifications. For traffic capacity, I converted track block times into per-hour capacities.

## Tools and how I used them

- I used **Python and CSV** to load rail lines and turn shared stations into graph edges.
- I used **bipartite matching** to propose crew assignments and checked that each slot had both a driver and a guard.
- I used **graph colouring** to group services whose time slots could share a schedule without overlapping.
- I used **maximum flow** to estimate capacity to a destination across multiple paths.

## Outcome

The implementation maps four planning questions to graph operations. Its crew function screens out incomplete assignments and assignments that reuse a crew member.
