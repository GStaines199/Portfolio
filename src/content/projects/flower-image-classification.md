---
title: Flower image classification with transfer learning
summary: A team image classification project that reused a pretrained MobileNetV2 model to distinguish five flower classes.
type: University team project
status: Completed
date: "2024"
categories: [AI]
skills: [Python, Keras, MobileNetV2, Transfer learning, Cross-validation]
contribution: I contributed code to the team’s experiments comparing flower image classifiers.
outcome: The team implemented feature extraction and validation workflows for a small flower image dataset.
image:
  path: images/flower-image-classification/project-illustration.webp
  alt: An illustration of three different flowers inside a camera focus frame.
  caption: Flower image classification. Concept illustration.
  width: 800
  height: 450
showSummary: false
showCaseImage: false
order: 16
---

## Problem

The team worked with a small dataset containing five classes of flowers. We explored whether features from a pretrained network could provide a useful starting point for classification.

## Approach

The code loaded and normalised the images, then reused MobileNetV2 as a feature extractor. The experiments included classifier training and a cross-validation routine that collected precision, recall and F1 across folds.

## Tools and how we used them

- We used **Python and Keras** to load image folders and prepare batches for the model.
- We used **MobileNetV2** with its base layers frozen to reuse pretrained visual features.
- We used **cross-validation** to see how classification metrics varied across different partitions of the data.

## Outcome

The project gave us a practical way to compare models for a small image dataset and examine variation in their evaluation results.
