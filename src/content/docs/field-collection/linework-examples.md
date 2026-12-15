---
title: Illustrated linework examples
description: Observation sequences for numbered figures, curves, shared points, offsets and field notes.
sidebar:
  order: 2
---

Read the point numbers in observation order. Use the [command reference](/reference/linework-commands/) for syntax and the [field code index](/reference/feature-indexes/codes/) for current feature descriptions. The drawings preserve the example descriptions as recorded.

## Straight lines and curves

Start and end each figure using its own identifier. The curb and gutter example begins with points 6477 and 6478. The numbered figure transcripts retain the labels and commands in the drawings. At point 6484, one observation continues the curb figure and begins sidewalk figure 1. Point 6485 begins sidewalk figure 2.

![Numbered curb, gutter and sidewalk figures with beginning, curve and ending observations.](../../../assets/images/procedures/linework-exhibit-1.webp)

Curb, gutter and two sidewalk edges.

```text
6477  GU1 B
6478  BC1 B
6479  GU1 C
6480  BC1 C
6481  BC1
6482  GU1
6483  GU1
6484  BC1 EW1 B
6485  BC1 EW2 B
6486  GU1
6487  GU1
6488  BC1
6489  BC1
6490  GU1
6491  GU1 T
6492  BC1 T
6493  EW1
6494  EW2
6495  EW2
6496  EW1
6497  BC1 E
6498  GU1 E
```

The drawing stops showing the sidewalk figures at points 6495 and 6496 without end commands. These are historical callouts. If those are the final observations in the field, use the field descriptions below to end the corresponding figures.

```text
6495  EW2 E
6496  EW1 E
```

A closed island can start at different observed points. The two examples use separate curb and gutter figures and preserve the starts, curve transitions and ends in observation order.

![Two curb and gutter island examples with different starting observations.](../../../assets/images/procedures/linework-exhibit-3.webp)

Two alternative island traversals, in point-number order within each island.

```text
Left island                Right island
5935  GU1 B                5833  BC1 B C
5936  BC1 B                5834  GU1 B C
5937  BC1 C                5835  GU1
5938  GU1 C                5836  BC1
5939  GU1                  5837  BC1 T
5940  BC1                  5838  GU1 T
5941  GU1 T                5839  GU1 C
5942  BC1 T                5840  BC1 C
5943  GU1 C                5841  BC1
5944  BC1 C                5842  GU1
5945  BC1                  5843  GU1 T
5946  GU1                  5844  BC1 T
5947  GU1 T                5845  BC1 C
5948  BC1 T                5846  GU1 C
5949  BC1 C                5847  GU1
5950  GU1 C                5848  BC1
5951  GU1                  5849  BC1 T
5952  BC1                  5850  GU1 T
5953  BC1 T                5851  GU1 C
5954  GU1 T                5852  BC1 C
5955  GU1 C                5853  BC1
5956  BC1 C                5854  GU1
5957  BC1                  5855  GU1 T L
5958  GU1                  5856  BC1 T L
5959  GU1 T E
5960  BC1 T E
```

## Multiple codes on one observation

Place a point or symbol code first when the observation also participates in a line. Put each linework command after the figure it controls.

![Utility example with a shared observation carrying both a symbol and a line figure.](../../../assets/images/procedures/linework-exhibit-2.webp)

Shared pull box observation.

```text
5068  UE1
5069  UPB UE1 2' X 4' BOX
5078  UE1
6440  LIT  (elevation 757.19)
```

![Electric line examples showing one point symbol and multiple numbered lines at a shared observation.](../../../assets/images/procedures/linework-exhibit-6.webp)

Two electric line figures meeting at a pull box.

```text
1028  EPB UE1 B
1029  UE1
1030  UPB UE1 UE2 B 2' X 4' BOX
1031  UE2 E
1032  UE1 E
```

The two pull box callouts retain their historical spelling and omit a note separator in the drawing. For collection, use the current field code and the project’s configured note separator.

## Circles

The figure shows three alternatives. Enter a measured radius with one observation, occupy the center and a point on the circle as consecutive observations, or collect three points on the circumference.

![Three circle methods showing a center with an entered radius, a center and one circumference point, and three circumference points.](../../../assets/images/procedures/linework-exhibit-4.webp)

Alternative circle observations.

```text
One observation, 5 ft radius
5922  EC1 O5

Two consecutive observations, illustrated radius 8.95 ft
1015  EC1 O
1016  EC1 E

Three observations on the circumference
1017  EC1 O
1018  EC1
1019  EC1
```

## Rectangle and figure closure

The rectangle command computes the fourth corner from the plane defined by three observations. The close command connects the last observation to the start.

![Rectangle example showing the computed fourth corner and closed figure showing the closure command at the fourth observed corner.](../../../assets/images/procedures/linework-exhibit-5.webp)

Rectangle with computed fourth corner and a separately observed closed figure.

```text
Rectangle
1021  BC1 B
1022  BC1
1023  BC1 R

Close
1024  BC1 B
1025  BC1
1026  BC1
1027  BC1 L
```

## Extend and turn

The extension distance follows the extend command. Separate multiple signed turn distances with spaces. Positive is right and negative is left in the direction of travel.

![Building example with a 6.5 ft extension and a separate sequence of signed right-angle turns.](../../../assets/images/procedures/linework-exhibit-7.webp)

Independent extension and turn examples.

```text
Extension, 6.5 ft
1033  BD1 B
1034  BD1 X6.5

Turns, distances in feet
1035  BD1 B
1036  BD1 D 5 -3 2 10 -4 -10
```

## Found monument description

Record the monument details. Use the configured escape syntax when descriptive text could be interpreted as linework.

![Found rebar observation 1050 with the field description FRB followed by a starred 5/8-inch rebar and cap note.](../../../assets/diagrams/found-rebar-description.svg)

Anonymized observation description.

```text
1050  FRB *5/8" W/CAP
```

## Horizontal and vertical offsets

Apply offsets with the specified sign for direction or elevation. Stop the offset at the specified observation when the figure continues without it.

![Gutter island and separate examples of right and left offsets and stopping an offset at the identified point.](../../../assets/images/procedures/linework-exhibit-9.webp)

Combined island offsets, followed by three independent horizontal offset examples.

```text
Island
1104  GU1 B C H.5 V.5
1105  GU1
1108  GU1 T
1109  GU1 C
1112  GU1
1113  GU1 T
1116  GU1 C
1117  GU1
1120  GU1 T
1121  GU1 C
1124  GU1
1125  GU1 T L
1128  TEP  (elevation 757.56)

Right 1 ft
1129  GU1 B H1
1130  GU1 E

Left 1 ft
1131  GU2 B H-1
1132  GU2 E

Right 1 ft, stopping before the last observation
1134  GU1 B H1
1135  GU1 S
1136  GU1 E
```
