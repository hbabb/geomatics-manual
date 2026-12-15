---
title: Topographic QA/QC checklist
description: Review field data, structure elevations, coverage and surface completeness.
sidebar:
  order: 8
---

| Field                   | Record |
| ----------------------- | ------ |
| Project number          |        |
| Field survey date       |        |
| Project name            |        |
| One Call number         |        |
| Client name             |        |
| Date One Call contacted |        |
| Project manager         |        |
| Crew members            |        |

## Quality Control Survey Tech / CAD Tech (average time to complete tasks below – 4 hours)

| Initials | Check                                                                                                                                                                                                               |
| -------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
|          | 1. Download data collector files, picture files, to job directory.                                                                                                                                                  |
|          | 2. Check file for any missing notes, sketches or project information against Topographic Checklist.                                                                                                                 |
|          | 3. Create QA/QC cad drawing and project database.                                                                                                                                                                   |
|          | 4. Load data collector files into database, check for overlapping point numbers and adjust as needed.                                                                                                               |
|          | 5. Xref control sheets and check topo control for match.                                                                                                                                                            |
|          | 6. Check level notes then initial and scan to job directory.                                                                                                                                                        |
|          | 7. Check Traverse field notes for any additional traverse points not on control sheet and update control sheet as needed then scan notes to job directory.                                                          |
|          | 8. Check level field notes for additional benchmarks, update vertical control.                                                                                                                                      |
|          | 9. Check structure sheets for completeness and check sheets against field shots to identify missing structures.                                                                                                     |
|          | 10. Structure sheets:                                                                                                                                                                                               |
|          | a) Compare elevations of structures on structure sheets to field book elevations.                                                                                                                                   |
|          | b) Compare field book structure elevations and topo check elevations to corresponding data collector points. If check within ± 0.03' change point elevation to match level note elevation, if not, flag for review. |
|          | c) Reduce structure sheet inverts (double check math).                                                                                                                                                              |
|          | 11. Check data collector points to structure sheets for proper coding and cad layering.                                                                                                                             |
|          | 12. Check point layers. Identify any point not on a point layer and move to proper layer.                                                                                                                           |
|          | 13. Compare overlapping points (features shot twice as a check from different setups out in the field) for consistence and quality, flag area if inconsistent.                                                      |
|          | 14. Remove overlapping check points from database.                                                                                                                                                                  |
|          | 15. Compare topo limits on field request sheet to field shot to look for missing areas.                                                                                                                             |
|          | 16. Isolate point layers for comparison to field request form and aerial photo:                                                                                                                                     |
|          | a) Check ground shot layer for proper grid intervals and gaps.                                                                                                                                                      |
|          | b) Check pavement layer for any gaps in shots or missing pavement.                                                                                                                                                  |
|          | c) Check tree layer to confirm trees were shot and the size coding has worked.                                                                                                                                      |
|          | 17. Draw minimal break lines (automatically if possible) and create check surface.                                                                                                                                  |
|          | 18. If site has areas without elevations (i.e. buildings, wetland areas, etc.) set a breakline with an average elevation.                                                                                           |
|          | 19. Check minimum and maximum elevations in Civil 3D Surface Statistics tab.                                                                                                                                        |
|          | 20. Check Civil3D Object Viewer for holes or spikes.                                                                                                                                                                |
|          | 21. Compare generated contours with GIS (if available).                                                                                                                                                             |
|          | 22. Review survey base map drawing with Crew Chief.                                                                                                                                                                 |
|          | 23. Report all areas of concern to Project Manager for further action.                                                                                                                                              |

## Quality Assurance Project Manager (average time to complete tasks below – 1.5 hours)

| Initials | Check                                                                                                            |
| -------- | ---------------------------------------------------------------------------------------------------------------- |
|          | 1. Review any questions or concerns with Survey Tech / CAD Tech.                                                 |
|          | 2. Check structure sheet math and completeness, initial sheets and scan.                                         |
|          | 3. Check field notes for initials to confirm they have been checked.                                             |
|          | 4. Confirm overlapping points removed from database.                                                             |
|          | 5. Freeze point layers to confirm no stray points.                                                               |
|          | 6. Double check topographic limits with scope to verify no missing areas.                                        |
|          | 7. Double check aerial photo with points (second set of eyes).                                                   |
|          | 8. Export point file and bundle files to be sent to requester.                                                   |
|          | 9. View/check surface using Civil 3D Object Viewer to check for holes or spikes and flag any questionable areas. |
