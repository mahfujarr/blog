---
title: "Using AI to Understand a Bluetooth Earbud Protocol"
description: "How I used AI-assisted reverse engineering to understand my TWS earbuds and build an app to control them."
pubDate: 2026-12-26
category: "Android"
tags: ["android", "bluetooth", "reverse-engineering", "ai"]
---

My SoundPEATS earbuds already supported useful features, but the official controls did not give me the automation I wanted. I wanted to control ANC modes, game mode, touch controls, EQ, and battery information from my own tools.

The challenge was that the earbuds did not expose these controls through a simple public API. I had to understand the protocol used between a controller and the earbuds, then turn that understanding into an Android app.

## Where AI helped

I used AI as a research and reasoning assistant during the reverse-engineering process. It helped me interpret packet structures, compare command patterns, suggest hypotheses about fields, and turn protocol observations into testable ideas.

AI was useful for speeding up the investigation, but its suggestions were not automatically correct. A plausible explanation is not the same thing as a verified protocol detail. I still had to test commands against the device, compare responses, and check whether the earbuds actually changed state.

## Building the controller

The app communicates with the earbuds over Bluetooth Classic using SPP/RFCOMM rather than BLE GATT. It supports features such as:

- ANC modes: normal, strong, and transparency
- Game mode
- Touch controls
- Battery levels for the left and right earbuds
- Preset and custom EQ controls
- Factory reset with confirmation
- MacroDroid intents for automation

The app sends GAIA v4 packets. Those packets contain command identifiers and payload data that represent the requested action. EQ commands are more involved because gains, frequencies, Q values, and band information need to be encoded into the expected format.

## What AI could not replace

AI could suggest interpretations, but it could not guarantee that a command was safe or correct for my exact device and firmware. The real feedback came from the earbuds: a mode changed, a battery value appeared, or nothing happened at all.

That verification loop was essential. I treated every AI explanation as a hypothesis and tested it against observable behavior. When the result disagreed with the explanation, the device won.

## The main lesson

AI made the investigation faster, but the project still required experimentation, careful testing, and implementation work. The useful result was not simply an AI-generated packet description. It was a working controller that I could use and automate.

This project changed how I think about AI-assisted development. AI can help reduce the distance between an unfamiliar protocol and a useful first hypothesis, but engineering judgment is still needed to decide what is true.

The project is available on [GitHub](https://github.com/mahfujarr/TWS-Macro-Control).
