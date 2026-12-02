// My first Earth Engine script
print('Hello from Chico!');
Map.setCenter(-121.84, 39.73, 10); // longitude, latitude, zoom
Map.setOptions('HYBRID');
// Step 3: Butte County boundary (California's state code is 06)
var butte = ee.FeatureCollection('TIGER/2018/Counties')
  .filter(ee.Filter.eq('STATEFP', '06'))
  .filter(ee.Filter.eq('NAME', 'Butte'));

Map.centerObject(butte, 9);
Map.addLayer(butte.style({color: 'red', fillColor: '00000000', width: 2}), {}, 'Butte County');
// Step 4: cloud-free summer composite
function maskClouds(img) {
  var scl = img.select('SCL'); // Sentinel-2's built-in land/cloud map
  var clear = scl.neq(3).and(scl.neq(8)).and(scl.neq(9)).and(scl.neq(10));
  return img.updateMask(clear); // hides shadows, clouds and cirrus
}

var summer = ee.ImageCollection('COPERNICUS/S2_SR_HARMONIZED')
  .filterBounds(butte)
  .filterDate('2025-06-01', '2025-08-31')
  .filter(ee.Filter.lt('CLOUDY_PIXEL_PERCENTAGE', 20))
  .map(maskClouds);

print('Images used:', summer.size());

var composite = summer.median().clip(butte);
Map.addLayer(composite, {bands: ['B4', 'B3', 'B2'], min: 0, max: 3000}, 'True color');
// Step 5: NDVI
var ndvi = composite.normalizedDifference(['B8', 'B4']).rename('NDVI');
Map.addLayer(ndvi, {min: 0, max: 0.9, palette: ['8c510a', 'f6e8c3', 'c7e9c0', '1a9850', '00441b']}, 'NDVI');
// Step 7: NDVI through 2025 for one field
var field = geometry; // the polygon you drew

var yearNdvi = ee.ImageCollection('COPERNICUS/S2_SR_HARMONIZED')
  .filterBounds(field)
  .filterDate('2025-01-01', '2026-01-01')
  .filter(ee.Filter.lt('CLOUDY_PIXEL_PERCENTAGE', 30))
  .map(maskClouds)
  .map(function(img) {
    return img.normalizedDifference(['B8', 'B4']).rename('NDVI')
      .set('system:time_start', img.get('system:time_start'));
  });

print(ui.Chart.image.series({
  imageCollection: yearNdvi,
  region: field,
  reducer: ee.Reducer.mean(),
  scale: 10
}).setOptions({title: 'Field NDVI through 2025', vAxis: {title: 'NDVI'}}));