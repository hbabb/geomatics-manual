---
title: RTK, static and VRS control
description: Source observation requirements for secondary RTK control, static networks and network RTK.
sidebar:
  order: 4
---

## RTK control

1. Set the GPS base receiver on an established primary control point and configure raw data logging. Observe additional primary points if required. Measure the secondary control points from the primary point. End the survey session at the base.
2. Repeat from other primary control points as necessary.
3. For additional primary or secondary points, use the point numbering appropriate for post-processing.

The source specifies the observed-control-point survey style for at least two observations of 180 epochs. It prioritizes observations on multiple days. For redundant observations, the preferred separation is six hours, with at least two hours between times of day to vary satellite availability. Reinitialize the rover between observations.

## Static GPS networks

The source uses simultaneous static occupations to establish primary control. It lists network submissions, precise vertical control, baselines beyond radio coverage, and cases where RTK would take longer or cost more as potential applications. Apply the same open-sky requirements cited for RTK or VRS.

1. The survey project manager prepares a mission for complex networks. Plan a triangular occupation arrangement. Where feasible, occupy each point twice in a leapfrog sequence through the closing point to obtain baselines for post-processing.
2. Configure the collector to prompt for receiver height and record observations to the receiver. The source describes a minimum of two to three simultaneous receivers on different points. For consecutive sessions at a point, end the survey and re-center the receiver at a new instrument height before the next session, with a fixed-height rod exception. The source requires a fixed-height tripod for observations to be Bluebooked with NGS.
3. Check level and centering before and after each session. Record movement and keep the same point identifier between sessions.
4. Without CORS, the source specifies at least 30 minutes of simultaneous observation plus one minute per 3,300 ft of baseline. With CORS, it specifies a 15-minute minimum for the baseline procedure. For a static-only submission through NGS OPUS Projects, plan at least two independent GNSS occupations of at least two hours each on every submitted mark.
5. Record antenna heights to the antenna reference point in feet and meters, session start and end times, and antenna model and serial number on the GPS observation log. Prepare sketches and photos showing each point. For NGS photo submissions, include a close-up, a profile view of the immediate area and a wider view for recovery.

## VRS and network RTK

1. Check into existing control or verify VRS-established control with an OPUS solution from static or rapid-static data.
2. Establish at least three site control points. Identify one as primary and the other two as secondary.
3. Observe the control points using the RTK observation guidelines above.
4. If practical or specified for the project, collect raw data on a VRS control point for post-processing. This point becomes the primary point according to the source procedure.
