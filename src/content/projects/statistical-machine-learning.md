---
title: Statistical machine learning model comparison
summary: Python experiments comparing regularised regression and three land-cover classifiers using held-out data.
type: University coursework
status: Completed
date: "2026"
categories: [AI]
skills: [Python, Regularisation, Model selection, Support vector machines]
contribution: I compared supervised models, selected hyperparameters and evaluated performance on the appropriate data splits.
outcome: The comparison reported regression and classification metrics for the relevant evaluation splits.
image:
  path: images/statistical-machine-learning/project-illustration.webp
  alt: A schematic scatter plot with two different fitted curves.
  caption: Statistical model comparison. Concept illustration.
  width: 800
  height: 450
gallery:
  - path: images/statistical-machine-learning/validation-regularisation-sweep.webp
    alt: Training and validation RMSE across regularisation strengths for Ridge and Lasso, with markers at the best validation values.
    caption: My regression sweep from the CAB420 report. The markers show the regularisation strengths selected using validation RMSE.
    width: 1280
    height: 720
showSummary: false
showCaseImage: false
order: 9
---

## Problem

The coursework explored how model choice and regularisation affect predictions. I compared a baseline with regularised alternatives for regression. In a separate land-cover classification task, I compared k-nearest neighbours, support vector machines and a random forest.

## Approach

I fit the models on training data and swept the regularisation strength for Ridge and Lasso. I chose the setting with the lowest validation RMSE for each model before checking it on held-out test data. For classification, I standardised the features and used the supplied validation split to select hyperparameters before evaluating the final models.

## Tools and how I used them

- I used **ordinary least squares** as the baseline regression model.
- I compared **Ridge and Lasso** to study how different penalties affect a model’s coefficients and predictions.
- I compared **k-nearest neighbours, support vector machines and random forests** to see which approach classified land-cover features best.
- I used **Python** to run the experiments and keep evaluation metrics associated with the relevant data split.

## Outcome

On the regression test split, ordinary least squares recorded an RMSE of **0.15329**, Ridge **0.12984** and Lasso **0.13020**.

For land-cover classification, the selected linear SVM reached **87.2% validation accuracy**. The submitted report gives rounded test accuracies of **84%** for the SVM, **82%** for k-nearest neighbours and **80%** for the random forest.
