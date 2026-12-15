---
title: USGS 3DEP LiDAR
description: Apply the federal 3DEP collection, quality and delivery specification when the task order adopts it.
---

Use the USGS Lidar Base Specification (LBS) when the 3D Elevation Program (3DEP) or the task order requires it. The USGS publishes **2025 rev. A**, released June 10, 2025, as its current edition. Verify the edition, quality level, work-unit boundaries and any approved exceptions in the task order. The [aerial and UAV LiDAR procedure](/remote-sensing/uas-lidar/) applies the broader ASPRS guidance. Use the LBS-specific methods and deliverables to evaluate a 3DEP assignment. [USGS Lidar Base Specification](https://www.usgs.gov/ngp-standards-and-specifications/lidar-base-specification-online)

## Set the collection and quality requirements

The 3DEP collection section specifies QL2 as a minimum. Use the required quality level for the assignment, and confirm the defined project area, including the specified 100 m buffer around the area of interest. Plan for adequate first-return coverage and uniform sampling in usable portions of the swaths. Evaluate voids and regularity independently from the average pulse density. [USGS collection requirements](https://www.usgs.gov/ngp-standards-and-specifications/lidar-base-specification-collection-requirements)

| Selected QL2 metric                             | Limit shown in the LBS tables |
| ----------------------------------------------- | ----------------------------- |
| Aggregate nominal pulse density                 | At least 2.0 pulses/m²        |
| Smooth-surface relative vertical RMS difference | At most 0.06 m                |
| Swath-overlap relative vertical RMS difference  | At most 0.08 m                |
| Absolute nonvegetated vertical RMSE             | At most 0.100 m               |
| Minimum DEM cell size, metric                   | 1 m                           |

The collection text gives a QL2 nominal pulse spacing limit of **0.70 m**, while Table 1 gives **0.71 m**. Record the criterion confirmed by the contracting authority before planning or accepting work at that limit. Same-numbered ASPRS and LBS checks can use different statistics or test methods. Apply the LBS method when reporting a 3DEP result. [USGS LBS tables 1, 2, 4 and 6](https://www.usgs.gov/ngp-standards-and-specifications/lidar-base-specification-tables)

## Verify the products

1. Document horizontal and vertical reference systems, units, geoid model and the required well-known text (WKT). Check that the delivered point cloud, terrain files and accuracy evidence use the agreed reference.
2. Inspect the swath agreement using the LBS test surfaces, sample criteria and reported relative statistics. Retain the proof-of-performance outputs that correspond to the delivered data.
3. Use independent checkpoints and the LBS checkpoint documentation, including a ground photograph for each absolute vertical checkpoint. Evaluate nonvegetated vertical accuracy (NVA) of point data against a TIN made from ground-classified points. Evaluate the delivered bare-earth DEM separately for NVA and vegetated vertical accuracy (VVA) as specified.
4. Include checkpoint survey uncertainty in the product accuracy assessment. Report VVA as measured under the LBS, and confirm any additional acceptance threshold in the task order. Use the LBS-specific reporting method for horizontal accuracy.
5. Check classifications, breaklines, surface treatment and tile joins against the LBS and task order. Deliver the classified point tiles in LAZ 1.4, DEMs, survey points, accuracy and quality reports, and the required metadata. [USGS processing and handling](https://www.usgs.gov/ngp-standards-and-specifications/lidar-base-specification-data-processing-and-handling-requirements) · [USGS deliverables](https://www.usgs.gov/ngp-standards-and-specifications/lidar-base-specification-deliverables)
