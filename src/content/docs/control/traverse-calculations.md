---
title: Traverse calculations and European angles
description: Field closure checks and the CEC worked example for reducing direct and reverse readings.
sidebar:
  order: 6
---

## Field closure

Use the data collector traverse routine when available. Review closure and identify observations to repeat before leaving. For legacy hard-note work, average angles before leaving the site or immediately after the traverse. Average measured distances and use available coordinate distances as checks.

Use interior angles for a closed loop. The handwritten example on PDF page 25 compares the measured sum against 360° for a four-point traverse. The nearby shorthand leaves grouping implicit. See [REV-024](/team-review/review-register/#rev-024) before applying the notation to other loop sizes.

![Source sketch of a four-sided traverse with four interior angle readings. The measured sum is 359° 59′ 55″ and the difference from the target sum is 5 arcseconds.](../../../assets/images/traverse-closure-source.jpg)

_CEC Survey Manual, §4.9, PDF page 25 (printed page 20). Original embedded example, pending technical review._

The text also gives a separate example of eight arcseconds of angular closure across four angles, equivalent to two arcseconds per angle. It describes an expected instrument capability of averaged angles within 5 to 10 arcseconds or better per setup. When angular error exceeds the applicable tolerance, re-observe angles until the cause is identified.

## European angle example

1. Set up at traverse point 201 and set zero on backsight 202.
2. Turn right to point 200 and record the direct reading.
3. Plunge the telescope and turn back to point 200. Record that reading.
4. Turn right to 202 and record the backsight reading.
5. Subtract the reverse backsight reading from the reverse foresight reading. Add 360° if the difference is negative.
6. Average the resulting difference and the direct reading.

| Quantity          | Example      |
| ----------------- | ------------ |
| Reverse foresight | 262° 51′ 20″ |
| Reverse backsight | 180° 00′ 02″ |
| Difference        | 82° 51′ 18″  |
| Direct reading    | 82° 51′ 20″  |
| Sum               | 165° 42′ 38″ |
| Average           | 82° 51′ 19″  |

The doubling procedure in §4.9 cites §4.10, which presents the European calculation. See [REV-024](/team-review/review-register/#rev-024) for that reference mismatch. The worked example leaves readings that straddle 0° unspecified. See [REV-029](/team-review/review-register/#rev-029) before applying the averaging step in that case.

## Source

CEC Survey Manual, §§4.9–4.10, PDF pages 24–26 (printed pages 19–21).
