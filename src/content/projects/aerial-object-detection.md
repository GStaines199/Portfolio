---
title: Aerial object detection with YOLO
summary: A team computer vision project that used YOLO11s-OBB to locate eight classes of objects in aerial images and estimate their orientation.
type: University team project
status: Completed
date: "2026"
categories: [AI]
skills: [Python, YOLO-OBB, DOTA, Model evaluation]
contribution: I contributed the YOLO oriented bounding-box workflow, including the tiled-image experiments.
outcome: The final tiled YOLO11s-OBB validation run achieved 79.92% mAP at IoU 0.50 and 59.07% mAP across IoU thresholds from 0.50 to 0.95.
image:
  path: images/aerial-object-detection/yolo-airport-multi-class.jpg
  alt: Overhead airport image with blue boxes around planes, a yellow box around a helicopter and white boxes around small ground vehicles.
  caption: A single DOTA test image with saved YOLO11s-OBB predictions for planes, a helicopter and small ground vehicles. The labels show the predicted class and confidence score.
  width: 1024
  height: 1024
gallery:
  - path: images/aerial-object-detection/yolo-validation-precision-recall.webp
    alt: Precision–recall curves for the eight YOLO11s-OBB detection classes.
    caption: Saved validation precision–recall curves by class at an intersection-over-union threshold of 0.50.
    width: 1280
    height: 720
showSummary: false
featured: true
order: 12
---

## Problem

In aerial images, objects can be small relative to the frame and appear at many angles. The CAB420 team compared two oriented object detectors, YOLO11s-OBB and RetinaNet-OBB, alongside two approaches that classified prepared crops or tiles.

## My contribution

I developed the YOLO11s-OBB method. I converted DOTA’s four-corner annotations to YOLO’s oriented-box format, prepared overlapping image tiles and evaluated the resulting detector. The overlap helped keep objects visible near tile boundaries. The final run used 768 × 768 pixel inputs and trained for 40 epochs.

## Tools and how we used them

- We used the **DOTA-half** aerial imagery dataset with eight selected classes, including aircraft, ships and vehicles.
- I used **overlapping tiles** to retain more detail when training on large aerial images.
- I fine-tuned **Ultralytics YOLO11s-OBB** to predict a class, location and rotated box for each detection.
- I used **precision–recall curves and mean average precision (mAP)** to compare the final model with earlier checkpoints and see which classes it missed.

## Outcome

On the tiled DOTA-half validation split, the final checkpoint reached **79.92% mAP at IoU 0.50** and **59.07% mAP averaged over IoU thresholds from 0.50 to 0.95**. IoU measures how much a predicted box overlaps the labelled box. The highest mAP at IoU 0.50 was **80.50%** at epoch 30.

Aircraft and ships were among the stronger classes. The per-class evaluation reported **56.03% recall for small vehicles**, making missed detections in that class a clear limitation.
