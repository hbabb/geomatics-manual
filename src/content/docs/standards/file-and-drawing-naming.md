---
title: File and drawing naming
description: Field data transfers, point numbering, drawing folders and naming patterns.
sidebar:
  order: 2
---

## Field data transfer

| Direction or record                  | Components in source order                                                                                      |
| ------------------------------------ | --------------------------------------------------------------------------------------------------------------- |
| Office to field, data file           | Project number, date and description, followed by the file extension.                                           |
| Office to field, data collector file | Project number, date and data collector number, separated by hyphens.                                           |
| Field to office                      | Job number, date, crew chief initials and controller number, followed by the file extension.                    |
| Staked-as record                     | Next point number and point staked. The source also shows a month-day-year prefix followed by the point number. |

Examples with anonymized project numbers and initials, following the source patterns:

```text
000000-112621-control.csv
000000-112621-1X
000000-112621AB4.csv
```

## Survey point numbering

On development projects, calculated and staked-as points can need project-specific ranges based on size and duration. Determine and document any variation at project start.

| Range         | Assignment in §2.4                                                                 |
| ------------- | ---------------------------------------------------------------------------------- |
| 1–99          | Unadjusted GPS control                                                             |
| 100–199       | Merged and least-squares-adjusted GPS control translated using OPUS                |
| 200–299       | Processed GPS control with elevations and points averaged and coordinates grounded |
| 300–399       | Unadjusted total station control                                                   |
| 400–499       | Processed and adjusted total station control                                       |
| 501–999       | Calculated boundary search and final points                                        |
| 1,000–4,999   | Points collected with a total station                                              |
| 5,000–9,999   | Points collected with GPS                                                          |
| 10,000–19,999 | Calculated staking points                                                          |
| 20,000–29,999 | As-staked points                                                                   |

The coding attachment gives a separate set of ranges. Applicability remains open under REV-003 in the [technical review register](/team-review/review-register/).

## Drawing folders and names

Keep drawings and associated files in `DWG`. Use `DWG/XRef` as the default location for external base drawings, reference images and PDFs. If reference images or other reference files need their own folder, place those files in a folder directly under `DWG` alongside `XRef`. Include the applicable discipline or set code in external base drawing filenames. Keep `XRef` and discipline folders (`SVXX`) flat. `SV01` is typical for the initial survey set. Additional set folders can be used for phases or distinct portions of a project.

| Xref suffix after `000000XR-SV01-` | Contents                      |
| ---------------------------------- | ----------------------------- |
| `XParcels`                         | Surveyed parcels              |
| `PParcels`                         | Proposed parcels              |
| `Existing`                         | Existing surveyed information |
| `ASBuilt`                          | As-built survey information   |

| Drawing suffix after `000000-SV01-` | Contents                                   |
| ----------------------------------- | ------------------------------------------ |
| `Sub`                               | Subdivision plat                           |
| `Topo`                              | Topographic drawing                        |
| `ESMT*`                             | Easement drawing with easement-type suffix |
| `ALTA`                              | ALTA drawing                               |
| `SRV`                               | Survey plat or boundary                    |
| `Annex`                             | Annexation drawing                         |
| `Zone`                              | Zoning drawing                             |
| `STK`                               | Proposed staking drawing                   |
| `ASTK`                              | As-staked drawing                          |
| `Exh`                               | General exhibit                            |
| `Well`                              | Well plat                                  |
| `LE`                                | Lease exhibit                              |
| `Route`                             | Route survey                               |

## Source

CEC Survey Manual, §§2.1–2.7, PDF pages 9–10 (printed pages 4–5).
