---
title: UAS survey control
description: Ground control for georeferenced surfaces, planimetry and imagery.
sidebar:
  order: 1
---

## Application

The source procedure covers ground control for UAS operations producing georeferenced terrain surfaces, planimetric data or imagery for engineering design, material quantities or land surveying. The source describes RTK corrections from a VRS connection or a GPS base.

| Flight setup                                       | Historical accuracy criterion                            | Example for a product with 0.50 ft elevation accuracy |
| -------------------------------------------------- | -------------------------------------------------------- | ----------------------------------------------------- |
| UAS with usable RTK corrections                    | No greater than one-third of the expected product RMSE   | 0.17 ft at 95% confidence                             |
| UAS without RTK or without an available RTK signal | No greater than one-quarter of the expected product RMSE | 0.125 ft at 95% confidence                            |

In the November 2014 standard, §7.9 applies the one-third criterion to independent checkpoints. The historical RTK procedure describes it as a control-target criterion. For ground control used in aerial triangulation, confirm the separate §7.8 requirements for the deliverable before selecting control. Confirm the applicable edition and the relationship between the RMSE criteria and the 95% examples before using the values above.

## Establish site control

1. Prepare the preliminary flight plan before visiting the site. Use it to plan [target and checkpoint placement](/remote-sensing/ground-targets-and-checkpoints/).
2. Establish site control with a static GPS occupation of at least three hours. Locate targets with survey-grade RTK observations of at least 120 epochs each.
3. Measure and store at least one duplicate set of target positions to support the source's least-squares adjustment and 95% confidence reporting.
4. Process the static observation using NGS OPUS. Prepare the adjustment and report. The source specifies Trimble Business Center for that report.
5. Add control targets identified in the flight plan. Record independent checkpoints and prepare the [UAS accuracy report](/remote-sensing/uas-accuracy-reporting/).

See [GPS control planning and documentation](/control/gps-control-planning/) for the general datum and occupation context.
