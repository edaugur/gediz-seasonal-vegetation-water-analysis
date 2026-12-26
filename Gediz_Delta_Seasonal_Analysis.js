
// ==========================================
// GEDIZ DELTA - SEASONAL ANALYSIS
// Sentinel-2 | 2025
// ==========================================

// 1. CALISMA ALANI
// Yaklaşık çalışma penceresi.
// Resmi Gediz Deltası sınırı değildir.
var roi = ee.Geometry.Rectangle([
  26.75, 38.40,
  27.15, 38.65
]);

Map.centerObject(roi, 11);
Map.addLayer(roi, {color: 'yellow'}, 'Study Area');

// 2. BULUT MASKESİ
function maskClouds(image) {
  var scl = image.select('SCL');

  var mask = scl.neq(3)
    .and(scl.neq(8))
    .and(scl.neq(9))
    .and(scl.neq(10))
    .and(scl.neq(11))
    .and(scl.neq(1));

  return image.updateMask(mask)
    .divide(10000)
    .copyProperties(image, ['system:time_start']);
}

// 3. SPEKTRAL İNDEKSLER
function addIndices(image) {
  var ndvi = image.normalizedDifference(['B8', 'B4'])
    .rename('NDVI');

  var ndwi = image.normalizedDifference(['B3', 'B8'])
    .rename('NDWI');

  return image.addBands([ndvi, ndwi]);
}

// 4. MEVSİMSEL GÖRÜNTÜLER
function getComposite(start, end) {
  var collection = ee.ImageCollection(
    'COPERNICUS/S2_SR_HARMONIZED'
  )
    .filterBounds(roi)
    .filterDate(start, end)
    .filter(ee.Filter.lte('CLOUDY_PIXEL_PERCENTAGE', 80))
    .map(maskClouds)
    .map(addIndices);

  print('Görüntü sayısı ' + start, collection.size());

  return collection.median().clip(roi);
}

// İlkbahar: Mart - Mayıs
var spring = getComposite(
  '2025-03-01',
  '2025-06-01'
);

// Yaz: Haziran - Ağustos
var summer = getComposite(
  '2025-06-01',
  '2025-09-01'
);

// 5. GÖRÜNTÜLER
var rgb = {
  bands: ['B4', 'B3', 'B2'],
  min: 0.02,
  max: 0.30,
  gamma: 1.2
};

Map.addLayer(spring, rgb, 'Spring RGB 2025');
Map.addLayer(summer, rgb, 'Summer RGB 2025');

// 6. NDVI
var ndviVis = {
  min: -0.2,
  max: 0.8,
  palette: ['brown', 'yellow', 'lightgreen', 'darkgreen']
};

Map.addLayer(
  spring.select('NDVI'),
  ndviVis,
  'Spring NDVI'
);

Map.addLayer(
  summer.select('NDVI'),
  ndviVis,
  'Summer NDVI'
);

// 7. NDWI
var ndwiVis = {
  min: -0.5,
  max: 0.5,
  palette: ['brown', 'white', 'blue']
};

Map.addLayer(
  spring.select('NDWI'),
  ndwiVis,
  'Spring NDWI'
);

Map.addLayer(
  summer.select('NDWI'),
  ndwiVis,
  'Summer NDWI'
);

// 8. MEVSİMSEL NDVI FARKI
var ndviDifference = summer.select('NDVI')
  .subtract(spring.select('NDVI'))
  .rename('NDVI_Seasonal_Difference');

Map.addLayer(
  ndviDifference,
  {
    min: -0.4,
    max: 0.4,
    palette: ['red', 'white', 'green']
  },
  'NDVI Seasonal Difference'
);

// 9. KONTROL
print('Spring Composite:', spring);
print('Summer Composite:', summer);
print('Seasonal NDVI Difference:', ndviDifference);
// ==========================================
// 10. ORTALAMA NDVI ANALİZİ
// ==========================================

var springMean = spring.select('NDVI').reduceRegion({
  reducer: ee.Reducer.mean(),
  geometry: roi,
  scale: 10,
  maxPixels: 1e9
});

var summerMean = summer.select('NDVI').reduceRegion({
  reducer: ee.Reducer.mean(),
  geometry: roi,
  scale: 10,
  maxPixels: 1e9
});

print('İlkbahar Ortalama NDVI:', springMean);
print('Yaz Ortalama NDVI:', summerMean);
