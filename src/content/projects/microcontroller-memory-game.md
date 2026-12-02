---
title: Microcontroller memory game
summary: C firmware for a QUTy board that plays light and tone sequences, checks player input and lengthens the sequence after a correct round.
type: University coursework
status: Prototype
date: "2024"
categories: [Embedded systems]
skills: [Embedded C, AVR, Timers, UART]
contribution: I implemented the game loop, sequence generation and hardware inputs and outputs.
outcome: The firmware implements sequence playback, round progression and scoring, with push-button and serial inputs.
image:
  path: images/microcontroller-memory-game/project-illustration.webp
  alt: An illustrated circuit board with a display, buzzer and four push buttons.
  caption: Microcontroller sequence game. Concept illustration.
  width: 800
  height: 450
showSummary: false
showCaseImage: false
order: 21
---

## Problem

The board had to show and play a repeating sequence, then read back the player’s response. Playback timing, input detection and feedback all had to work on a small microcontroller.

## Design

I used a state machine for playback, listening, correct rounds and incorrect responses. A linear-feedback shift register generated the sequence and let the firmware replay it from the same state. The potentiometer adjusted how quickly the sequence played back.

## Tools and how I used them

- I used **C and PlatformIO** to organise and build the QUTy board firmware.
- I used **hardware timers and interrupts** for playback timing and periodic display updates.
- I used a **seven-segment display and buzzer** to give each step a visible pattern and audible tone.
- I used **push buttons and UART** to accept player input, with the ADC reading the potentiometer for playback speed.

## Outcome

The firmware implements playback, response checking and scoring. It also handles serial commands for playing and configuring the game.
