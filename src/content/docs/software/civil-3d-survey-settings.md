---
title: Civil 3D survey user settings
description: Import a survey user settings file and verify the recorded defaults.
sidebar:
  order: 1
---

This workflow records the January 2015 configuration. Confirm the appropriate template, settings files, libraries and project units before using it.

1. Create and save the survey drawing from the designated survey template.
2. Open **Toolspace → Survey**. Select **Edit Survey User Settings** in the upper left.
3. In **Survey User Settings**, select the fourth button from the left to import user settings from a file.
4. Open the designated survey user settings file.
5. Verify the resulting paths and values against the project configuration. The recorded example uses a 2016 survey template and settings folder, while the illustrated defaults reference 2014 folders.

## Recorded defaults

| Setting group        | Values in the example                                                                                                                                                                                                                                                          |
| -------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Miscellaneous        | External editor enabled (Windows Notepad); preview vertical exaggeration 1.00000000                                                                                                                                                                                            |
| Survey database      | US Foot settings file; extended properties definition Sample                                                                                                                                                                                                                   |
| Equipment            | Default installation survey directory; current equipment database and equipment show no name                                                                                                                                                                                   |
| Linework             | Process during import; use the designated linework code set; process by import order                                                                                                                                                                                           |
| Figures              | Use the designated figure prefix library; Standard style; layer 0                                                                                                                                                                                                              |
| Interactive graphics | Automatic pan and zoom enabled. All ten graphics listed below are enabled.                                                                                                                                                                                                     |
| Import               | Show interactive graphics No; erase survey points from drawing Yes; reset network Yes; delete network figures Yes; insert network object No; insert figure objects Yes; insert survey points Yes; default figure site Survey Site; display tolerance errors in Event Viewer No |
| Export               | Export figures with network, point identifiers and point data Yes                                                                                                                                                                                                              |

| Interactive graphic   | RGB           |
| --------------------- | ------------- |
| Backsight line        | 153, 0, 76    |
| Backsight prism       | 255, 0, 255   |
| Station instrument    | 255, 255, 0   |
| Foresight line        | 51, 204, 0    |
| Foresight prism       | 0, 255, 255   |
| Baseline              | 192, 192, 192 |
| Baseline prism        | 204, 204, 0   |
| Baseline offset line  | 0, 153, 153   |
| Current figure        | 0, 63, 255    |
| Current figure vertex | 0, 255, 255   |
