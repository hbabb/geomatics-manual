---
title: Aerial and UAV LiDAR
description: Plan LiDAR collection, verify swath agreement and test delivered point clouds and surfaces.
sidebar:
  order: 4
---

Use ASPRS Edition 2, Version 2 (2024), Addendum IV for airborne LiDAR and Addendum V §B for UAV-mounted systems. Set the deliverables before planning flights. Specify the project boundary, target horizontal and vertical accuracy, point density and its measurement method, classifications and required terrain products. For federal work that adopts the Lidar Base Specification, follow the [USGS 3DEP collection, testing and delivery requirements](/remote-sensing/usgs-3dep-lidar/).

## Plan and collect the point cloud

1. Plan altitude above terrain, speed, pulse rate, scan angles, line spacing and overlap together. Allow overlap for relative precision checks and strip adjustment. Check whether usable scan angles and terrain relief leave enough coverage once swath edges are trimmed. Add passes where needed to cover corridor edges, shadows or breaks in terrain.
2. Specify how the project will measure horizontal sampling density. Record which returns are counted, the area and overlaps included, the test method and the spatial scale used to report results. Record classified ground density separately when it is needed to support bare-earth modeling. A project-wide average can hide local gaps.
3. Verify the GNSS/IMU setup and keep the base, trajectory, timing and calibration records. Review the trajectory and field calibration before processing. Document interruptions or unsuitable passes so affected coverage can be repeated.
4. Check actual coverage and point distribution. Review areas under vegetation, across water and near structures for ground-return gaps before accepting the collection.

See the [ASPRS aerial LiDAR density guidelines, Edition 1, Version 1.0 (2025)](https://www.asprs.org/Main/Main/Standards/Quantifying-Horizontal-Sampling-Density-of-Aerial-Lidar-Point-Cloud-Data.aspx) for density measurement and reporting methods.

## Calibration and control

Use the [UAS survey control](/remote-sensing/uas-survey-control/) procedure to establish the reference network and independent checks. Under §7.11, the vertical RMSE of control used for LiDAR calibration and boresight should be no greater than half the final vertical target. Independent checkpoints also follow §7.13. Use locations that the sensor can resolve when assessing horizontal shifts and appropriate smooth ground for vertical checks.

Verify boresight and compare overlapping swaths. Address strip mismatch or datum and unit errors before ground calibration. Use calibration control for a justified vertical correction, and record the method and amount. Keep the checkpoints used for final accuracy testing out of calibration and bias correction.

## Verify relative and absolute accuracy

For a selected vertical accuracy class with target RMSE of **T**, Table 7.2 gives these internal precision limits for applicable LiDAR data. Use consistent units and the test procedures in §7.15.

| Internal precision statistic                                                             | Limit relative to the target |
| ---------------------------------------------------------------------------------------- | ---------------------------- |
| Maximum within-swath elevation difference on a smooth surface                            | 0.60 × T                     |
| Root-mean-square elevation difference between overlapping swaths in nonvegetated terrain | 0.80 × T                     |
| Maximum elevation difference between overlapping swaths in nonvegetated terrain          | 1.60 × T                     |

Swath agreement checks relative precision. Test absolute accuracy independently on the delivered point cloud or elevation product using [UAS accuracy reporting](/remote-sensing/uas-accuracy-reporting/). Verify bare-earth classification near slopes, structures and canopy. Identify gaps and low-confidence areas in the metadata. Report vegetated vertical accuracy as found when tested, with any contract acceptance threshold identified separately.

Retain the swath and calibration reports, sampling-density coverage, point classification checks, checkpoint comparisons and final deliverables. See §§7.4, 7.7–7.8, 7.11–7.16, Appendix C and Addenda IV and V. [ASPRS positional accuracy standards](https://asprs.org/Main/Main/Standards/Positional-Accuracy-Standards.aspx)
