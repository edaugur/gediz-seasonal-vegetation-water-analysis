# Seasonal Vegetation and Water Analysis – Gediz Delta, Türkiye

## Project Overview

This project examines seasonal vegetation and surface water patterns in the Gediz Delta, İzmir, Türkiye, using Sentinel-2 satellite imagery.

The analysis focuses on comparing spring and summer conditions in 2025 through spectral indices and satellite image composites. Google Earth Engine was used for image processing and analysis, while QGIS was used for cartographic visualization.

## Study Area

The study focuses on an approximate geographic window covering part of the Gediz Delta.

**Location:** İzmir, Türkiye  
**Analysis year:** 2025  
**Study periods:**
- Spring: March–May 2025
- Summer: June–August 2025

*Note: The study area is defined using an approximate rectangular geometry and does not represent an official Gediz Delta boundary.*

## Data and Methodology

**Satellite data:** Sentinel-2 Surface Reflectance Harmonized  
**Platform:** Google Earth Engine  
**GIS software:** QGIS

The workflow includes:

1. Sentinel-2 image collection filtering.
2. Cloud and shadow masking using the Scene Classification Layer (SCL).
3. Seasonal median image compositing.
4. Calculation of NDVI and NDWI.
5. Seasonal vegetation index comparison.
6. NDVI seasonal difference mapping.
7. Mean NDVI calculation for both seasons.

## Spectral Indices

### NDVI – Normalized Difference Vegetation Index

NDVI is used to examine vegetation conditions.

Formula:

NDVI = (NIR - Red) / (NIR + Red)

### NDWI – Normalized Difference Water Index

NDWI is used to highlight surface water-related patterns.

Formula:

NDWI = (Green - NIR) / (Green + NIR)

## Results

The calculated mean NDVI values were:

| Season | Mean NDVI |
|---|---:|
| Spring 2025 | 0.1983 |
| Summer 2025 | 0.1556 |

The mean NDVI was lower in the summer composite compared with the spring composite.

A pixel-based seasonal NDVI difference layer was also generated to examine spatial variations between the two periods.

NDWI layers were produced for both seasons to support the examination of water-related patterns.

## Tools and Technologies

- Google Earth Engine
- JavaScript
- Sentinel-2
- QGIS
- Remote Sensing
- NDVI and NDWI
- Spatial Analysis

## Project Files

- `Gediz_Delta_Seasonal_Analysis.js` – Google Earth Engine analysis script.
- `Gediz_Seasonal_Analysis.pdf` – Final cartographic report.
- `gediz.qgz` – QGIS project file.
- `g2.PNG`, `g3.PNG`, `g4.PNG` – Analysis screenshots.

## Limitations

The study uses an approximate rectangular study area rather than an official wetland boundary. Seasonal composites represent the selected date ranges and should not be interpreted as continuous daily observations.

The QGIS project may require the original source datasets and valid file paths to reproduce the complete workspace.
## Visual Outputs

### Seasonal Analysis

![Gediz Analysis - 1](g2.PNG)

![Gediz Analysis - 2](g3.PNG)

![Gediz Analysis - 3](g4.PNG)

### Final Map

[View the full PDF report](Gediz_Seasonal_Analysis.pdf)

## Author

Eda Ugur

GIS | Remote Sensing | Spatial Analysis
---

## 📂 Project Data and GIS Files

The repository includes the following project outputs:

| File | Description |
|---|---|
| `Gediz_NDVI_Spring.tif` | Spring 2025 NDVI raster |
| `Gediz_NDVI_Summer.tif` | Summer 2025 NDVI raster |
| `Gediz_NDWI_Spring.tif` | Spring 2025 NDWI raster |
| `Gediz_NDWI_Summer.tif` | Summer 2025 NDWI raster |
| `Gediz_NDVI_Seasonal_Difference.tif` | Seasonal NDVI difference raster |
| `Gediz_Seasonal_Analysis.qgz` | QGIS project file |
| `Gediz_OSM_Saltmarsh.gpkg` | Saltmarsh vector dataset |

## 🛰️ Data and Methods

- Satellite data: Sentinel-2 Surface Reflectance Harmonized
- Platform: Google Earth Engine
- GIS software: QGIS
- Vegetation index: NDVI
- Water index: NDWI
- Analysis period: March–August 2025

## 🎯 Project Objective

To examine seasonal vegetation and water dynamics in the Gediz Delta using satellite imagery and geospatial analysis.
## 📌 Key Findings

- Mean spring NDVI: 0.1983
- Mean summer NDVI: 0.1556
- Seasonal NDVI difference was calculated to examine vegetation changes between spring and summer.
- NDWI was used to explore seasonal surface water patterns.

## ⚠️ Limitations

The study area is an approximate rectangular analysis window and does not represent an official Gediz Delta boundary. Results should be interpreted within this spatial and temporal scope.
