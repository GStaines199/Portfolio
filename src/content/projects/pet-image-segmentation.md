---
title: Pet breed classification and image segmentation
summary: A comparison of two models that predict a cat or dog’s breed and identify its outline from the same image.
type: University coursework
status: Completed
date: "2026"
categories: [AI]
skills: [Keras, MobileNetV3Small, Transfer learning, Image segmentation]
contribution: I trained and compared two models with a shared encoder and separate classification and segmentation outputs.
outcome: The fine-tuned MobileNetV3Small achieved 66.5% breed accuracy and 0.781 foreground IoU in the saved evaluation.
image:
  path: images/pet-image-segmentation/pet-segmentation-comparison.webp
  alt: Side-by-side confusion matrices comparing foreground and background pixel predictions for two models.
  caption: Aggregate pixel-level evaluation for the model trained from scratch and the fine-tuned MobileNetV3Small.
  width: 1280
  height: 720
showSummary: false
order: 23
---

## Problem

The CAB420 task used the Oxford-IIIT Pet dataset to predict one of 37 breeds and identify the foreground pet pixels. I compared a small convolutional network trained from scratch with a model that reused pretrained image features.

## Design

Both models passed the same encoder features to two separate outputs. The classification head pooled the features and returned breed probabilities. The segmentation head upsampled the features to return a pixel mask. For the pretrained model, I trained the new heads first, then fine-tuned the final MobileNet layers at a lower learning rate.

## Tools and how I used them

- I used **TensorFlow and Keras** to build and train models with separate losses for breed classification and pixel segmentation.
- I used **MobileNetV3Small** as the pretrained encoder and compared it with a custom convolutional encoder.
- I used **classification accuracy and foreground intersection over union (IoU)** to evaluate the two outputs independently.

## Outcome

The saved evaluation reports **66.5% breed accuracy** and **0.781 foreground IoU** for MobileNetV3Small, compared with **46.0%** and **0.756** for the model trained from scratch. The larger gain was in breed classification.
