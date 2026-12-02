---
title: Library lending system in Java
summary: A Java command-line prototype that applies lending, return and overdue fine rules to different library items and borrower types.
type: University coursework
status: Prototype
date: "2025"
categories: [Software]
skills: [Java, Object-oriented design, Command-line interfaces, Exception handling]
contribution: I modelled library items, borrower roles and the loan lifecycle in Java.
outcome: The prototype includes checkout, return and overdue fine calculations with rules for different kinds of borrowers and items.
image:
  path: images/java-library-lending/project-illustration.webp
  alt: An illustration of books and a checkout card with a clock symbol.
  caption: Library lending and due dates. Concept illustration.
  width: 800
  height: 450
showSummary: false
showCaseImage: false
order: 25
---

## Problem

The CAB302 library system needed to handle different kinds of borrowers and items. Borrowing privileges, loan periods and fine rules depended on the borrower role, and reference-only items needed to stay in the library.

## Design

I modelled students, academics and external borrowers as types of library user. Items included books, DVDs and magazines. The loan model tracked checkout and return dates separately from the item and borrower records, so the same lifecycle could apply across borrower roles.

## Tools and how I used them

- I used **Java classes and inheritance** to share common borrowing behaviour and vary role-specific limits and fine rates.
- I used **domain exceptions** to report unavailable items, exceeded loan limits and suspended accounts.
- I used a **command-line menu** to exercise library operations and a date abstraction to model checkout dates and overdue days.

## Outcome

The prototype implements the lending lifecycle in code, including availability checks, returns and overdue fine calculations.
