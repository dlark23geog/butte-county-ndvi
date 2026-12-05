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
## Python version

[`butte_ndvi_python.ipynb`](butte_ndvi_python.ipynb) rebuilds the same analysis in Python (Google Colab, Earth Engine Python API, pandas, matplotlib) and extends it:

- **Automated sampling:** NDVI is sampled at seven named locations in one step and returned as a sorted pandas table, instead of clicking each point by hand.
- **Validation:** two sample points first returned values that didn't fit their land cover (downtown Chico at 0.56, Bidwell Park at 0.13). The coordinates were corrected, and the rerun gave 0.04 and 0.88.
- **Automated crop calendar:** the notebook finds the key dates in a rice field's year from 58 clear Sentinel-2 observations.

| Location | NDVI (summer 2025) |
|---|---|
| Rice field (near Richvale) | 0.92 |
| Lower Bidwell Park | 0.88 |
| Camp Fire area (Concow) | 0.70 |
| Orchard (near Durham) | 0.48 |
| Foothill grassland (North Table Mountain) | 0.18 |
| Downtown Chico | 0.04 |
| Lake Oroville | -0.02 |

![Rice field NDVI 2025](rice_ndvi_2025.png)

| Event | Date | NDVI |
|---|---|---|
| Winter flood (post-harvest straw decomposition) | February 22 | -0.41 |
| Planting flood | June 2 | -0.09 |
| Peak canopy | August 16 | 0.96 |

The first version of the analysis reported February 22 as "the flood date" because it simply took the lowest value of the year. That was the winter flood, not planting. Restricting the search to April–July separated the two and shows this grower floods heavily in winter, a management practice visible from space. Planting flood to peak canopy took 75 days.

The daily values are in [`rice_ndvi_2025.csv`](rice_ndvi_2025.csv).
## Tools
Google Earth Engine (JavaScript and Python APIs), Sentinel-2, Google Colab, pandas, matplotlib

Built with guidance from an AI assistant (Claude); I ran the analysis, checked results and wrote the interpretation.
