---
title: Street View house number classification
summary: A computer vision study that compared neural networks and data augmentation for recognising digits in street imagery.
type: University coursework
status: Completed
date: "2026"
categories: [AI]
skills: [Python, Convolutional neural networks, Data augmentation, Classification evaluation]
contribution: I developed and compared classification approaches on the Street View House Numbers dataset.
outcome: The study compared classifier performance and examined how data augmentation affected performance on held-out digits.
image:
  path: images/svhn-digit-classification/project-illustration.webp
  alt: An illustrated doorway with a focus frame around the house number 27.
  caption: Street View digit recognition. Concept illustration.
  width: 800
  height: 450
gallery:
  - path: images/svhn-digit-classification/digit-augmentation-examples.webp
    alt: A cropped digit 5 alongside translated, rotated, zoomed and noisy examples.
    caption: The augmentation examples I included in my CAB420 report.
    width: 1280
    height: 720
  - path: images/svhn-digit-classification/augmented-training-comparison.webp
    alt: Training and validation loss and accuracy curves with and without data augmentation.
    caption: The report’s training curves for the two CNN runs.
    width: 1280
    height: 720
showSummary: false
showCaseImage: false
order: 8
---

## Problem

Street View House Numbers contains digit crops from street imagery. I investigated how well a model could recognise those digits and whether adding variation to training examples helped the model generalise.

## Approach

I compared two CNN runs with the same architecture to isolate the effect of training augmentation. The saved examples show translation, rotation, zoom and added noise. I used validation curves to inspect training behaviour and compared held-out performance using accuracy and macro F1. Macro F1 gives each digit class equal weight.

## Tools and how I used them

- I used **Python and Keras** to prepare the dataset, train the models and evaluate them.
- **Convolutional neural networks** learned image features for distinguishing the ten digit classes.
- I used **data augmentation** to introduce variation into the training examples and then compared performance on held-out data.
- I reported **accuracy and macro F1** to examine overall correctness and performance across the individual digit classes.

## Outcome

On the coursework test split, the augmented CNN achieved **84.86% accuracy** and **83.28% macro F1**. The CNN trained without augmentation recorded **74.37% accuracy** and **70.40% macro F1** in the same notebook.
