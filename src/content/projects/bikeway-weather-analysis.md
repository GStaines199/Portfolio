---
title: Brisbane bikeway usage and weather
summary: An analysis of whether rainfall, temperature and solar exposure help explain daily cyclist and pedestrian counts on Brisbane bikeways.
type: University coursework
status: Completed
date: "2026"
categories: [Research]
skills: [Python, pandas, Multiple regression, Data cleaning]
contribution: I cleaned and joined bikeway and weather records, fitted separate models and evaluated their limits.
outcome: The fitted weather models explained about 4.3% of cyclist-count variation and 2.3% of pedestrian-count variation in the training data.
image:
  path: images/bikeway-weather-analysis/brisbane-bikeway-counts.webp
  alt: Time-series chart comparing North Brisbane Bikeway cyclist counts with Bicentennial Bikeway pedestrian counts.
  caption: Exploratory comparison of daily counts at two Brisbane bikeway sites before modelling.
  width: 1280
  height: 720
showSummary: false
order: 24
---

## Question

For EGH404, I examined Brisbane bikeway counts and weather observations from 2014 to 2018. I wanted to see how much daily traffic on the Bicentennial Bikeway could be explained by rainfall, temperature and solar exposure.

## Approach

I inspected daily count series for missing values, long runs of zeros and outliers, then joined cleaned count and weather records by date. I fitted separate multiple linear regression models for cyclists and pedestrians and compared their training fit with prediction error on held-out days.

## Tools and how I used them

- I used **pandas** to inspect missing records, clean the inputs and join counts with weather observations by date.
- I used **Matplotlib** to visualise daily counts, compare distributions and inspect residuals.
- I used **ordinary least squares** to fit interpretable models and **R² and RMSE** to assess fit and prediction error.

## Outcome

The cyclist model retained rainfall and solar exposure. The pedestrian model retained maximum temperature and solar exposure. The final models explained **4.3%** and **2.3%** of the respective count variation on the training data. Weather explained little of the day-to-day variation in these models.
