---
title: Post-processed and published control
description: Source procedures for control transfer, check occupations and post-processing.
sidebar:
  order: 3
---

## Post-processed control

The source uses this procedure when published or existing control is unavailable or needs verification.

1. Set intervisible control points A and B. Occupy A with a GPS base for at least two hours, or three hours if vertical control is required. Configure the receiver to log static data and accept its autonomous position. From A, use the rover to observe B and traverse points 1–5 with at least 180 epochs.
2. For an independent check, occupy B with the GPS base for at least 30 minutes. Configure the receiver for data logging and accept the autonomous position at B. Observe A and traverse points 1–5 relative to B. Record at least 180 epochs per traverse control point in this repeat occupation, following the [GPS control observation rule](/control/gps-control-planning/#observation-redundancy). The source expects the raw positions to differ between occupations.
3. Extract RINEX files for A and B. The source calls for OPUS solutions using broadcast ephemerides, with a precise ephemeris for observations submitted to NGS for Bluebooking. Review these stated processing requirements under [REV-033](/team-review/review-register/#rev-033) before use.
4. Replace the autonomous position at A with the OPUS-derived position. The RTK vectors move with the corrected base position. Hold the corrected RTK position at B and compare it with the OPUS rapid-static solution at B as a check. The source calls for averaging repeat observations and notes that the A–B line is observed twice. It leaves the correction of observations collected from B unspecified. Confirm how those observations are brought into the common frame before averaging under [REV-030](/team-review/review-register/#rev-030).

The PDF page 15 diagram remains pending illustration review. It shows the geometry associated with the A and B occupations and the traverse points.

## Published control

Use this source procedure when a public or private provider has existing control available.

1. Set an on-site primary control point meeting the [general control requirements](/control/general-control-requirements/).
2. Recover the published monument. Set up a GPS base on it using the published coordinates. If other published points are available, observe them in the same session as checks using the RTK procedure. On the on-site primary point, take an RTK observation of at least 180 epochs and a rapid-static observation of at least 15 minutes with a rover and bipod or tripod. Use the rapid-static OPUS solution as a check.
3. Set the base on the on-site primary control point using the measured RTK coordinates. Observe and record a check on the published monument or monuments. Establish secondary control using the [RTK procedure](/control/rtk-and-network-control/).
4. Report damage, destruction or missing monuments to the project manager for communication to the appropriate authority.

## Sources

- CEC Survey Manual, §4.3, PDF pages 15–16 (printed pages 10–11).
- CEC Survey Manual, §4.4, PDF pages 16–17 (printed pages 11–12).
