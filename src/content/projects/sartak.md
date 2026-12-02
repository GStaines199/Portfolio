---
title: SARtak search and rescue coordination
summary: A team-built Android plugin for ATAK that lets search teams plan grid-based searches and record their progress on a shared map.
type: Industry capstone
status: Completed
date: "2026"
categories: [Software]
skills: [Android, Java, Geospatial overlays, Device testing]
contribution: I contributed to grid overlays and search-area synchronisation, and built a two-emulator demo harness to exercise the team workflow.
outcome: The team delivered a plugin that displays the planned grid and search line and lets users mark a cell as partial or complete.
sourceCode:
  url: https://github.com/GStaines199/T179-Capstone-Project
image:
  path: images/sartak/sartak-logo.webp
  alt: SARtak logo with a map pin above mountain peaks.
  caption: Original SARtak launcher artwork from the capstone project.
  width: 800
  height: 450
video:
  path: media/sartak/sartak-search-line.mp4
  poster: images/sartak/demo-poster.webp
  captions: media/sartak/sartak-search-line.vtt
  description: A 23-second silent excerpt from the capstone demonstration. The team leader starts a search line and marks a grid cell as partially searched. Location readouts are obscured.
  transcript: |-
    The team leader opens the Grid tab with a planned route on the map.
    A search line starts. The map zooms in on nearby team markers and shows their alignment with the line.
    The team leader selects a cell and marks it as partial. The cell changes colour and the Partial count increases.
showSummary: false
showCaseImage: false
featured: true
order: 4
---

## Problem

A search team needs to see which area it is responsible for, where nearby team members are and which cells still need attention. The capstone team built SARtak as a plugin inside ATAK so that those updates could be viewed on the same map as the search area.

## My contribution

I contributed to search-grid interaction and overlay rendering, addressed search-area synchronisation and contact classification issues, and built a repeatable two-emulator demo harness. The broader Android plugin, team workflows and validation were shared team work.

## Design

The Grid tab overlays 100-metre cells on a planned area. A team leader can select cells, display a planned route and start a search line. Partial and complete states let the team distinguish cells that need a return visit from cells that have been marked searched.

## Validation

The team’s handover records testing on Android emulators and a physical tablet, and documents an unresolved HQ access limitation. The clip shows the team-leader workflow in the developer build during the capstone demonstration.

## Tools and how we used them

- We wrote the plugin in **Java** and used the **ATAK Android SDK** to add search controls to ATAK’s side panel and draw grids, routes and team positions on its map.
- We used **Ditto** to synchronise team membership and search-area assignments between devices so team members could work from the same plan.
- We built the plugin with **Gradle** and ran automated tests for logic such as route generation and changes to cell status.
- We used **two Android emulators** to exercise the team-leader and team-member workflows across separate devices. We also tested on a **Samsung tablet** to see how the plugin behaved on physical hardware.
