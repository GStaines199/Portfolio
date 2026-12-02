---
title: Person re-identification with metric learning
summary: A computer vision study comparing learned and statistical image representations on a person re-identification benchmark subset.
type: University coursework
status: Completed
date: "2026"
categories: [AI]
skills: [Deep metric learning, Triplet CNNs, Similarity search, Evaluation]
contribution: I evaluated triplet-CNN embeddings and a PCA-plus-LDA baseline using Euclidean distance and ranked retrieval metrics.
outcome: The study measured how often a matching image appeared among the first one, five or ten results.
image:
  path: images/person-reidentification/ranked-retrieval-comparison.webp
  alt: Ranked retrieval chart where the triplet CNN curve rises faster than the PCA plus LDA curve.
  caption: Aggregate benchmark results showing the fraction of queries with a correct match by retrieval rank.
  width: 1280
  height: 720
showSummary: false
order: 13
---

## Problem

A retrieval system needs to rank dataset images by similarity to a query. I investigated how learned image representations and the choice of distance measure affect where a correct match appears in that ranking.

## Approach

I compared a triplet convolutional network with a baseline that combined principal component analysis and linear discriminant analysis. Each training triplet presented a query, a matching example and a non-matching example. The objective brought matching embeddings closer while separating non-matches.

## Tools and how I used them

- I used a **triplet CNN** to map images into a space where their representations could be compared.
- I used **PCA and LDA** as a statistical baseline and **Euclidean distance** to rank retrieved images for both methods.
- I used **rank-1, rank-5 and rank-10 CMC metrics** to measure how often a correct match appeared within each cutoff.

## Outcome

On the coursework subset of Market-1501, the triplet CNN reached **45.85% at rank 1**. The PCA-plus-LDA baseline reached **15.95%** using the same Euclidean evaluation. Rank 1 measures the fraction of queries whose first result is a correct match.
