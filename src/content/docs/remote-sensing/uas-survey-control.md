---
title: UAS survey control
description: Establish ground control and independent checkpoints for aerial mapping.
sidebar:
  order: 1
---

Use this procedure for UAV mapping that delivers georeferenced terrain, planimetry or imagery for design, quantities or land surveying. The accuracy reference is the ASPRS Positional Accuracy Standards for Digital Geospatial Data, Edition 2, Version 2 (2024). Confirm the contract edition and deliverable classes before planning the survey. The accuracy criteria below apply to Edition 2 except where an older edition is named.

## Set the accuracy and control requirements

1. Agree on the products, horizontal and vertical accuracy classes, units, horizontal datum and realization, vertical datum and geoid. Record coordinate epoch and grid-to-ground treatment where applicable.
2. Plan the control and the checkpoints on the preliminary flight plan. Keep separate point identifiers and lists for the points used to control the imagery or calibrate the point cloud and the points reserved for independent testing.
3. Set horizontal or vertical checkpoint accuracy to an RMSE no greater than half the applicable product target under §7.13. For a 0.50 ft vertical RMSE target, the checkpoint survey must achieve a vertical RMSE of 0.25 ft or better. This example is a survey accuracy budget. The final product still has to meet its own 0.50 ft target after checkpoint uncertainty is accounted for. If the contract specifies the 2014 edition, use §7.9 of that edition instead. It requires checkpoints at least three times as accurate as the product, approximately 0.167 ft for the same 0.50 ft target. [2014 ASPRS checkpoint requirements](https://florida.asprs.org/images/documents/ASPRS_Positional_Accuracy_Standards_Edition1_Version100_November2014.pdf#page=8)
4. Determine the accuracy of adjustment control separately from checkpoint accuracy. For Edition 2, use §§7.9–7.10 and Appendix B.1 for [photogrammetry](/remote-sensing/uas-photogrammetry/#control-and-aerial-triangulation) and §7.11 for [LiDAR](/remote-sensing/uas-lidar/#calibration-and-control). For a 2014-edition photogrammetry contract, use that edition’s §§7.7–7.8 and Annex B.1. Its §§7.9–7.10 address checkpoints. [2014 ASPRS triangulation and control requirements](https://florida.asprs.org/images/documents/ASPRS_Positional_Accuracy_Standards_Edition1_Version100_November2014.pdf#page=8) Onboard RTK or PPK is part of the sensor solution. Verify ground control and independent checkpoint accuracy separately.

See the [ASPRS accuracy standard and field surveying addendum](https://asprs.org/Main/Main/Standards/Positional-Accuracy-Standards.aspx), §§7.9–7.14 and Addendum II.

## Establish and document site control

1. Use [GPS control planning and documentation](/control/gps-control-planning/) to plan the site reference network. The existing UAS field procedure calls for a static occupation of at least three hours and processing through NGS OPUS.
2. Measure mapping targets with survey-grade RTK using at least 120 epochs per occupation. Store at least one duplicate set of positions for adjustment. These are retained field procedure minimums. The documented adjustment and independent checks must show that the survey meets the accuracy budget for each point's role.
3. Retain the static processing solution and the least-squares adjustment report. The existing procedure uses Trimble Business Center for the adjustment report. Include point descriptions, occupations, antenna heights, coordinate reference, survey method and the horizontal and vertical accuracy of the checkpoint survey. Avoid using a receiver's precision display alone as the uncertainty input for product testing.
4. Collect and identify [ground targets and independent checkpoints](/remote-sensing/ground-targets-and-checkpoints/). If obstructions or unreliable corrections prevent the survey from meeting the accuracy budget, select and verify a different survey method before using those observations.
5. Deliver the control and checkpoint lists separately to processing. Keep the independent checkpoints out of adjustment, calibration and bias correction. Follow [UAS accuracy reporting](/remote-sensing/uas-accuracy-reporting/) for the final validation.
