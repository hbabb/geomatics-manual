---
title: Equipment and processing software
description: Historical instrument specifications, equipment capabilities and processing requirements.
sidebar:
  order: 5
---

The April 2021 equipment policy defined the specifications below for new purchases. Use them as historical reference and confirm the specifications and approvals required for the project.

## Total stations, GNSS and data collectors

| Equipment                                   | Historical specification or requirement                                                                                                                                            |
| ------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Electronic and robotic total stations       | 3 arcsecond angular accuracy; EDM 1.0 mm + 2 ppm with prism and 2.0 mm + 2 ppm reflectorless                                                                                       |
| Survey-grade GNSS, static and fast static   | Horizontal 3 mm + 0.5 ppm RMS; vertical 5 mm + 0.5 ppm RMS                                                                                                                         |
| Survey-grade GNSS, RTK                      | Horizontal 8 mm + 1 ppm RMS; vertical 15 mm + 1 ppm RMS                                                                                                                            |
| Survey-grade receiver capabilities          | GPS and GLONASS; RINEX output or conversion for OPUS; VRS compatibility                                                                                                            |
| Data collectors                             | Office compatibility across total stations and receivers; traverse closure; static GNSS raw data; as-staked reporting; interpretable occupied station, check and closure reporting |
| Equipment examples for the preceding groups | Trimble, Topcon and Leica                                                                                                                                                          |

## Remote sensing, hydrography and utility equipment

| Method                                              | Historical equipment examples                                                                                                                                                                                                          | Historical software examples                                                     |
| --------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------- |
| sUAS                                                | DJI Phantom 4, Phantom 4 RTK, Inspire 2 and M600 Pro; SenseFly eBee RTK, eBee Plus and eBee X; ICI Halo; Harris Aerial Carrier H6DJI                                                                                                   | See specific methods below                                                       |
| sUAS photogrammetry                                 | Minimum 12 MP; preferred mechanical or active shutter. Examples were Zenmuse Z3 or X5, SenseFly S.O.D.A. and Aeria X.                                                                                                                  | Pix4D Mapper, Autodesk ReCap, GeoExpress                                         |
| sUAS LiDAR                                          | Velodyne and Riegl                                                                                                                                                                                                                     | Riegl, GeoCue, TerraSolid                                                        |
| Terrestrial LiDAR                                   | Leica RTC 360, P20, P40 and P50; Faro 330; Trimble SX10 (hybrid scanner)                                                                                                                                                               | Leica Cyclone/3DR, FARO Scene, TopoDOT, Trimble Business Center, Autodesk ReCap  |
| Mobile LiDAR                                        | Riegl VMQ-1HA kinematic system                                                                                                                                                                                                         | Riegl RiProcess, TopoDOT, GeoCue LP360, TerraSolid                               |
| Bathymetry and hydrography                          | Innerspace 456XPe dual-frequency sounder, StarFish 990F side-scan sonar, Hydrolite-TM Echosounder (SonorMike)                                                                                                                          | Hypack, Trimble Business Center                                                  |
| Subsurface utility engineering and utility location | Leica Ultra, Heath Sure Lock All Pro, Leica DS2000 ground-penetrating radar                                                                                                                                                            | —                                                                                |
| Mapping-grade GNSS                                  | Trimble handhelds with real-time or post-processed differential corrections; a sub-meter or better Bluetooth receiver such as Trimble R1 paired to a compatible device when consistent sub-meter or sub-foot positions are unnecessary | Trimble TerraSync, Pathfinder Office, Trimble Positions and Collector for ArcGIS |

The policy calls for review of applicable operating procedures before using surveying equipment or software and periodic review of practice resources. It calls for practice-lead consultation before capital purchase requests and before using other survey software. Its specific approval authority, internal resources and referenced UAS and GIS procedures require organizational confirmation. Consider local support and client requirements in equipment selection.

## Processing and review

- Use technically competent processors under the direct supervision and review of the applicable licensed or certified professional.
- Include a readable report of data precision and document review. Communicate the applicable precision in proposals and deliverables as appropriate. This matters especially when wetland locations collected using mapping-grade equipment are combined with an existing conditions survey or later staked using survey-grade equipment.
- Review calculations and retain the documented final results in a Civil 3D or AutoCAD drawing. The policy calls for ESRI format for GIS-specific deliverables.
- The policy uses Civil 3D for field-to-finish, dimensioning, geometric calculations, surfaces and other CAD tasks. It permits other approved software for coordinate geometry, traverse reduction, GNSS post-processing, scans, photogrammetry and sonar processing.
- Confirm professional supervision requirements for the applicable jurisdiction and work. Consult a professional land surveyor if applicability is uncertain.

## Measurement precision

See [Topographic elevation precision](/procedures/topographic-surveys/#topographic-elevation-precision) for the corresponding historical hard-surface and ground-surface values. The equipment policy separately gives these mapping-grade figures.

| Mapping-grade method   | Horizontal precision                                                 |
| ---------------------- | -------------------------------------------------------------------- |
| Post-processed         | ±3.0–6.0 ft                                                          |
| Real-time navigational | ±10.0–20.0 ft                                                        |
| RTN-connected handheld | Below 3.0 ft to below 0.3 ft, depending on the equipment and service |

The equipment policy states that handheld mapping-grade vertical positions are unreliable and should not be used. This differs from the ±3.0 ft mapping-grade elevation value stated in the topographic procedure. Confirm the method and applicable project requirement before using a mapping-grade elevation.
