# Asset register

These group records locate material for individual asset review. Filenames, attribution notices, edits and technical approvals must be recorded on individual entries before an image is added. The individual entries below record extracted candidates and their review status.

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

## Extracted illustration candidates

All seven candidates are held outside the app and production image pending individual technical approval. No illustration was redrawn or altered.

| ID | Filename | Destination | Source | Printed page | Review and attribution |
| --- | --- | --- | --- | --- | --- |
| CEC-A04-01 | `traverse-closure-source.jpg` | Traverse calculations | CEC §4.9, PDF 25, object 213 | 20 | Original embedded JPEG. Source credit is the CEC Survey Manual. Technical approval pending. |
| CEC-A06-01 | `peg-test-source.jpg` | Peg testing | CEC §4.13, PDF 32, object 250 | 27 | Original embedded JPEG. Source credit is the CEC Survey Manual. Technical approval pending. |
| CEC-A08-01 | `uas-prefabricated-target-source.jpg` | Ground targets and checkpoints | CEC §5.5, PDF 36, object 268 | 31 | Original embedded JPEG. The source page shows no individual credit for this photograph. The reviewed asset records do not identify the photographer or establish image-specific reuse rights. The owner's general publication authorization is recorded in REV-001. Confirm whether it covers this photograph and obtain any required attribution. Technical approval pending. |
| CEC-A09-01 | `gps-primary-building-corner-source.png` | GPS offsets and building corners | CEC §7.1, PDF 43, object 296 | 38 | Original embedded diagram extracted as PNG. Source credit is the CEC Survey Manual. Technical approval pending. |
| CEC-A09-02 | `gps-secondary-building-corner-two-offsets-source.png` | GPS offsets and building corners | CEC §7.1, PDF 44, object 300 | 39 | Original embedded diagram extracted as PNG. Source credit is the CEC Survey Manual. Technical approval pending. |
| CEC-A09-03 | `gps-secondary-building-corner-inline-source.png` | GPS offsets and building corners | CEC §7.1, PDF 44, object 301 | 39 | Original embedded diagram extracted as PNG. Source credit is the CEC Survey Manual. Technical approval pending. |
| CEC-A09-04 | `gps-offset-around-canopy-source.png` | GPS offsets and building corners | CEC §7.1, PDF 45, object 305 | 40 | Original embedded diagram extracted as PNG. Source credit is the CEC Survey Manual. Technical approval pending. |

See REV-032 in the [review register](review-register.md) for the approvals and target-photograph attribution. The remaining Chapter 5 site imagery and accuracy report excerpt require identification and third-party attribution review. The Chapter 6 equipment procedures have no embedded technical illustrations apart from the manual header.

## Authored feature diagrams

These diagrams illustrate observation locations using new schematic artwork. Each location was checked against the individual feature instruction. The artwork carries no scale or inferred dimensions.

| Asset | Feature | Source locator | Measurement location |
| --- | --- | --- | --- |
| `fire-hydrant.svg` | Fire hydrant | SCDOT §5.06 FH, PDF and printed page 121 | Point on the hydrant closest to the road centerline |
| `edge-of-pavement.svg` | Edge of pavement | SCDOT §5.06 EP, PDF and printed page 119 | Series of points on the pavement edge |
| `toe-of-slope.svg` | Toe of slope | SCDOT §5.06 BS, PDF and printed page 111 | Series of points along the lower grade break |
| `manhole-center.svg` | Storm, electric, gas, sanitary, telephone, water and unknown utility manholes | SCDOT §5.06 MHD, MHE, MHG (PDF and printed page 128), MHS, MHT, MHU, MHW (PDF and printed page 129) | Center of each manhole |
| `ground-light.svg` | Ground light | SCDOT §5.06 FLT, PDF and printed page 121 | Center of the ground light |

The feature illustrations are original schematic SVGs. Each of the 269 assigned field-code pages references its asset, alt text, caption and evidence in the corresponding `src/content/features/` Markdown file. That frontmatter records the file-to-feature provenance, including when an original drawing uses a shared view. Images with an observation point or line use a source that identifies that location. Identification views depict the physical feature or measurement context when the code table supplies no precise shot location. The application presents the drawings for team feedback.

The `beehive-square-grate.svg` identification view depicts a raised square grate. Its physical form was checked against the [square beehive grate detail](https://agendalink.fortbendcountytx.gov/docs/2018/CCTR/20180724_3080/31577_2018-20673.pdf#page=24).

## SCDOT field photo and drawing crops

These assets reproduce individual feature illustrations from SCDOT §5.06. PDF page and printed page numbers coincide for each crop. The crops preserve the original observation annotations and omit the page headers, footers and unrelated content. The selected figure crops have no separate credit line on the feature entry. Manual reuse authorization is tracked under REV-001. The codes in the last column are the app codes for the feature pages using each crop. Each figure's alt text, measurement caption and source locator are maintained on its feature record. The team can review collection applicability in the app.

| Image | PDF and printed page | App field codes |
| --- | --- | --- |
| `field-measurement-108-1.webp` | 108 | ACU |
| `field-measurement-108-3.webp` | 108 | BD, BDC, BDCDR |
| `field-measurement-111-1.webp` | 111 | BS |
| `field-measurement-111-2.webp` | 111 | EW |
| `field-measurement-112-1.webp` | 112 | CBN |
| `field-measurement-112-2.webp` | 112 | CBN |
| `field-measurement-112-3.webp` | 112 | CBN |
| `field-measurement-112-4.webp` | 112 | CBN |
| `field-measurement-112-5.webp` | 112 | CBN |
| `field-measurement-113-1.webp` | 113 | CM |
| `field-measurement-113-2.webp` | 113 | GU |
| `field-measurement-113-4.webp` | 113 | CL |
| `field-measurement-114-2.webp` | 114 | FCM |
| `field-measurement-114-3.webp` | 114 | BO |
| `field-measurement-115-1.webp` | 115 | CP |
| `field-measurement-117-1.webp` | 117 | EC, ED |
| `field-measurement-119-2.webp` | 119 | EA, EP |
| `field-measurement-119-3.webp` | 119 | EPD |
| `field-measurement-121-1.webp` | 121 | HYD |
| `field-measurement-121-2.webp` | 121 | FGP |
| `field-measurement-121-3.webp` | 121 | GLT |
| `field-measurement-122-1.webp` | 122 | UF |
| `field-measurement-122-3.webp` | 122 | UG |
| `field-measurement-123-2.webp` | 123 | GMT |
| `field-measurement-123-3.webp` | 123 | GUP |
| `field-measurement-124-1.webp` | 124 | GR |
| `field-measurement-124-3.webp` | 124 | GBX |
| `field-measurement-125-1.webp` | 125 | GUY |
| `field-measurement-125-2.webp` | 125 | HE |
| `field-measurement-125-3.webp` | 125 | HW |
| `field-measurement-126-2.webp` | 126 | IVL |
| `field-measurement-126-4.webp` | 126 | LIT |
| `field-measurement-128-2.webp` | 128 | DMH |
| `field-measurement-128-3.webp` | 128 | EMH |
| `field-measurement-128-4.webp` | 128 | GMH |
| `field-measurement-129-1.webp` | 129 | SMH |
| `field-measurement-129-2.webp` | 129 | TMH |
| `field-measurement-129-3.webp` | 129 | UMH |
| `field-measurement-129-4.webp` | 129 | WMH |
| `field-measurement-130-2.webp` | 130 | MI |
| `field-measurement-130-3.webp` | 130 | MIP |
| `field-measurement-131-3.webp` | 131 | OE |
| `field-measurement-132-1.webp` | 132 | OT |
| `field-measurement-134-1.webp` | 134 | PCC |
| `field-measurement-135-1.webp` | 135 | POC |
| `field-measurement-135-3.webp` | 135 | POT |
| `field-measurement-135-4.webp` | 135 | PWP |
| `field-measurement-137-1.webp` | 137 | RR |
| `field-measurement-137-2.webp` | 137 | RRM |
| `field-measurement-137-3.webp` | 137 | RRS |
| `field-measurement-138-1.webp` | 138 | RRX |
| `field-measurement-138-2.webp` | 138 | RSB |
| `field-measurement-138-3.webp` | 138 | FRW |
| `field-measurement-139-1.webp` | 139 | BSH |
| `field-measurement-139-2.webp` | 139 | SAT |
| `field-measurement-140-1.webp` | 140 | SI |
| `field-measurement-140-2.webp` | 140 | SGN |
| `field-measurement-140-3.webp` | 140 | SPG |
| `field-measurement-140-4.webp` | 140 | SPH |
| `field-measurement-141-3.webp` | 141 | SCO |
| `field-measurement-142-1.webp` | 142 | SP |
| `field-measurement-144-1.webp` | 144 | BC |
| `field-measurement-144-3.webp` | 144 | RCB |
| `field-measurement-145-1.webp` | 145 | WD |
| `field-measurement-145-2.webp` | 145 | TEP |
| `field-measurement-145-3.webp` | 145 | TPD |
| `field-measurement-146-1.webp` | 146 | TS |
| `field-measurement-146-2.webp` | 146 | RPL |
| `field-measurement-146-3.webp` | 146 | CPD |
| `field-measurement-147-1.webp` | 147 | UT |
| `field-measurement-149-1.webp` | 149 | BW |
| `field-measurement-149-2.webp` | 149 | WA |
| `field-measurement-149-3.webp` | 149 | WWL |
| `field-measurement-149-4.webp` | 149 | WT |
| `field-measurement-151-1.webp` | 151 | WMT |
| `field-measurement-151-2.webp` | 151 | MWC |
| `field-measurement-151-3.webp` | 151 | TW |
| `field-measurement-152-1.webp` | 152 | WBX |
| `field-measurement-152-3.webp` | 152 | GND |

## Procedure and form conversion

The authored `stream-five-point-section.svg` accompanies Topographic surveys. It is a schematic of the five observation positions in CEC §9.12 (PDF 59, printed 54). Its labels and observation sequence were checked against the paragraph. It carries no dimensions and does not reproduce the original dimensional drawings on PDF 62–66. The app preview can be used for professional review. The original sketches, reports and diagrams are tracked under REV-048. The 12 Attachment A form and checklist templates were converted into printable tables. The consolidated fieldwork form credits Donald G. Groesser, PLS, March 2020, in the supplied source.

The following extracted assets were visually checked against the rendered pages for retained labels and geometry. Crops omit the original headers, footers and branded title blocks. Peer technical applicability review is open. The agency figure captions listed below show no separate asset credit. See REV-001 for manual reuse authorization.

| Asset | Source | PDF page | Printed page or exhibit | App page |
| --- | --- | --- | --- | --- |
| stream-standard-sections.webp | CEC Survey Manual | 62 | 57 | Topographic surveys |
| round-box-culvert-and-bridge.webp | CEC Survey Manual | 63 | 58 | Drainage structures and inverts |
| complex-channel-and-culvert.webp | CEC Survey Manual | 64 | 59 | Drainage structures and inverts |
| wingwall-locations.webp | CEC Survey Manual | 65 | 60 | Drainage structures and inverts |
| wingwall-headwall.webp | CEC Survey Manual | 66 | 61 | Drainage structures and inverts |
| stake-hub-cut-sheet.webp | CEC Survey Manual | 74 | 69 | Stake marking |
| stake-hub-grade.webp | CEC Survey Manual | 75 | 70 | Stake marking |
| stake-lath-grade.webp | CEC Survey Manual | 76 | 71 | Stake marking |
| curb-inlet-staking.webp | CEC Survey Manual | 77 | 72 | Stake marking |
| fire-hydrant-staking.webp | CEC Survey Manual | 78 | 73 | Stake marking |
| roadway-breaklines-section.webp | SCDOT Preconstruction Survey Manual, Figure 35 | 74 | 74 | Roadway and drainage collection |
| narrow-outfall-section.webp | SCDOT Preconstruction Survey Manual, Figure 41 | 77 | 77 | Roadway and drainage collection |
| narrow-outfall-photo.webp | SCDOT Preconstruction Survey Manual, Figure 42 | 77 | 77 | Roadway and drainage collection |
| wide-outfall-section.webp | SCDOT Preconstruction Survey Manual, Figure 43 | 78 | 78 | Roadway and drainage collection |
| wide-outfall-photo.webp | SCDOT Preconstruction Survey Manual, Figure 44 | 78 | 78 | Roadway and drainage collection |
| linework-exhibit-1.webp | CEC field coding memo | 129 | Exhibit 1 | Illustrated linework examples |
| linework-exhibit-2.webp | CEC field coding memo | 130 | Exhibit 2 | Illustrated linework examples |
| linework-exhibit-3.webp | CEC field coding memo | 131 | Exhibit 3 | Illustrated linework examples |
| linework-exhibit-4.webp | CEC field coding memo | 132 | Exhibit 4 | Illustrated linework examples |
| linework-exhibit-5.webp | CEC field coding memo | 133 | Exhibit 5 | Illustrated linework examples |
| linework-exhibit-6.webp | CEC field coding memo | 134 | Exhibit 6 | Illustrated linework examples |
| linework-exhibit-7.webp | CEC field coding memo | 135 | Exhibit 7 | Illustrated linework examples |
| linework-exhibit-9.webp | CEC field coding memo | 137 | Exhibit 9 | Illustrated linework examples |
| found-rebar-description.svg | CEC field coding memo | 136 | Exhibit 8 | Illustrated linework examples; redrawn point example with the identification stamp omitted |
| building-field-sketch.webp | CEC Survey Manual | 61 | 56 | Topographic surveys. Cropped off project title, number and author. Removed the building address from the sketch. |
| stakeout-tolerance-report.webp | CEC Survey Manual | 72 | 67 | Construction staking. Removed project name and creation date. Retained shown measurements and settings. |
| staking-field-notes.webp | CEC Survey Manual | 73 | 68 | Construction staking. Rotated the field spread. Masked project file identifiers and identifying header entries. |
| pipeline-staking-detail.webp | CEC Survey Manual | 83 | 78 | Oil and gas pipeline surveys. Cropped to the drawing and rotated. No separate asset credit or project title is visible. |
