# Maintain project case studies

Create `src/content/projects/my-project.md` after reviewing the text and assets for publication. The filename sets the route. Give each project a unique order number so featured projects appear in the intended sequence.

```yaml
---
title: Project name
summary: One sentence about the problem and scope.
type: Personal project
status: Prototype
date: "2026"
categories: [Robotics, Software]
skills: [Python, Simulation]
contribution: One sentence about your work.
outcome: One supported observation from this project.
featured: false
order: 10
---
```

Use second-level headings for the problem and constraints, engineering decisions, validation, limitations and next steps. Describe your contribution within the team system, and identify any independent extension with evidence. Include the tested configuration, baseline and failure cases when reporting results. Label simulations, physical trials and planned work where they appear.

For a cleared project image, add an `image` object with `path`, `alt`, `caption`, `width` and `height`. Use a path such as `images/my-project.webp`. Describe what the image shows and identify the test or simulation in the caption. Use `evidence` for approved HTTPS links with a `label` and `url`.

Set `showCaseImage: false` to use the image on the project card only. Set `showSummary: false` for a single-column case study. Describe the tools and their role in the case-study Markdown.

The project card uses `summary` as its short introduction. Describe what someone will find in the case study. Use `outcome` for results. Cards without an image reserve a 16:9 thumbnail area. Omit `date` when the project year is unknown.

Add further figures through `gallery`, a list using those same image fields. A case-study image can show the whole interface and the gallery can highlight individual controls or outputs.

For a cleared demo, add a `video` object. Use a short MP4 or WebM under `public/media`, an optimised poster under `public/images`, and a WebVTT caption file under `public/media`. Set `path`, `poster` and `captions` relative to `public`, then add a `description` and `transcript` covering the action. The browser loads the video on demand and provides standard playback controls.
