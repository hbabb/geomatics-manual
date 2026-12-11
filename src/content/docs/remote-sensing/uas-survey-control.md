---
title: UAS survey control
description: Ground control for georeferenced surfaces, planimetry and imagery.
sidebar:
  order: 1
---

## Application

CEC applies this procedure to UAS products intended for engineering design, material quantities or land surveying. Covered products include georeferenced terrain surfaces, planimetric data and imagery. The source describes RTK corrections from a VRS connection or a GPS base.

| Flight setup                                       | Source ground-control criterion                          | Example for a product with 0.50 ft elevation accuracy |
| -------------------------------------------------- | -------------------------------------------------------- | ----------------------------------------------------- |
| UAS with usable RTK corrections                    | No greater than one-third of the expected product RMSE   | 0.17 ft at 95% confidence                             |
| UAS without RTK or without an available RTK signal | No greater than one-quarter of the expected product RMSE | 0.125 ft at 95% confidence                            |

The RTK case cites checkpoint accuracy and placement requirements in §7.9 of the November 2014 edition of the ASPRS standards. The other case cites aerial triangulation ground control requirements in §7.8. The cited edition and the relationship between the RMSE criteria and the 95% examples remain open under [REV-025](/team-review/review-register/#rev-025).

## Establish site control

1. Prepare the preliminary flight plan before visiting the site. Use it to plan [target and checkpoint placement](/remote-sensing/ground-targets-and-checkpoints/).
2. Establish site control with a static GPS occupation of at least three hours. Locate targets with survey-grade RTK observations of at least 120 epochs each.
3. Measure and store at least one duplicate set of target positions to support the source's least-squares adjustment and 95% confidence reporting.
4. Process the static observation using NGS OPUS. Prepare the adjustment and report. The source specifies Trimble Business Center for that report.
5. Add control targets identified in the flight plan. Record independent checkpoints and prepare the [UAS accuracy report](/remote-sensing/uas-accuracy-reporting/).

See [GPS control planning and documentation](/control/gps-control-planning/) for the general datum and occupation context.

## Source

CEC Survey Manual, §§5.1–5.3, PDF pages 33–35 (printed pages 28–30).
