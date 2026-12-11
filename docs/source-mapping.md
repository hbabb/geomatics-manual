# Proposed source mapping

Paths are proposed Starlight documentation groups. The subject-level map records the proposed scope. The draft page map below records the pages currently available in the app.

| Source | Sections and physical pages | Proposed destination |
| --- | --- | --- |
| CEC | Front matter, 1–5 | `introduction/` and source inventory |
| CEC | §§1–3, 6–12 | `standards/`, `office/` |
| CEC | §4, 13–32 | `control/`, `equipment/` |
| CEC | §5, 33–39 | `remote-sensing/` |
| CEC | §§6–7, 40–46 | `equipment/` |
| CEC | §§8–9, 47–66 | `procedures/`, `field-collection/`, `remote-sensing/` |
| CEC | §§10–11, 67–84 | `procedures/`, `quality/` |
| CEC | §§12–13, 85–89 | `office/`, `quality/`, `reference/` |
| CEC | Attachment A, 90–112 | `checklists/`; missing items tracked in inventory |
| CEC | Attachment B, 113–117 | `features/`, coding data, `reference/` |
| CEC | Equipment policy, 118–125 | `equipment/`, `quality/` |
| CEC | Coding memo and exhibits, 126–137 | `field-collection/`, coding data, `reference/` |
| CEC | Civil 3D guides, 138–141 | `software/` |
| SCDOT | Front matter and §1, 1–11 | Source acknowledgments and safety review |
| SCDOT | §§2–3, 12–40 | `remote-sensing/` supplementary reference |
| SCDOT | §4, 41–100 | `control/`, `procedures/`, `quality/`, `office/` supplementary reference |
| SCDOT | §§5.01–5.07, 101–155 | `field-collection/`, `features/`, agency coding data |
| SCDOT | Appendices A–I, 156–191 | Supplementary candidates for `checklists/`, `control/`, `reference/` and illustrations |
| SCDOT | Back matter, 192–210 | `reference/` and citation verification |

Expand each range into subsection, table, illustration and form records as page-level verification proceeds. Record shared-page boundaries where a page contains the end of one section and the start of another.

Use the [numbered subsection locator](subsection-locator.md) for physical and printed heading starts within these ranges. Use the [asset register](asset-register.md) and [SCDOT figure locator](scdot-figure-locator.md) when attaching individual source references to migrated content.

## Published draft pages

| Source | PDF pages | Printed pages | Draft destination | Status |
| --- | --- | --- | --- | --- |
| CEC §1 | 6–8 | 1–3 | `standards/project-folder-structure.mdx` | Published draft, organizational review open |
| CEC §§2.1–2.7 | 9–10 | 4–5 | `standards/file-and-drawing-naming.md` | Published draft, source point ranges conflict |
| CEC §§3.1–3.2 | 11–12 | 6–7 | `procedures/general-field-procedures.md` | Published draft, organizational and safety review open |
| CEC §3.3 | 12 | 7 | `office/field-documentation-and-downloads.md` | Published draft, internal application review open |
| CEC §4.1 | 13 | 8 | `control/general-control-requirements.md` | Published draft, threshold overlap and units require review |
| CEC §4.2 | 14–15 | 9–10 | `control/gps-control-planning.md` | Published draft, historical datum and observation guidance require review |
| CEC §§4.3–4.4 | 15–17 | 10–12 | `control/post-processed-and-published-control.md` | Published draft, diagram and processing references need review |
| CEC §§4.5–4.7 | 17–19 | 12–14 | `control/rtk-and-network-control.md` | Published draft, observation requirements retained for review |
| CEC §4.8 | 19–24 | 14–19 | `control/conventional-traverse.md` | Published draft, notes and report assets pending |
| CEC §§4.9–4.10 | 24–26 | 19–21 | `control/traverse-calculations.md` | Published draft, source sketch and notation review open |
| CEC §4.11 | 27–31 | 22–26 | `control/differential-leveling.md` | Published draft, scanned notes pending |
| CEC §§4.12–4.13 | 32 | 27 | `control/peg-testing.md` | Published draft, embedded sketch pending technical approval |
| CEC §§5.1–5.3 | 33–35 | 28–30 | `remote-sensing/uas-survey-control.md` | Published draft, accuracy citation review open |
| CEC §§5.3, 5.5–5.6 | 33–39 | 28–34 | `remote-sensing/ground-targets-and-checkpoints.md` | Published draft, target photo and site imagery pending review |
| CEC §5.4 | 36 | 31 | `remote-sensing/uas-accuracy-reporting.md` | Published draft, historical reporting reference |
| CEC §6.1 | 40 | 35 | `equipment/total-station-field-procedures.md` | Published draft, prism and loop exception review open |
| CEC §§6.2–6.3 | 40–41 | 35–36 | `equipment/instrument-calibration.md` | Published draft, equipment and organizational review open |
| CEC §§7.1–7.2 | 42–46 | 37–41 | `equipment/gps-field-observations.md` | Published draft, confidence and equipment review open |
| CEC §7.1 items 4–6 | 43–45 | 38–40 | `equipment/gps-offsets.md` | Published draft, four source diagrams pending technical approval |

The UAS accuracy reporting page clarifies the metadata selection criteria using §7.12, notes 4–5, of the [2014 positional accuracy standard](https://florida.asprs.org/images/documents/ASPRS_Positional_Accuracy_Standards_Edition1_Version100_November2014.pdf#page=9) (PDF page 9, printed page A9). The metadata requirements remain unverified under [REV-025](review-register.md#rev-025), even when the project confirms that the 2014 edition applies.

The UAS control page distinguishes independent checkpoints from aerial triangulation control using §§7.8–7.9 of the [2014 positional accuracy standard](https://florida.asprs.org/images/documents/ASPRS_Positional_Accuracy_Standards_Edition1_Version100_November2014.pdf#page=8). The static network page distinguishes the baseline observation minimum from static-only submission requirements in the [NGS OPUS Projects user guide, §2](https://geodesy.noaa.gov/OPUS-Projects/user_guide/section2.html).

## Field code and linework citations

| Manual material | Original section | PDF pages | Printed page locator |
| --- | --- | --- | --- |
| Point descriptions, symbol-first rules, 64-character limit and asterisk escape | CEC field coding memorandum revised March 10, 2023 | 126 | Memorandum first page |
| Figure identifiers 1–9 and line and curve commands | CEC field coding memorandum and exhibits 1 and 3 | 127, 129, 131 | Memorandum 2 and exhibit numbers 1 and 3 |
| Multiple codes and the hyphen separator | CEC exhibits 2 and 6 | 130, 134 | Exhibit numbers 2 and 6 |
| Circle radius and observation sequence | CEC exhibit 4 | 132 | Exhibit number 4 |
| Rectangle plane, appended width and closing a figure | CEC field coding memorandum and exhibit 5 | 127–128, 133 | Memorandum 2–3 and exhibit number 5 |
| Extend, signed turn distances and combined commands | CEC field coding memorandum and exhibit 7 | 128, 135 | Memorandum 3 and exhibit number 7 |
| Found rebar note and escape example | CEC exhibit 8 | 136 | Exhibit number 8 |
| Horizontal and vertical offsets and offset termination | CEC field coding memorandum and exhibit 9 | 127, 137 | Memorandum 2 and exhibit number 9 |
| Section-work codes and specialized restoration codes | CEC alphabetical and description-sorted feature tables | 114, 116 | Unnumbered code sheets |
| Ignore-point entry | SCDOT §5.06 | 107, 148 | 107, 148 |
