---
title: Aerial photogrammetry and LiDAR
description: Plan aerial mapping, check accuracy and prepare mapping deliverables.
sidebar:
  order: 4
---

This roadway mapping reference describes agency procurement and verification practices. Apply the project’s specified methods, accuracy class, control requirements and deliverables. For the updated ASPRS guidance, see [Aerial and UAV photogrammetry](/remote-sensing/uas-photogrammetry/) and [Aerial and UAV LiDAR](/remote-sensing/uas-lidar/).

## Choosing a collection method

- Aerial imagery records existing conditions and supports planimetric extraction after rectification. Shadows, vegetation, ground sample distance and obstructions limit the features it can resolve.
- LiDAR pulses may produce multiple returns and an intensity value. Aircraft positioning and IMU data support georeferencing. Check swath-to-swath agreement and ground control before classifying points and modeling terrain.
- Bare-earth classification can retain low vegetation as false ground. Review obscured areas and identify what requires supplemental field survey. Do not rely on conventional aerial LiDAR to measure the depth of turbid standing or flowing water.
- The roadway specification combines imagery with aerial LiDAR. Field methods remain necessary for features that cannot be established from above, including underground utilities and boundary evidence.

## Ground control and verification

Distribute ground control over the whole mapping area. The agency example places most panels on hard surfaces, uses P.K. nails on hard surfaces and rebar elsewhere, and ties coordinates and elevations to the primary and main control networks. Clearly identifiable sidewalk intersections, slab corners and paint marks may serve as photo-identifiable points when visible in the collection. The agency document calls for panel or photo-identifiable point spacing no greater than 1,500 ft where feasible. Check visibility, permissions, stability and the project accuracy needs when selecting locations.

| Agency accuracy example         | Statistic                      | Value              |
| ------------------------------- | ------------------------------ | ------------------ |
| Paved non-vegetated DTM         | Vertical RMSE                  | 0.10 ft (3.05 cm)  |
| Vegetated bare-earth DTM        | 95th percentile vertical error | 0.69 ft (21.0 cm)  |
| Unobscured planimetric features | Horizontal RMSE                | 0.50 ft (15.24 cm) |

The agency example uses the 2014 ASPRS edition and requires identifying areas that exceed the applicable vertical limit. Verify which edition and thresholds the project requires. Keep control and validation observations identifiable in the accuracy report.

## Models and deliverables

- Check imagery, triangulation and georeferencing before feature extraction. Document acquisition dates, equipment and control.
- Deliver requested planimetry, bare-earth breaks and spot elevations, a terrain model and classified LAS files. Provide separate bridge deck files or surfaces when required by the roadway specification.
- Package georeferenced orthophotography with the applicable world files or compressed mosaics as specified.
- Include the accuracy results and control-point file with the mapping report. Confirm signature, seal, format and retention requirements for the project.
