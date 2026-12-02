# Butte County NDVI

Vegetation health mapping of Butte County, California, using Sentinel-2 satellite imagery and Google Earth Engine.

## What is NDVI?
NDVI (Normalized Difference Vegetation Index) compares near-infrared and red light to measure how green and healthy vegetation is. It ranges from -1 to +1: water is negative, bare ground and dry grass sit near 0.1, and dense healthy vegetation reaches 0.8 or higher.

## Methods
- **Data:** Sentinel-2 Surface Reflectance (`COPERNICUS/S2_SR_HARMONIZED`), June–August 2025
- **Cloud masking:** Scene Classification Layer (removed cloud shadow, clouds and cirrus)
- **Composite:** median of 124 images, clipped to the Butte County boundary (US Census TIGER 2018)
- **NDVI:** (B8 − B4) / (B8 + B4)
- **Field time series:** mean NDVI of one rice field across all of 2025

## Results

### Summer NDVI
![NDVI map](ndvi_map.png)

Irrigated orchards and rice fields in the Sacramento Valley stay dark green through summer, while foothill grasslands dry out completely under the Mediterranean climate. The Camp Fire (2018) and Park Fire (2024) burn scars show clearly lower NDVI than the surrounding forest.

| Location | NDVI |
|---|---|
| Rice field (Richvale area) | 0.90 |
| Lower Bidwell Park | 0.90 |
| Almond orchard | 0.88 |
| Camp Fire burn area | 0.17 |
| Foothill grassland | 0.14 |
| Downtown Chico | 0.09 |
| Lake Oroville | -1.00 |

### A rice field through the year
![Rice field NDVI chart](rice_chart.png)

The chart follows the Sacramento Valley rice cycle: winter flooding for straw decomposition, bare ground in spring, a drop below zero when the field is flooded and seeded in June, rapid green-up in July, peak canopy around 0.8 in August–September, and decline after harvest in October–November.

### True color composite
![True color](true_color.png)

## Tools
Google Earth Engine (JavaScript API), Sentinel-2

## Author
Dominic Larkin, Geography, California State University, Chico
