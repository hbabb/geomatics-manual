---
title: GPS field observations
description: Source observation checks, equipment checks and project coordinate system precautions.
sidebar:
  order: 3
---

## Assess the observation

A fixed solution can still contain error. The source calls out multipath from nearby reflective structures and vehicles, radio-frequency interference, atmospheric and solar effects, and tree canopy. Evaluate signal obstructions before occupying a point. The source specifies open sky from 15° above the horizon for survey-grade GPS control. Its directional satellite visibility guidance remains.

The source describes 66% as a typical confidence level for reported field precision and 95% for critical positions. It suggests doubling the reported horizontal and vertical errors as an estimate, using 0.05 ft and 0.07 ft to illustrate 0.10 ft and 0.14 ft. The source refers to these examples as HDOP and VDOP. Do not use the conversion as a general accuracy statement while the statistic, units and equipment reporting conventions are unresolved.

For boundary monuments and survey control, the source requires at least two observations of 180 epochs. Where possible, separate them by five to seven hours. It gives receiver reinitialization between observations as an alternative. Compare this provision with the separate [RTK control procedure](/control/rtk-and-network-control/) before selecting the applicable observation schedule.

## Equipment and project checks

- For tilt-compensating equipment, calibrate at least weekly using the manufacturer’s procedure. At least daily, compare observations on the same point with a plumb rod and a tilted rod, then record the check.
- The general control procedure specifies a fixed-height GPS tripod. The [published-control procedure](/control/post-processed-and-published-control/#published-control) also lists a bipod for the on-site primary point. Confirm the required setup with the survey project manager before observing that point. Check tripod height and plumb and check rover rod height and plumb at least weekly.
- Confirm the receiver’s antenna offset and measurement reference point.
- Verify the project coordinate system before observing points. If the wrong system was used, record the discrepancy and start a new job in the correct system before continuing.
- Observe a known point as a check at the beginning and end of each workday.

The source advises against using GPS for required accuracies tighter than ±0.10 ft vertically or ±0.07 ft horizontally. It also describes vertical accuracy as typically three times poorer than horizontal accuracy and attributes the relative results to satellite geometry. These are statements from the historical source and require confirmation before use.

Use the [GPS offsets guidance](/equipment/gps-offsets/) for observations near obstructions.
