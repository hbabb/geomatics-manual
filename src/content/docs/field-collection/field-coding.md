---
title: Field coding and linework
description: Write point descriptions, collect numbered figures, and use multiple codes on a single observation.
sidebar:
  order: 1
---

Use the [field code index](/reference/feature-indexes/codes/) to identify a feature before coding it. Verify provisional assignments and recorded-only codes against the project coding configuration.

## Point and line descriptions

A point or symbol code ordinarily has three letters. A line code ordinarily has a two-letter base followed by a figure identifier from 1 through 9. For example, use `EG1` and `EG2` for two independent edge-of-gravel figures. The base code shared by both figures is `EG`. Documented exceptions, such as `BM` for a benchmark, appear on the feature page.

Collect and process a figure in increasing point-number order. Use one space between the figure identifier and each linework command. In the example below, the two figures share no observations. One includes a curve and the other remains straight.

```text
EG1 B
EG2 B
EG1 C
EG2
EG1
EG1 T
EG1 E
EG2 E
```

The distance examples use feet. Confirm the drawing units configured for the project before entering a command distance.

See [linework control commands](/reference/linework-commands/) for rectangles, circles, turns and offsets.

## Multiple codes and notes

Separate codes with one space. When an observation uses both a symbol and a line code, put the symbol first. Put each control command after the figure it controls.

```text
EPB UE1 B
BC1 EW1 B
BC1 EW2 B
```

The first observation records an electric pull box where underground electric figure 1 begins. The next two examples each continue curb figure 1 and start a different sidewalk-edge figure at the curb.

Include descriptive notes in the field code text after a space. The 64-character limit covers codes, commands and notes together. Text in a separate description field does not attach to the point in this field-to-finish workflow.

When note text would generate unintended linework, prefix the note with an asterisk for office processing. The multiple-coding examples also describe a hyphen separator for notes. Confirm which separator the project configuration accepts before relying on it.

```text
FRB *5/8" W/CAP
```

## Section and stakeout entries

The section-work listings also contain `FIND` and `FND` for point finding and `STK` for stakeout. `VOID` is a recorded ignore-point entry. These entries have no physical feature definitions. Confirm their handling before using them in a project code configuration.
