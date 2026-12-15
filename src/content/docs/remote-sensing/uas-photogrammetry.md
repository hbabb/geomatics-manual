---
title: Aerial and UAV photogrammetry
description: Plan image capture, adjust the aerial block and verify imagery and elevation products.
sidebar:
  order: 3
---

Use the ASPRS photogrammetry guidance in Edition 2, Version 2 (2024), Addendum III for aerial imagery and Addendum V §A for UAV operations. Confirm whether the deliverable is an orthomosaic, planimetry, a surface or a combination. Agree on the accuracy class and what the surface needs to represent before choosing sensor settings or the ground sample distance. See [Federal aerial imagery and UAV calibration](/remote-sensing/federal-photogrammetry/) when the work calls for USGS orthoimagery or quantitative calibration guidance.

## Plan and collect imagery

1. Plan flight lines from the deliverable boundary, terrain relief, obstructions and required ground sample distance (GSD). Choose forward lap and sidelap that give the processing software enough common detail. For UAV work, Addendum V gives approximately 80% forward lap and 60% sidelap as an example. Adjust the plan for terrain, surface texture, flight geometry and coverage. Check actual overlap and image quality after collection.
2. Set [ground targets and checkpoints](/remote-sensing/ground-targets-and-checkpoints/) before imagery acquisition. For a compact block, the existing five-position control arrangement is a starting point. Check that the plan gives each measured point useful image geometry and visibility. Extend coverage far enough that the deliverable boundary is supported by the block geometry.
3. Log collection conditions and sensor configuration. Verify image sharpness and exposure, camera calibration, image timestamps and any onboard GNSS corrections. If processing uses onboard camera positions, review the timing of the exposure event and the offset between antenna and camera.
4. Check the acquired image set for blurred images, deep shadows, coverage gaps and areas where matching is weak, such as water, repetitive surfaces and moving vegetation. Recollect missing or unsuitable imagery before relying on it for the deliverable.

## Control and aerial triangulation

The table applies to Edition 2, Version 2 (2024). For a 2014-edition contract, follow that edition’s §§7.7–7.8 and Annex B.1. [2014 ASPRS triangulation and control requirements](https://florida.asprs.org/images/documents/ASPRS_Positional_Accuracy_Standards_Edition1_Version100_November2014.pdf#page=8)

| Product                                   | Planning guidance                                                                                                                                                                                                                                                                                                                                       |
| ----------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Orthoimagery or planimetry only           | Under §§7.9–7.10, plan aerial triangulation horizontal fit and ground-control horizontal RMSE within half the product’s target horizontal RMSE. The vertical limits for these two planning checks may be as large as the horizontal product target.                                                                                                     |
| Elevation or 3D in addition to planimetry | Under §7.9, plan aerial triangulation horizontal fit within half the map horizontal target and vertical fit within half the elevation product vertical target. Use §7.10 and Appendix B.1 to plan the separate ground-control accuracy budget. Confirm the horizontal ground-control criterion when the horizontal and vertical product targets differ. |

Check the adjusted block for tie-point distribution, systematic residual patterns and camera model errors. Record residuals before and after introducing ground control where applicable. Keep independent checkpoints out of the adjustment and use them to evaluate the solution. If triangulation misses its planning criteria while the final products meet the agreed accuracy, record any producer–user acceptance agreement in the metadata.

## Review and deliver the products

- Inspect orthomosaics for seam displacement, distortion near elevated objects, omissions and inconsistent resolution. The product pixel size describes image sampling. Verify positional accuracy separately.
- Inspect imagery-derived surfaces for noise, gaps, abrupt edges and mismatches between blocks. Classify or mask surfaces as specified and only report bare earth where ground is visible or verified by supplemental data. Delineate low-confidence areas under vegetation and other occlusions.
- Test the delivered versions separately using [UAS accuracy reporting](/remote-sensing/uas-accuracy-reporting/). Include the capture and adjustment records, product specifications, checkpoint results and metadata.

See §§7.3, 7.7 and 7.9–7.10, Appendix B.1, Addendum III and Addendum V §A. [ASPRS positional accuracy standards](https://asprs.org/Main/Main/Standards/Positional-Accuracy-Standards.aspx)
