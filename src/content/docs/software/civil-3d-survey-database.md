---
title: Civil 3D survey database import
description: Import a checked survey point file and process field linework.
sidebar:
  order: 2
---

The July 2014 workflow assumes the surveyor or quality control technician has checked the point file and all survey adjustments are complete before export. Confirm the database settings and applicable distance units for the project.

1. Start a drawing from the survey template, name and save it in the designated drawings folder.
2. In **Toolspace → Survey**, right-click **Survey Databases** and select **Set Working Folder**. The workflow names the project survey drawings folder and shows a Database subfolder in the example. Confirm the location with the project manager.
3. Right-click **Survey Databases** and create a **New Local Survey Database**. Name it using the project number followed by _SurveyDB. A project may have multiple databases.
4. Select **Edit Survey Database Settings**. Verify all settings, including Distance. The historical workflow specifically calls for **US Foot**, rather than International Foot. Confirm applicability before importing.
5. Right-click **Import Events** and choose **Import Survey Data**. Select the project database.
6. Select the source type. The available types shown are **Field Book File**, **LandXML**, **Point File** and **Points in Drawing**. For a point file, add the checked project file and choose the matching format, usually **PNEZD**.
7. Continue past **Survey Networks**. Choosing a survey network for adjustment is a separate workflow.
8. Verify the project point file and import settings. Enable **Process linework during import**, **Insert figure objects** and **Insert survey points**.
9. Select **Finish** and review the imported points and figures. Refer to [Field coding and linework](/field-collection/field-coding/) for field descriptions.
