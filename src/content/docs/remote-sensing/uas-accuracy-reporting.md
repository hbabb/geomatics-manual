---
title: UAS accuracy reporting
description: Test final aerial mapping products and document accuracy claims.
sidebar:
  order: 5
---

Report accuracy for each product you deliver. Preserve the existing practice of retaining the pre-control and controlled processing solutions and recording ground-control residuals where those solutions can be produced. Keep those residuals separate from independent validation of the final product.

## Reporting by contract edition

Use the calculation and claim guidance below for ASPRS Edition 2, Version 2 (2024). For contracts citing the 2014 edition, follow its §§7.4 and 7.12 and Annex C.7. Under that edition, report VVA as the 95th percentile of the absolute elevation differences at vegetated checkpoints, rather than VVA RMSE. Use the 2014 sample sizes and reporting statements for those contracts. [2014 ASPRS vertical accuracy reporting](https://florida.asprs.org/images/documents/ASPRS_Positional_Accuracy_Standards_Edition1_Version100_November2014.pdf#page=20)

## Test and report the finished product

1. Identify the delivered files, product version, ASPRS edition, target classes, coordinate reference, units and testing method. Compare the finished product to the withheld [checkpoints](/remote-sensing/ground-targets-and-checkpoints/#independent-checkpoints).
2. Record the checkpoint ID, coordinates, survey accuracy, land cover, product position, signed differences and any justified exclusions. Document how elevations were sampled from the delivered surface. Summarize the count, minimum, maximum, mean, median, standard deviation and RMSE for the applicable tests. Inspect spatial patterns before treating an isolated discrepancy as an outlier.
3. Report the product-fit and checkpoint-survey components of error separately. Combine them in quadrature for the applicable horizontal and vertical product RMSE, following §7.12. For example, a vertical fit of 8 cm RMSE and checkpoint survey accuracy of 3 cm RMSE give a product vertical RMSE of about 8.54 cm. Report separate NVA and VVA results when both are tested. Use the horizontal and vertical product RMSE values to compute the 3D RMSE where specified.
4. Compare the product results with the agreed acceptance criteria. Under Edition 2, report VVA as found unless the contract supplies a VVA threshold. Delineate and disclose low-confidence elevation areas, including coverage gaps or areas where vegetation restricts ground observations.
5. Retain the accuracy report, control and checkpoint survey records, processing reports, low-confidence mapping and the corresponding deliverables. Include the edition, applicable accuracy class and measured results in the delivered metadata. Use centimeters for the ASPRS class and results.

## Choose the reporting claim

| Evidence                                                                                                 | Report                                                                                                                                             |
| -------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------- |
| Adequate independent sample and applicable accuracy criteria met                                         | Use the tested-to-meet statement for the applicable class and report the measured RMSE.                                                            |
| Fewer than 30 independent checkpoints for an applicable test                                             | Use the reduced-sample statement in §7.16.1. Include the actual count and measured result. Use its production-class language only where justified. |
| Independent testing was not performed and a documented, repeatable production process supports the class | Use the produced-to-meet statement in §7.16.2. Identify the supported class as a production claim.                                                 |
| Result exceeds the agreed limit or evidence is insufficient                                              | Report what was measured and the limitation. Resolve with the project manager before issuing an acceptance claim.                                  |

Use the applicable statement from the standard. Edition 2 reports positional accuracy in RMSE. Keep any separately required contract metrics identifiable by their own specification. See §§7.7–7.8, 7.12, 7.16 and Appendix C. [ASPRS positional accuracy standards](https://asprs.org/Main/Main/Standards/Positional-Accuracy-Standards.aspx)
