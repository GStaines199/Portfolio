---
title: Weighted Sokoban puzzle solver
summary: An A* search project that plans pushes and moves to solve warehouse puzzles with different box weights.
type: University coursework
status: Completed
date: "2024"
categories: [AI, Software]
skills: [Python, A* search, Heuristics, State-space modelling]
contribution: I contributed to state modelling, move costs and the heuristic used by the solver.
outcome: The code represents weighted puzzles as state-space problems and searches for a sequence of moves.
image:
  path: images/weighted-sokoban-solver/project-illustration.webp
  alt: An overhead illustration of wooden crates, floor tiles and a push arrow.
  caption: Weighted crate-pushing puzzle. Concept illustration.
  width: 800
  height: 450
gallery:
  - path: images/weighted-sokoban-solver/verified-puzzle-replay.webp
    alt: Before-and-after grids showing a solver moving two crates onto their targets in nine moves and four pushes.
    caption: A replay of the project solver’s returned plan on a new two-crate test board.
    width: 1280
    height: 720
showSummary: false
showCaseImage: false
order: 14
---

## Problem

In weighted Sokoban, a worker pushes boxes onto designated target squares. Some moves make a puzzle unsolvable, and pushing a heavier box changes the cost of a route. The CAB320 work explored how to represent these constraints in a search problem.

## Approach

The solver represents the worker and boxes as a state. Legal actions produce successor states, and the path cost accounts for the weight of a pushed box. I also worked on identifying locations where boxes would get stuck against the warehouse walls.

## Tools and how we used them

- We used **Python** to represent the grid, move rules and puzzle states.
- We used **A* graph search** to prioritise candidate states using both the cost so far and a heuristic estimate.
- We modelled **box weights and dead-end cells** so that the search could consider the cost of pushing boxes and avoid certain unproductive moves.

## Outcome

A separate portfolio test ran the project solver on a small two-crate board with weights 2 and 5. The returned plan reached both targets in **9 moves** with **4 pushes**. An independent replay verified the weighted cost of **23**, counting one per move plus the crate’s weight for each push.
