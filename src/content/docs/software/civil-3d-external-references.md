---
title: Civil 3D external references and data shortcuts
description: Reference an existing survey in a civil drawing with or without demolition.
sidebar:
  order: 3
---

These procedures record the March 2015 workflow. Confirm the applicable drawing template, styles and layer standards for the project.

## When demolition is outside the scope

1. Create a new civil drawing from the designated template.
2. Save it in the project XRef folder under the existing-survey reference drawing name. The workflow uses 000000XR-CV01-Existing.dwg as its example.
3. Attach the survey drawing from the survey directory as a relative path. Attachment avoids repeating layer control that would otherwise be required when using an overlay.
4. Reference the Existing Surface through a data shortcut and set the surface style to **\_No Display**.
5. Use **Standards Manager** to reset the layers to the civil standard.

## When demolition is in scope

1. Open the survey DWG and save a copy in the project XRef folder under the existing-survey reference drawing name.
2. Delete the Existing Surface from the copied drawing.
3. Reference the Existing Surface through a data shortcut. Use **X-Contours 1-5** or **X-Contours 2-10**.
4. Label the existing contours.
5. Use **Standards Manager** to reset layers to the civil standard.

## Data shortcut location

Store data shortcuts under the project's **Survey/DataShortcuts** folder. See [Project folder structure](/standards/project-folder-structure/).
