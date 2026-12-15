---
title: Mobile LiDAR mapping
description: Plan mobile scanning, position the data and verify roadway mapping deliverables.
sidebar:
  order: 5
---

These collection and accuracy examples come from a roadway mapping specification. Confirm the applicable deliverables and tolerances before planning the work.

## Control and collection

1. Distribute panels and validation points across the mapping area and on both sides of the road. The roadway example recommends approximately 1,500 ft maximum panel spacing and 500 ft maximum validation spacing between panels. A median or barrier may require additional points.
2. Tie panel and validation coordinates and elevations to primary and main project control. The example calls for P.K. nails in hard surfaces and rebar in other surfaces to mark the surveyed locations. Most targets are on flat hard surfaces, using adhesive marking tape or paint. A photo-identifiable point can substitute for a panel when its position is clearly defined in the LiDAR returns.
3. Set scan passes to achieve at least 20% side overlap in the roadway example. Plan for obstructions and areas with poor GNSS reception. The specified positioning system includes IMU and GNSS, supported by ground control and a distance measurement instrument when needed.
4. The agency recommends baselines no longer than 7 miles when occupying primary control for the mapping session. It specifies at least 100 points/m² on hard roadway features in drivable extraction areas. Confirm the density needed for features outside the hard roadway.

## Processing and validation

- Georeference using RTK or PPK GNSS, IMU, targets and surveyed ground control. The roadway specification permits supplemental static scanning and expects any extraction imagery to be registered to the point cloud.
- Report the X, Y and Z residuals and corresponding RMSE for laser observations against panels. Report validation-point vertical RMSE separately.
- Classify bare earth and clean moving objects when required. Deliver requested planimetry, breaklines and spot elevations, bare-earth TIN, bridge-deck data, localized and validated LAS, a tile map if required and the signed report if specified.
- The agency's example calls for paved-surface vertical RMSE of 0.025 ft (0.76 cm) or 0.05 ft (1.52 cm), depending on the project. Its horizontal RMSE for unobscured features is 0.20 ft (6.1 cm). Report areas above the applicable paved-surface tolerance and verify the applicable accuracy standard and edition.
