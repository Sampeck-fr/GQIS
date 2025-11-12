var wms_layers = [];


        var lyr_GoogleSatelliteHybrid_0 = new ol.layer.Tile({
            'title': 'Google Satellite Hybrid',
            'type':'base',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' ',
                url: 'https://mt1.google.com/vt/lyrs=y&x={x}&y={y}&z={z}'
            })
        });
var format_OpenStreetMap_Places_of_Worship_for_North_America_1 = new ol.format.GeoJSON();
var features_OpenStreetMap_Places_of_Worship_for_North_America_1 = format_OpenStreetMap_Places_of_Worship_for_North_America_1.readFeatures(json_OpenStreetMap_Places_of_Worship_for_North_America_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_OpenStreetMap_Places_of_Worship_for_North_America_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_OpenStreetMap_Places_of_Worship_for_North_America_1.addFeatures(features_OpenStreetMap_Places_of_Worship_for_North_America_1);
var lyr_OpenStreetMap_Places_of_Worship_for_North_America_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_OpenStreetMap_Places_of_Worship_for_North_America_1, 
                style: style_OpenStreetMap_Places_of_Worship_for_North_America_1,
                popuplayertitle: 'OpenStreetMap_Places_of_Worship_for_North_America',
                interactive: true,
                title: '<img src="styles/legend/OpenStreetMap_Places_of_Worship_for_North_America_1.png" /> OpenStreetMap_Places_of_Worship_for_North_America'
            });
var format_DHHLLots_2 = new ol.format.GeoJSON();
var features_DHHLLots_2 = format_DHHLLots_2.readFeatures(json_DHHLLots_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_DHHLLots_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_DHHLLots_2.addFeatures(features_DHHLLots_2);
var lyr_DHHLLots_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_DHHLLots_2, 
                style: style_DHHLLots_2,
                popuplayertitle: 'DHHL Lots',
                interactive: true,
                title: '<img src="styles/legend/DHHLLots_2.png" /> DHHL Lots'
            });
var format_tl_2023_15_sldu_3 = new ol.format.GeoJSON();
var features_tl_2023_15_sldu_3 = format_tl_2023_15_sldu_3.readFeatures(json_tl_2023_15_sldu_3, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_tl_2023_15_sldu_3 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_tl_2023_15_sldu_3.addFeatures(features_tl_2023_15_sldu_3);
var lyr_tl_2023_15_sldu_3 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_tl_2023_15_sldu_3, 
                style: style_tl_2023_15_sldu_3,
                popuplayertitle: 'tl_2023_15_sldu',
                interactive: true,
                title: '<img src="styles/legend/tl_2023_15_sldu_3.png" /> tl_2023_15_sldu'
            });
var format_Election_Precincts_4 = new ol.format.GeoJSON();
var features_Election_Precincts_4 = format_Election_Precincts_4.readFeatures(json_Election_Precincts_4, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Election_Precincts_4 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Election_Precincts_4.addFeatures(features_Election_Precincts_4);
var lyr_Election_Precincts_4 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Election_Precincts_4, 
                style: style_Election_Precincts_4,
                popuplayertitle: 'Election_Precincts',
                interactive: true,
                title: '<img src="styles/legend/Election_Precincts_4.png" /> Election_Precincts'
            });
var format_Hawaii_County_Council_Districts_5 = new ol.format.GeoJSON();
var features_Hawaii_County_Council_Districts_5 = format_Hawaii_County_Council_Districts_5.readFeatures(json_Hawaii_County_Council_Districts_5, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Hawaii_County_Council_Districts_5 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Hawaii_County_Council_Districts_5.addFeatures(features_Hawaii_County_Council_Districts_5);
var lyr_Hawaii_County_Council_Districts_5 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Hawaii_County_Council_Districts_5, 
                style: style_Hawaii_County_Council_Districts_5,
                popuplayertitle: 'Hawaii_County_Council_Districts',
                interactive: true,
                title: '<img src="styles/legend/Hawaii_County_Council_Districts_5.png" /> Hawaii_County_Council_Districts'
            });
var format_HouseDistricts_6 = new ol.format.GeoJSON();
var features_HouseDistricts_6 = format_HouseDistricts_6.readFeatures(json_HouseDistricts_6, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_HouseDistricts_6 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_HouseDistricts_6.addFeatures(features_HouseDistricts_6);
var lyr_HouseDistricts_6 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_HouseDistricts_6, 
                style: style_HouseDistricts_6,
                popuplayertitle: 'House Districts',
                interactive: true,
                title: '<img src="styles/legend/HouseDistricts_6.png" /> House Districts'
            });
var format_ZipCodes_7 = new ol.format.GeoJSON();
var features_ZipCodes_7 = format_ZipCodes_7.readFeatures(json_ZipCodes_7, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_ZipCodes_7 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_ZipCodes_7.addFeatures(features_ZipCodes_7);
var lyr_ZipCodes_7 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_ZipCodes_7, 
                style: style_ZipCodes_7,
                popuplayertitle: 'Zip Codes',
                interactive: true,
                title: '<img src="styles/legend/ZipCodes_7.png" /> Zip Codes'
            });
var format_Hawaii_County_Council_Districts_8 = new ol.format.GeoJSON();
var features_Hawaii_County_Council_Districts_8 = format_Hawaii_County_Council_Districts_8.readFeatures(json_Hawaii_County_Council_Districts_8, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Hawaii_County_Council_Districts_8 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Hawaii_County_Council_Districts_8.addFeatures(features_Hawaii_County_Council_Districts_8);
var lyr_Hawaii_County_Council_Districts_8 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Hawaii_County_Council_Districts_8, 
                style: style_Hawaii_County_Council_Districts_8,
                popuplayertitle: 'Hawaii_County_Council_Districts',
                interactive: true,
                title: '<img src="styles/legend/Hawaii_County_Council_Districts_8.png" /> Hawaii_County_Council_Districts'
            });
var group_StatewideElectionBoundaries = new ol.layer.Group({
                                layers: [lyr_tl_2023_15_sldu_3,lyr_Election_Precincts_4,lyr_Hawaii_County_Council_Districts_5,lyr_HouseDistricts_6,lyr_ZipCodes_7,lyr_Hawaii_County_Council_Districts_8,],
                                fold: 'open',
                                title: 'Statewide Election Boundaries'});
var group_OtherLayers = new ol.layer.Group({
                                layers: [lyr_OpenStreetMap_Places_of_Worship_for_North_America_1,lyr_DHHLLots_2,],
                                fold: 'open',
                                title: 'Other Layers'});
var group_HD27 = new ol.layer.Group({
                                layers: [],
                                fold: 'open',
                                title: 'HD 27'});
var group_PrecinctsBlockLevel = new ol.layer.Group({
                                layers: [],
                                fold: 'open',
                                title: 'Precincts @ Block Level'});
var group_PrecinctsBlockGroupLevel = new ol.layer.Group({
                                layers: [],
                                fold: 'open',
                                title: 'Precincts @ Block Group Level'});
var group_HD14 = new ol.layer.Group({
                                layers: [],
                                fold: 'open',
                                title: 'HD14'});
var group_HD12 = new ol.layer.Group({
                                layers: [],
                                fold: 'open',
                                title: 'HD 12'});
var group_HD10 = new ol.layer.Group({
                                layers: [],
                                fold: 'open',
                                title: 'HD 10'});
var group_SD17 = new ol.layer.Group({
                                layers: [],
                                fold: 'open',
                                title: 'SD17'});
var group_HI04 = new ol.layer.Group({
                                layers: [],
                                fold: 'open',
                                title: 'HI-04'});
var group_CensusLayers = new ol.layer.Group({
                                layers: [],
                                fold: 'open',
                                title: 'Census Layers'});
var group_Basemap = new ol.layer.Group({
                                layers: [lyr_GoogleSatelliteHybrid_0,],
                                fold: 'open',
                                title: 'Basemap'});

lyr_GoogleSatelliteHybrid_0.setVisible(true);lyr_OpenStreetMap_Places_of_Worship_for_North_America_1.setVisible(true);lyr_DHHLLots_2.setVisible(true);lyr_tl_2023_15_sldu_3.setVisible(true);lyr_Election_Precincts_4.setVisible(true);lyr_Hawaii_County_Council_Districts_5.setVisible(true);lyr_HouseDistricts_6.setVisible(true);lyr_ZipCodes_7.setVisible(true);lyr_Hawaii_County_Council_Districts_8.setVisible(true);
var layersList = [group_Basemap,group_OtherLayers,group_StatewideElectionBoundaries];
lyr_OpenStreetMap_Places_of_Worship_for_North_America_1.set('fieldAliases', {'objectid': 'objectid', 'osm_id2': 'osm_id2', 'addr_house': 'addr_house', 'addr_hou_1': 'addr_hou_1', 'addr_stree': 'addr_stree', 'addr_city': 'addr_city', 'addr_state': 'addr_state', 'addr_postc': 'addr_postc', 'addr_provi': 'addr_provi', 'addr_count': 'addr_count', 'addr_unit': 'addr_unit', 'amenity': 'amenity', 'denominati': 'denominati', 'name': 'name', 'religion': 'religion', });
lyr_DHHLLots_2.set('fieldAliases', {'aiannhce': 'aiannhce', 'aiannhns': 'aiannhns', 'geoid': 'geoid', 'name': 'name', 'namelsad': 'namelsad', 'lsad': 'lsad', 'classfp': 'classfp', 'comptyp': 'comptyp', 'aiannhr': 'aiannhr', 'mtfcc': 'mtfcc', 'funcstat': 'funcstat', 'aland': 'aland', 'awater': 'awater', 'intptlat': 'intptlat', 'intptlon': 'intptlon', 'Pop15': 'Pop15', 'Shape_Leng': 'Shape_Leng', 'Shape_Area': 'Shape_Area', });
lyr_tl_2023_15_sldu_3.set('fieldAliases', {'STATEFP': 'STATEFP', 'SLDUST': 'SLDUST', 'GEOID': 'GEOID', 'GEOIDFQ': 'GEOIDFQ', 'NAMELSAD': 'NAMELSAD', 'LSAD': 'LSAD', 'LSY': 'LSY', 'MTFCC': 'MTFCC', 'FUNCSTAT': 'FUNCSTAT', 'ALAND': 'ALAND', 'AWATER': 'AWATER', 'INTPTLAT': 'INTPTLAT', 'INTPTLON': 'INTPTLON', });
lyr_Election_Precincts_4.set('fieldAliases', {'objectid': 'objectid', 'dp': 'dp', 'dpnum': 'dpnum', 'dptype': 'dptype', 'county': 'county', 'zeropop': 'zeropop', 'ballottype': 'ballottype', 'us_house': 'us_house', 'state_hous': 'state_hous', 'state_sena': 'state_sena', 'county_cou': 'county_cou', 'st_areasha': 'st_areasha', 'st_perimet': 'st_perimet', });
lyr_Hawaii_County_Council_Districts_5.set('fieldAliases', {'objectid': 'objectid', 'distname': 'distname', 'shortname': 'shortname', 'st_areasha': 'st_areasha', 'st_perimet': 'st_perimet', });
lyr_HouseDistricts_6.set('fieldAliases', {'STATEFP': 'STATEFP', 'SLDLST': 'SLDLST', 'GEOID': 'GEOID', 'GEOIDFQ': 'GEOIDFQ', 'NAMELSAD': 'NAMELSAD', 'LSAD': 'LSAD', 'LSY': 'LSY', 'MTFCC': 'MTFCC', 'FUNCSTAT': 'FUNCSTAT', 'ALAND': 'ALAND', 'AWATER': 'AWATER', 'INTPTLAT': 'INTPTLAT', 'INTPTLON': 'INTPTLON', });
lyr_ZipCodes_7.set('fieldAliases', {'objectid': 'objectid', 'zcta5ce20': 'zcta5ce20', 'geoid20': 'geoid20', 'pop20': 'pop20', 'st_areasha': 'st_areasha', 'st_perimet': 'st_perimet', });
lyr_Hawaii_County_Council_Districts_8.set('fieldAliases', {'objectid': 'objectid', 'distname': 'distname', 'shortname': 'shortname', 'st_areasha': 'st_areasha', 'st_perimet': 'st_perimet', });
lyr_OpenStreetMap_Places_of_Worship_for_North_America_1.set('fieldImages', {'objectid': '', 'osm_id2': '', 'addr_house': '', 'addr_hou_1': '', 'addr_stree': '', 'addr_city': '', 'addr_state': '', 'addr_postc': '', 'addr_provi': '', 'addr_count': '', 'addr_unit': '', 'amenity': '', 'denominati': '', 'name': '', 'religion': '', });
lyr_DHHLLots_2.set('fieldImages', {'aiannhce': 'TextEdit', 'aiannhns': 'TextEdit', 'geoid': 'TextEdit', 'name': 'TextEdit', 'namelsad': 'TextEdit', 'lsad': 'TextEdit', 'classfp': 'TextEdit', 'comptyp': 'TextEdit', 'aiannhr': 'TextEdit', 'mtfcc': 'TextEdit', 'funcstat': 'TextEdit', 'aland': 'TextEdit', 'awater': 'TextEdit', 'intptlat': 'TextEdit', 'intptlon': 'TextEdit', 'Pop15': 'TextEdit', 'Shape_Leng': 'TextEdit', 'Shape_Area': 'TextEdit', });
lyr_tl_2023_15_sldu_3.set('fieldImages', {'STATEFP': 'TextEdit', 'SLDUST': 'TextEdit', 'GEOID': 'TextEdit', 'GEOIDFQ': 'TextEdit', 'NAMELSAD': 'TextEdit', 'LSAD': 'TextEdit', 'LSY': 'TextEdit', 'MTFCC': 'TextEdit', 'FUNCSTAT': 'TextEdit', 'ALAND': 'TextEdit', 'AWATER': 'TextEdit', 'INTPTLAT': 'TextEdit', 'INTPTLON': 'TextEdit', });
lyr_Election_Precincts_4.set('fieldImages', {'objectid': 'Range', 'dp': 'TextEdit', 'dpnum': 'Range', 'dptype': 'TextEdit', 'county': 'TextEdit', 'zeropop': 'TextEdit', 'ballottype': 'TextEdit', 'us_house': 'TextEdit', 'state_hous': 'TextEdit', 'state_sena': 'TextEdit', 'county_cou': 'TextEdit', 'st_areasha': 'TextEdit', 'st_perimet': 'TextEdit', });
lyr_Hawaii_County_Council_Districts_5.set('fieldImages', {'objectid': 'Range', 'distname': 'TextEdit', 'shortname': 'TextEdit', 'st_areasha': 'TextEdit', 'st_perimet': 'TextEdit', });
lyr_HouseDistricts_6.set('fieldImages', {'STATEFP': 'TextEdit', 'SLDLST': 'TextEdit', 'GEOID': 'TextEdit', 'GEOIDFQ': 'TextEdit', 'NAMELSAD': 'TextEdit', 'LSAD': 'TextEdit', 'LSY': 'TextEdit', 'MTFCC': 'TextEdit', 'FUNCSTAT': 'TextEdit', 'ALAND': 'TextEdit', 'AWATER': 'TextEdit', 'INTPTLAT': 'TextEdit', 'INTPTLON': 'TextEdit', });
lyr_ZipCodes_7.set('fieldImages', {'objectid': '', 'zcta5ce20': '', 'geoid20': '', 'pop20': '', 'st_areasha': '', 'st_perimet': '', });
lyr_Hawaii_County_Council_Districts_8.set('fieldImages', {'objectid': 'Range', 'distname': 'TextEdit', 'shortname': 'TextEdit', 'st_areasha': 'TextEdit', 'st_perimet': 'TextEdit', });
lyr_OpenStreetMap_Places_of_Worship_for_North_America_1.set('fieldLabels', {'objectid': 'no label', 'osm_id2': 'no label', 'addr_house': 'no label', 'addr_hou_1': 'no label', 'addr_stree': 'no label', 'addr_city': 'no label', 'addr_state': 'no label', 'addr_postc': 'no label', 'addr_provi': 'no label', 'addr_count': 'no label', 'addr_unit': 'no label', 'amenity': 'no label', 'denominati': 'no label', 'name': 'no label', 'religion': 'no label', });
lyr_DHHLLots_2.set('fieldLabels', {'aiannhce': 'no label', 'aiannhns': 'no label', 'geoid': 'no label', 'name': 'no label', 'namelsad': 'no label', 'lsad': 'no label', 'classfp': 'no label', 'comptyp': 'no label', 'aiannhr': 'no label', 'mtfcc': 'no label', 'funcstat': 'no label', 'aland': 'no label', 'awater': 'no label', 'intptlat': 'no label', 'intptlon': 'no label', 'Pop15': 'no label', 'Shape_Leng': 'no label', 'Shape_Area': 'no label', });
lyr_tl_2023_15_sldu_3.set('fieldLabels', {'STATEFP': 'no label', 'SLDUST': 'no label', 'GEOID': 'no label', 'GEOIDFQ': 'no label', 'NAMELSAD': 'no label', 'LSAD': 'no label', 'LSY': 'no label', 'MTFCC': 'no label', 'FUNCSTAT': 'no label', 'ALAND': 'no label', 'AWATER': 'no label', 'INTPTLAT': 'no label', 'INTPTLON': 'no label', });
lyr_Election_Precincts_4.set('fieldLabels', {'objectid': 'no label', 'dp': 'no label', 'dpnum': 'no label', 'dptype': 'no label', 'county': 'no label', 'zeropop': 'no label', 'ballottype': 'no label', 'us_house': 'no label', 'state_hous': 'no label', 'state_sena': 'no label', 'county_cou': 'no label', 'st_areasha': 'no label', 'st_perimet': 'no label', });
lyr_Hawaii_County_Council_Districts_5.set('fieldLabels', {'objectid': 'no label', 'distname': 'no label', 'shortname': 'no label', 'st_areasha': 'no label', 'st_perimet': 'no label', });
lyr_HouseDistricts_6.set('fieldLabels', {'STATEFP': 'no label', 'SLDLST': 'no label', 'GEOID': 'no label', 'GEOIDFQ': 'no label', 'NAMELSAD': 'no label', 'LSAD': 'no label', 'LSY': 'no label', 'MTFCC': 'no label', 'FUNCSTAT': 'no label', 'ALAND': 'no label', 'AWATER': 'no label', 'INTPTLAT': 'no label', 'INTPTLON': 'no label', });
lyr_ZipCodes_7.set('fieldLabels', {'objectid': 'no label', 'zcta5ce20': 'no label', 'geoid20': 'no label', 'pop20': 'no label', 'st_areasha': 'no label', 'st_perimet': 'no label', });
lyr_Hawaii_County_Council_Districts_8.set('fieldLabels', {'objectid': 'no label', 'distname': 'no label', 'shortname': 'no label', 'st_areasha': 'no label', 'st_perimet': 'no label', });
lyr_Hawaii_County_Council_Districts_8.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});