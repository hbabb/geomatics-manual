---
title: Federal aerial imagery and UAV calibration
description: Apply federal orthoimagery specifications and USGS geometric and radiometric calibration guidance.
---

Select the federal reference according to the deliverable. USGS Techniques and Methods 11–B5, _Digital Orthoimagery Base Specification_, V1.0 (2014), describes base imagery for USGS National Geospatial Program collections. USGS Open-File Report 2023–1033 provides calibration guidance for researchers producing comparable UAV imagery. Use the contract to determine the required edition, accuracy statement, file formats and acceptance criteria. [USGS orthoimagery specification](https://pubs.usgs.gov/publication/tm11B5) · [USGS UAV calibration report](https://pubs.usgs.gov/publication/ofr20231033)

## Plan the collection and deliverable

1. Agree on the footprint, ground sample distance, coordinate reference, bands, tile scheme, metadata and positional accuracy before planning the flight. Establish whether the work needs a visual orthomosaic, measured reflectance, planimetry, elevation or several products. Verify the specifications separately for each deliverable.
2. Use the [aerial and UAV photogrammetry procedure](/remote-sensing/uas-photogrammetry/) for block geometry, image acquisition and independent testing. Record sensor configuration and calibration, dates and conditions, the surveyed control and the elevation source used for orthorectification.
3. Check the orthorectified files for full coverage, tile alignment, seam displacement, tonal mismatch and distortion around abrupt changes in height. Check georeferencing and independently test the positional accuracy of the delivered mosaic. The output pixel size and an adjustment residual alone cannot establish product accuracy. [USGS orthoimagery specification, Acquisition and Processing through Quality Assessment and Testing](https://pubs.usgs.gov/tm/11/b5/)

## Verify geometric calibration

Use tie points with sufficiently strong overlap and distribution to constrain the image block. Include surveyed ground control appropriate to the project’s accuracy class. Inspect the solved camera parameters for inconsistencies, along with the height and position residuals across the block. Maintain a checkout set of independent observations for [accuracy reporting](/remote-sensing/uas-accuracy-reporting/) after adjustment. Keep the camera model, control and processing settings with the quality report. [USGS UAV calibration report, Geometric Data Quality and Additional Calibration Considerations](https://pubs.usgs.gov/publication/ofr20231033)

## Calibrate for quantitative imagery when specified

If the work requires usable reflectance measurements, record the sensor bands, exposure and illumination, and collect appropriate calibration observations. The USGS report describes a two-panel empirical line method using characterized bright and dark reference panels. Document the panel properties, images used, calibration coefficients, output units and estimated uncertainty. Store the raw and calibrated records separately so the transformation can be traced. Image appearance and positional accuracy remain separate checks. [USGS UAV calibration report, Radiometric Calibration and Metadata](https://pubs.usgs.gov/publication/ofr20231033)
