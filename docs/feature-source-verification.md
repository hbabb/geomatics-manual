# Feature source verification

The counts below describe entries in the supplied PDFs. A printed row, a distinct code string and a canonical physical feature are different units. No canonical assignments were approved in this pass.

## CEC

| Location                                                        | Inventory result                                                                                                                                                                                                                                               |
| --------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| PDF 114 and 116, main alpha and description views               | Each contains 282 rows and 280 distinct code strings in the four main columns. The extracted code, description and legacy values agree across the two views. Two code strings qualify for review because each appears in two rows.                             |
| PDF 114 and 116, section-work and ecosystem restoration columns | Each shows 24 paired section-work entries and 39 ecosystem restoration entries. Across these columns and the main table there are 327 distinct strings in the primary code columns. That count excludes the parallel section-work codes and linework commands. |
| PDF 114–116, legacy numeric coverage                            | The alpha and description views contain 252 legacy mappings. The numeric-sorted view contains 247. The five missing numeric-view mappings are in the vegetation group, which is split across columns in the alpha view.                                        |
| PDF 126–128, coding memorandum                                  | Twelve listed command assignments. The line identifier bounds are documented on PDF 127. The two-side walkway example on the same page repeats a single line identifier, so use the exhibit and collection context to confirm the intended sequence.           |
| PDF 129–137, exhibits                                           | Nine exhibits. Keep the memo and exhibit evidence separate when the text extraction drops individual observations or drawing annotations.                                                                                                                      |

Use the individual source rows and the legacy-sorted view to verify legacy values before migration. The electric pull box is an example where the source value differs from the illustrative value in the implementation specification. See the [review register](review-register.md) for how to handle conflicts and exceptions.

## SCDOT

| Location                                       | Inventory result                                                                                                                                                                                                                                                             |
| ---------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| PDF 106–107, §5.06 summary                     | 170 distinct codes, classified in the table as 86 point and 84 line entries.                                                                                                                                                                                                 |
| PDF 108–152, §5.06 individual details          | All 170 summary codes occur in the detailed entries. Four detail entries differ from the summary's point or line classification. Two additional entries use unexpected wording in the line field, with line geometry supported by the accompanying descriptions and visuals. |
| PDF 153, grouped feature and linking reference | A separate repeat view includes linking commands and repeats some codes with grouped descriptions. The 170-code total comes from the two-page summary, verified against the detail and DTM lists.                                                                            |
| PDF 154–155, §5.07 suggested DTM summary       | The same 170 codes appear, with 49 entries marked DTM. Comparing those marks with the individual detail identifies six direct inclusion discrepancies and one conditional detail entry summarized without the condition.                                                     |

Keep both the individual and summary evidence. A DTM mark describes the applicable SCDOT source location. The baseline needs its own reviewed classification. Preserve measurement-location evidence independently of a code assignment.

## Shared code screening

Of the 280 main CEC code strings and the 170 SCDOT summary strings, 36 are identical. The first-pass comparison yielded 19 different meanings, eight likely equivalents and nine cases requiring focused review of scope, geometry, measurement location or a repeated code. The likely equivalents remain candidates. A separate local shortlist records 32 candidate pairs with different code strings, including cases that should remain distinct. This shortlist does not cover all possible equivalents.

The [discrepancy and candidate comparison tables](feature-code-discrepancies.md) record this analysis. The underlying extraction worksheets remain working material. Use the cited physical PDF pages to verify any proposed disposition.

## Reconciliation order

1. Resolve duplicate CEC meanings and reconcile the main, section-work and ecosystem restoration contexts. Confirm any historical aliases and exceptions.
2. Resolve or retain review issues for the SCDOT geometry and DTM differences. Keep both source locations with an unresolved mapping.
3. Compare descriptions, measurements and illustration evidence for differently coded features. Assign stable physical identifiers only after the comparison.
4. Migrate verified, authorized code and illustration data into the [feature library](feature-code-crosswalk.md). Verify adopted assignments and source-specific classifications against the feature and mapping records, and track unresolved decisions in the [technical review register](review-register.md).

## Field-code release coverage

The repository contains 462 physical feature records, 332 baseline mapping records and 169 supplementary mapping records. The baseline has 269 assigned codes, including seven provisional assignments, and 63 records with unresolved assignments. The supplementary mapping records 29 equivalent matches with an assigned baseline meaning. The repository mapping preserves 252 historical numeric codes for traceability.

The 282 main table rows, 24 section-work rows and 39 restoration rows were checked against the stored labels, code occurrences and numeric mappings. `FIND` and `FND` denote point finding, and `STK` denotes stakeout. These section-work entries do not identify physical features. The supplementary source's 170 entries are covered by 169 feature mappings and the `VOID` ignore-point instruction. The §5.07 classifications are evidence for the reference mapping only. No baseline DTM classification was inferred from them.

The field-to-finish reference covers the twelve linework control letters and the feature-code escape. The nine exhibits were checked for examples and ordering. The app shows all 269 assigned field codes in one list, including seven assignments that are provisional in the repository records. Unresolved codes, reference-only assignments and historical numeric mappings remain in the repository. Each published feature page has an illustration. See the [asset register](asset-register.md) for how measurement diagrams and identification views are recorded.
