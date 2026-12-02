---
title: Tool library inventory and member collections
summary: C# data structures for managing a tool library’s inventory and member records.
type: University coursework
status: Completed
date: "2025"
categories: [Software]
skills: [C#, Binary search, Binary search trees, Algorithm analysis]
contribution: I implemented the tool and member collections and analysed how key operations scaled with collection size.
outcome: The submissions included both collection implementations and separate analyses of tool search and sorted member export.
image:
  path: images/tool-library-system/project-illustration.webp
  alt: An illustrated tool bin holding a spanner and screwdriver with a tag.
  caption: Tool inventory and lending. Concept illustration.
  width: 800
  height: 450
showSummary: false
showCaseImage: false
order: 19
---

## Problem

A tool library needs to look up items by name and maintain an alphabetical register of members. In CAB301, I implemented the two collections and analysed how the choice of data structure affected the operations each collection needed.

## Approach

I stored tools in an array ordered by name. Adding or removing a tool rebuilt the array, while searching took advantage of the existing order. I stored members in a binary search tree keyed by full name, with operations for inserting, finding and deleting records. An in-order traversal exported the member register alphabetically.

## Tools and how I used them

- I used **C# interfaces** to implement the operations expected by the supplied tool and member contracts.
- I used a **sorted array and binary search** to look up tools. The search halves the remaining range at each step, giving logarithmic worst-case lookup time.
- I used a **binary search tree** for member records. Its in-order traversal visits each member once and produces a sorted array in linear time.
- I used **algorithm analysis** to study the cost of searching the tool array, and timing experiments to measure how sorted member export scaled.

## Outcome

The submissions included both collection implementations. The analysis separated lookup costs from the work of inserting, deleting or exporting records. The tool array made lookup efficient, while updates still required copying entries.
