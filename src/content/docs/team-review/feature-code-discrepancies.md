---
title: Feature code discrepancies
description: Candidate CEC and SCDOT matches, conflicting codes and source-specific geometry and DTM differences.
sidebar:
  order: 2
---

Use the tables to review the source evidence before adopting a baseline code, geometry or DTM classification. The dispositions below are draft screening results. Use the cited physical PDF pages to check the definitions, illustrations and applicability.

## SCDOT geometry and DTM discrepancies

Compare the individual entry in §5.06 with the code summary or suggested DTM table. A mark in the summary table is agency guidance scoped to that source. See [REV-019](/team-review/review-register/#rev-019) and [REV-020](/team-review/review-register/#rev-020).

| Code  | Issue                   | Individual entry                                        | Summary table    |
| ----- | ----------------------- | ------------------------------------------------------- | ---------------- |
| `CL`  | DTM discrepancy         | No · PDF 113                                            | DTM · PDF 154    |
| `CPD` | conditional DTM omitted | No (unless pad is flush with existing grade). · PDF 115 | DTM · PDF 154    |
| `MAR` | DTM discrepancy         | No · PDF 127                                            | DTM · PDF 154    |
| `MBX` | geometry                | line · PDF 127                                          | Point · PDF 106  |
| `MCL` | geometry field wording  | `Point = No`, `Line = Line` · PDF 127                   | `Line` · PDF 106 |
| `MCR` | geometry field wording  | `Point = No`, `Line = Line` · PDF 127                   | `Line` · PDF 106 |
| `MSL` | DTM discrepancy         | No · PDF 130                                            | DTM · PDF 154    |
| `MSP` | DTM discrepancy         | No · PDF 130                                            | DTM · PDF 154    |
| `OTL` | geometry                | point · PDF 132                                         | Line · PDF 107   |
| `OTR` | geometry                | point · PDF 132                                         | Line · PDF 107   |
| `SWP` | DTM discrepancy         | No · PDF 142                                            | DTM · PDF 155    |
| `WE`  | DTM discrepancy         | No · PDF 149                                            | DTM · PDF 155    |
| `WH`  | geometry                | point · PDF 150                                         | Line · PDF 107   |

For MCL and MCR, the collection descriptions support interpreting both entries as linear features. The table preserves the individual entry’s field wording separately from the summary classification.

## Codes shared by both sources

Identical code strings can refer to different features. The CEC main coding table is on PDF page 114. See [REV-010](/team-review/review-register/#rev-010) for the reconciliation action.

| Code  | CEC feature                                      | SCDOT feature and PDF page               | Draft disposition              |
| ----- | ------------------------------------------------ | ---------------------------------------- | ------------------------------ |
| `BM`  | Benchmark                                        | Bench Mark · PDF 110                     | likely equivalent              |
| `BS`  | Toe of Slope                                     | Bottom of Slope · PDF 111                | likely equivalent              |
| `CBN` | Catch Basin (Type)                               | Catch Basin · PDF 112                    | likely equivalent              |
| `CL`  | C/L Pavement (Type)                              | Center Line · PDF 113                    | scope review                   |
| `CMT` | Core Mat                                         | Concrete Monument · PDF 114              | different meaning              |
| `CP`  | Edge Concrete Pad                                | Control Point · PDF 115                  | different meaning              |
| `CPD` | Cable Pedestal                                   | Concrete Pad / Slab · PDF 115            | different meaning              |
| `CVL` | Corner Vault                                     | Culvert · PDF 116                        | different meaning              |
| `DP`  | Dashed Paint Stripe (skip track)                 | Drive Paved Asphalt · PDF 117            | different meaning              |
| `EP`  | Edge Pavement (Type)                             | Edge Of Pavement · PDF 119               | likely equivalent              |
| `FL`  | C/L Ditch, Creek                                 | Fence Left · PDF 121                     | different meaning              |
| `GLT` | Ground Light                                     | Gas Line Test Point · PDF 123            | different meaning              |
| `GR`  | Guide Rail                                       | Guard Rail · PDF 124                     | likely equivalent              |
| `GRV` | Grave                                            | Grave · PDF 124                          | likely equivalent              |
| `HW`  | Headwall/Endwall (Type)                          | Head Wall · PDF 125                      | scope review                   |
| `MBX` | Mailbox                                          | Mailbox Commercial · PDF 127             | scope and geometry review      |
| `MSP` | Stand Pipe (Utility)                             | Miscellaneous Point · PDF 130            | different meaning              |
| `OH`  | Overhead Wire                                    | Overhead Electric · PDF 131              | scope review                   |
| `OT`  | Overhead Telephone                               | Orchard Tree · PDF 132                   | different meaning              |
| `PRC` | Perc Hole                                        | Point of Reverse Curve · PDF 135         | different meaning              |
| `RP`  | Riprap                                           | Radius Point of Curve · PDF 136          | different meaning              |
| `RR`  | Railroad @ C/L Rail                              | Railroad Track · PDF 137                 | alignment and geometry review  |
| `SAT` | Satellite Dish                                   | Satellite Dish · PDF 139                 | likely equivalent              |
| `SN`  | Sanitary Line (paint/flagging)                   | Sign · PDF 140                           | different meaning              |
| `SP`  | Steps (Type)                                     | Sign Post · PDF 140                      | different meaning              |
| `SPG` | Spigot                                           | Water Spigot · PDF 140                   | likely equivalent              |
| `SW`  | Swale                                            | Sidewalk to the Road · PDF 142           | different meaning              |
| `TB`  | Top of Bank                                      | Telephone Booth · PDF 143                | different meaning              |
| `TC`  | Top Face Conc. Curb (height)                     | Top of Curb · PDF 144                    | measurement-location review    |
| `TPP` | Top of Pipe                                      | Telephone Pedestal · PDF 145             | different meaning              |
| `TS`  | Top of Slope                                     | Top of Slope or Shoulder Break · PDF 146 | measurement-location review    |
| `TW`  | Top of Wall (height)                             | Power Line &#92; Utility Tower · PDF 146 | different meaning              |
| `UT`  | Telephone Line (paint/flagging)                  | Underground Telephone · PDF 147          | scope review                   |
| `WL`  | Edge Wall (Type)                                 | Water Line · PDF 150                     | different meaning              |
| `WT`  | Edge Wetland                                     | Wall Top · PDF 151                       | different meaning              |
| `WW`  | Bridge Wingwall (optional) · Waste Water Marking | Wing Wall · PDF 152                      | CEC duplicate and scope review |

## Candidate pairs with different codes

Compare the physical feature, measurement locations and collection context before treating two codes as equivalent. These 32 pairs cover the first screening pass.

| CEC code and feature                              | SCDOT code and feature                                    | Draft disposition           |
| ------------------------------------------------- | --------------------------------------------------------- | --------------------------- |
| `HYD` · Fire Hydrant · PDF 114                    | `FH` · Fire Hydrant · PDF 121                             | likely equivalent           |
| `WMT` · Water Meter · PDF 114                     | `WM` · Water Meter · PDF 151                              | likely equivalent           |
| `FGP` · Flag Pole · PDF 114                       | `FLAG` · Flag Pole · PDF 121                              | likely equivalent           |
| `TEP` · Telephone Pole · PDF 114                  | `TP` · Telephone Pole · PDF 145                           | likely equivalent           |
| `TMH` · Telephone Manhole · PDF 114               | `MHT` · Man Hole Telephone · PDF 129                      | likely equivalent           |
| `WMH` · Water Manhole · PDF 114                   | `MHW` · Man Hole Water · PDF 129                          | likely equivalent           |
| `EMH` · Electric Manhole · PDF 114                | `MHE` · Man Hole Electric · PDF 128                       | likely equivalent           |
| `GMH` · Gas Manhole · PDF 114                     | `MHG` · Man Hole Gas · PDF 128                            | likely equivalent           |
| `SMH` · Sanitary Manhole · PDF 114                | `MHS` · Man Hole Sewer · PDF 129                          | likely equivalent           |
| `GMT` · Gas Meter · PDF 114                       | `GM` · Gas Meter · PDF 123                                | likely equivalent           |
| `GUP` · Guy Pole · PDF 114                        | `GP` · Guy Pole · PDF 123                                 | likely equivalent           |
| `GUY` · Guy Wire · PDF 114                        | `GW` · Guy Wire · PDF 125                                 | likely equivalent           |
| `ACU` · AC Unit · PDF 114                         | `AC` · Air Conditioner Unit · PDF 108                     | likely equivalent           |
| `OE` · Overhead Electric · PDF 114                | `OH` · Overhead Electric · PDF 131                        | likely equivalent           |
| `OT` · Overhead Telephone · PDF 114               | `OHT` · Overhead Telephone · PDF 132                      | likely equivalent           |
| `CPD` · Cable Pedestal · PDF 114                  | `TPP` · Telephone Pedestal · PDF 145                      | scope or observation review |
| `SCO` · Clean Out · PDF 114                       | `SSC` · Sanitary Sewer Cleanout · PDF 141                 | scope or observation review |
| `EPD` · Electric Pedestal (above grade) · PDF 114 | `EPP` · Electrical Pedestal · PDF 119                     | scope or observation review |
| `LIT` · Light Standard · PDF 114                  | `LP` · Light Pole · PDF 126                               | scope or observation review |
| `TFM` · Transformer · PDF 114                     | `ETB` · Electric Transformer&#92;Box&#92;Marker · PDF 120 | scope or observation review |
| `CU` · Culvert Pipe (Ex. CU1 B 12 CMP) · PDF 114  | `CVL` · Culvert · PDF 116                                 | scope or observation review |
| `GND` · Ground Shot (slope) · PDF 114             | `X` · Spot Shot · PDF 152                                 | scope or observation review |
| `FRB` · Found Rebar (size) · PDF 114              | `IP` · Iron Pin / Property Corner · PDF 126               | scope or observation review |
| `FIR` · Found Iron Pin (size) · PDF 114           | `IP` · Iron Pin / Property Corner · PDF 126               | scope or observation review |
| `FCM` · Found Concrete Monument · PDF 114         | `CMT` · Concrete Monument · PDF 114                       | scope or observation review |
| `GU` · Curb Face/Gutter (Type) · PDF 114          | `CFL` · Curb Face Left · PDF 113                          | scope or observation review |
| `GU` · Curb Face/Gutter (Type) · PDF 114          | `CFR` · Curb Face Right · PDF 113                         | scope or observation review |
| `WLV` · Water Level · PDF 114                     | `ODW` · Observed Date Water · PDF 131                     | scope or observation review |
| `ECP` · Electric Car Parking / Charging · PDF 114 | `EPP` · Electrical Pedestal · PDF 119                     | keep distinct in this pass  |
| `INV` · Pipe Invert (Type/size) · PDF 114         | `P` · Pipe Existing Storm · PDF 133                       | keep distinct in this pass  |
| `SRB` · Set Rebar/Cap · PDF 114                   | `IP` · Iron Pin / Property Corner · PDF 126               | keep distinct in this pass  |
| `WBT` · Water Bottom · PDF 114                    | `ODW` · Observed Date Water · PDF 131                     | keep distinct in this pass  |
