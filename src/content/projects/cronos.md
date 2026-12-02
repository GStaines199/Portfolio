---
title: Cronos voice assistant
summary: A Windows voice-command prototype for launching applications and finding files by name.
type: Personal project
status: Prototype
date: "2025"
categories: [Software]
skills: [Python, Speech recognition, Fuzzy matching, File indexing]
contribution: I built the voice-command flow, including wake-word matching, command dispatch, application launching and file lookup.
outcome: The code implements voice-triggered Windows actions and caches previously resolved paths.
image:
  path: images/cronos/cronos-thumbnail.webp
  alt: Cronos artwork with luminous blue strands and points of light on a dark background.
  caption: Cronos artwork supplied for the portfolio.
  width: 800
  height: 450
showSummary: false
showCaseImage: false
featured: true
order: 2
---

## Problem

I wanted to open applications and find files by voice without entering an exact name or full path. This was a personal project outside coursework. The prototype targeted Windows and used a microphone to receive commands.

## Design and implementation

The main loop hands speech recognition, command dispatch and Windows actions to separate modules. Fuzzy matching is used for the wake word and common command phrases. The application launcher first tries its saved paths, then a fuzzy app-name match, and can fall back to Windows path lookup. The file search checks a cached path still exists before opening it. This gives a repeated file request a shorter lookup path.

The inspected recognition module uses a Google speech-recognition service. The Windows actions, cache and file lookup run on the machine.

## Engineering trade-offs

Fuzzy matching can help when the recognised wording differs slightly. It can also select a similar name, so wake-word and application matching need separate tests. A cached path speeds up repeat lookup when it stays valid. Checking that the file still exists lets the search recover when a file is moved.

## Validation

The reviewed repository contains the command-line flow. Useful validation would cover cold and warm lookups, ambiguous app names, a moved file and loss of the recognition connection. No measured command success rate or installer behaviour is reported here.

## Tools and how I used them

- I used **Python and SpeechRecognition** to capture microphone input and send it to Google’s speech-recognition service. The command handler used the returned text to choose a Windows action.
- I used **FuzzyWuzzy** to match the wake word, command phrases and application names when the recognised text differed from the expected wording.
- I stored resolved app and file paths in a **JSON cache**. File lookup checks that the cached path still exists before opening it and searches again if the file has moved.
