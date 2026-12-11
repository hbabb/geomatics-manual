# Asset register

These group records locate material for individual asset review. Filenames, attribution notices, edits and technical approvals must be recorded on individual entries before an image is added. Reuse authorization is pending for every group.

| Group | Source and PDF pages | Material | Candidate destination |
| --- | --- | --- | --- |
| CEC control | CEC §4, 19–32 | Field notes, reports, calculation examples and leveling graphics | Survey control |
| CEC aerial | CEC §5, 33–39 | Target and photo-identifiable location examples | Remote sensing |
| CEC topographic | CEC §§7–9, 42–66 | Offset, boundary and topographic examples, sketches and notes | Equipment and survey procedures |
| CEC staking | CEC §§10–11, 67–84 | Stakes, structure details, field notes and project examples | Construction staking |
| CEC coding | CEC memo exhibits, 129–137 | Nine linework exhibits | Field collection |
| CEC software | CEC guides, 138–141 | Civil 3D workflow screenshots | Software workflows |
| SCDOT mapping and fieldwork | SCDOT §§2–4, 12–100 | Aerial and mobile mapping, control and field survey illustrations | Remote sensing, control and survey procedures |
| SCDOT feature collection | SCDOT §5.06, 108–152 | Individual feature diagrams and photographs | Illustrated feature guide |
| SCDOT appendices | SCDOT appendices A–I, 156–191 | Forms, culvert and curb figures, statistical and leveling examples | Procedures, control, forms and reference |

Use SVG for reproducible line drawings after verifying geometry, measurement locations, dimensions and labels. Preserve authorized raster assets when the original image is necessary. Record redactions and applicable third-party credit lines, including assets credited in SCDOT figure captions. Keep pending images out of distributable builds.

## CEC rendered-page screening

Each row identifies a page or group of related pages with material to verify at full resolution. All are pending authorization and technical review.

| ID | PDF pages | Visible material | Candidate treatment |
| --- | --- | --- | --- |
| CEC-A01 | 10 | Drawing naming tables | Structured Markdown tables |
| CEC-A02 | 15 | Post-processed control sketch | SVG after geometry review |
| CEC-A03 | 21–24 | Traverse notes and mean-angle report sheets | Authorized rasters with identifying details reviewed |
| CEC-A04 | 25–26 | Traverse calculation sketch, angle example and worked calculations | SVG or typeset equations with independent verification |
| CEC-A05 | 28–31 | Leveling closure requirements and scanned field-book sheets | Markdown table and authorized rasters |
| CEC-A06 | 32 | Peg-test drawing | SVG after measurement and label verification |
| CEC-A07 | 33–36 | Flight-area examples, aerial imagery, accuracy reference and target illustration | Screen third-party credits before choosing SVG or raster |
| CEC-A08 | 37–39 | Target photographs and aerial photo-identifiable examples | Authorized rasters with project information reviewed |
| CEC-A09 | 43–45 | Building and obstruction offset diagrams | SVG after checking observation positions |
| CEC-A10 | 60–61 | Site and building field sketches | Authorized rasters with project information reviewed |
| CEC-A11 | 62–66 | Stream, culvert, bridge, wingwall and headwall sections | SVG after dimension and annotation checks |
| CEC-A12 | 72–73 | Stakeout report and field-note example | Authorized rasters with project information reviewed |
| CEC-A13 | 74–76 | Lath and hub marking illustrations | SVG after checking labels and layout |
| CEC-A14 | 77–78 | Curb inlet and fire hydrant staking illustrations | SVG after checking positions, dimensions and relationships |
| CEC-A15 | 83 | Pipeline project sketch | Screen client and project details before choosing treatment |
| CEC-A16 | 91–112 | Twelve form and checklist groups | Printable markup after verifying fields and sign-offs |
| CEC-A17 | 114–117 | Three feature-table views and conversion reference | Validated source data and Markdown |
| CEC-E01 | 129 | Line and curve exhibit | SVG after checking sequence and point relationships |
| CEC-E02 | 130 | Multiple coding exhibit | SVG after checking shared observations |
| CEC-E03 | 131 | Island line and curve exhibit | SVG after checking independent figures and closure |
| CEC-E04 | 132 | Circle exhibit | SVG after checking observation variants |
| CEC-E05 | 133 | Rectangle and closure exhibit | SVG after checking observed and computed points |
| CEC-E06 | 134 | Additional multiple coding exhibit | SVG after checking observation and code relationships |
| CEC-E07 | 135 | Extend and turn-by-distance exhibit | SVG after checking command order and dimensions |
| CEC-E08 | 136 | Found monument exhibit | SVG after checking observation notation |
| CEC-E09 | 137 | Horizontal and vertical offset exhibit | SVG after checking offsets, dimensions and transitions |
| CEC-A18 | 138–139 | Civil 3D user settings screenshots | Authorized rasters with internal paths and settings reviewed |

The [SCDOT numbered figure locator](scdot-figure-locator.md) identifies an additional 115 numbered captions by physical page. SCDOT diagrams and annotated photographs in §5.06 also appear without figure numbers. They must be accounted for by page and feature before migration.
