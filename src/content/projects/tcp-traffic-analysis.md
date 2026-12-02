---
title: TCP traffic analysis and network defence
summary: A coursework investigation that used a packet capture to diagnose a disruption to TCP connection setup and assess defensive options.
type: University team project
status: Completed
date: "2024"
categories: [Software]
skills: [TCP, Packet capture analysis, Network defence, Technical reporting]
contribution: I contributed to the analysis and presentation of the packet-capture findings.
outcome: The team documented connection anomalies, identified a likely cause and compared defensive mitigations.
image:
  path: images/tcp-traffic-analysis/project-illustration.webp
  alt: An illustrated network switch beside a shield and a traffic trace.
  caption: Network traffic analysis and defence. Concept illustration.
  width: 800
  height: 450
showSummary: false
showCaseImage: false
order: 17
---

## Problem

The CAB222 assessment asked us to investigate a supplied capture showing a network service disruption. We compared the traffic with how a normal TCP connection is established to understand where the exchange was breaking down.

## Approach

We examined connection attempts and whether the expected responses appeared. We documented the evidence for a connection flood and evaluated how different defences would affect legitimate users trying to connect.

## Tools and how we used them

- We used the **packet capture** to inspect connection setup and test our interpretation against the recorded traffic.
- We used the **TCP handshake and header fields** as a baseline for identifying unusual behaviour.
- We compared **SYN cookies and firewall-based connection screening** as defensive options and presented the trade-offs.

## Outcome

The assessment produced an evidence-based incident analysis and a presentation covering the likely cause and defensive options.
