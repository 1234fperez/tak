ol.proj.proj4.register(proj4);
//ol.proj.get("EPSG:32629").setExtent([497051.182442, 4696049.560690, 528504.849109, 4708760.144024]);
var wms_layers = [];


        var lyr_GoogleSatellite_0 = new ol.layer.Tile({
            'title': 'Google Satellite',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' ',
                url: 'https://mt1.google.com/vt/lyrs=s&x={x}&y={y}&z={z}'
            })
        });

        var lyr_OSMStandard_1 = new ol.layer.Tile({
            'title': 'OSM Standard',
            'opacity': 0.469000,
            
            
            source: new ol.source.XYZ({
            attributions: '&nbsp;&middot; <a href="https://www.openstreetmap.org/copyright">© OpenStreetMap contributors, CC-BY-SA</a>',
                url: 'https://tile.openstreetmap.org/{z}/{x}/{y}.png'
            })
        });
var format_CL_area_infl_250_2 = new ol.format.GeoJSON();
var features_CL_area_infl_250_2 = format_CL_area_infl_250_2.readFeatures(json_CL_area_infl_250_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:32629'});
var jsonSource_CL_area_infl_250_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_CL_area_infl_250_2.addFeatures(features_CL_area_infl_250_2);
var lyr_CL_area_infl_250_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_CL_area_infl_250_2, 
                style: style_CL_area_infl_250_2,
                popuplayertitle: 'CL_area_infl_250',
                interactive: false,
                title: '<img src="styles/legend/CL_area_infl_250_2.png" /> CL_area_infl_250'
            });
var format_CT_area_infl_250_3 = new ol.format.GeoJSON();
var features_CT_area_infl_250_3 = format_CT_area_infl_250_3.readFeatures(json_CT_area_infl_250_3, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:32629'});
var jsonSource_CT_area_infl_250_3 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_CT_area_infl_250_3.addFeatures(features_CT_area_infl_250_3);
var lyr_CT_area_infl_250_3 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_CT_area_infl_250_3, 
                style: style_CT_area_infl_250_3,
                popuplayertitle: 'CT_area_infl_250',
                interactive: false,
                title: '<img src="styles/legend/CT_area_infl_250_3.png" /> CT_area_infl_250'
            });
var format_CT_area_infl_300_4 = new ol.format.GeoJSON();
var features_CT_area_infl_300_4 = format_CT_area_infl_300_4.readFeatures(json_CT_area_infl_300_4, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:32629'});
var jsonSource_CT_area_infl_300_4 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_CT_area_infl_300_4.addFeatures(features_CT_area_infl_300_4);
var lyr_CT_area_infl_300_4 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_CT_area_infl_300_4, 
                style: style_CT_area_infl_300_4,
                popuplayertitle: 'CT_area_infl_300',
                interactive: false,
                title: '<img src="styles/legend/CT_area_infl_300_4.png" /> CT_area_infl_300'
            });
var format_zonas_de_bolseo_5 = new ol.format.GeoJSON();
var features_zonas_de_bolseo_5 = format_zonas_de_bolseo_5.readFeatures(json_zonas_de_bolseo_5, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:32629'});
var jsonSource_zonas_de_bolseo_5 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_zonas_de_bolseo_5.addFeatures(features_zonas_de_bolseo_5);
var lyr_zonas_de_bolseo_5 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_zonas_de_bolseo_5, 
                style: style_zonas_de_bolseo_5,
                popuplayertitle: 'zonas_de_bolseo',
                interactive: false,
                title: '<img src="styles/legend/zonas_de_bolseo_5.png" /> zonas_de_bolseo'
            });
var format_zonas_de_bols_nuevas_6 = new ol.format.GeoJSON();
var features_zonas_de_bols_nuevas_6 = format_zonas_de_bols_nuevas_6.readFeatures(json_zonas_de_bols_nuevas_6, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:32629'});
var jsonSource_zonas_de_bols_nuevas_6 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_zonas_de_bols_nuevas_6.addFeatures(features_zonas_de_bols_nuevas_6);
var lyr_zonas_de_bols_nuevas_6 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_zonas_de_bols_nuevas_6, 
                style: style_zonas_de_bols_nuevas_6,
                popuplayertitle: 'zonas_de_bols_nuevas',
                interactive: false,
                title: '<img src="styles/legend/zonas_de_bols_nuevas_6.png" /> zonas_de_bols_nuevas'
            });
var format_bd_2026_7 = new ol.format.GeoJSON();
var features_bd_2026_7 = format_bd_2026_7.readFeatures(json_bd_2026_7, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:32629'});
var jsonSource_bd_2026_7 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_bd_2026_7.addFeatures(features_bd_2026_7);
var lyr_bd_2026_7 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_bd_2026_7, 
                style: style_bd_2026_7,
                popuplayertitle: 'bd_2026',
                interactive: false,
    title: 'bd_2026<br />\
    <img src="styles/legend/bd_2026_7_0.png" /> Aceite<br />\
    <img src="styles/legend/bd_2026_7_1.png" /> Area Aportación<br />\
    <img src="styles/legend/bd_2026_7_2.png" /> Bioresiduo<br />\
    <img src="styles/legend/bd_2026_7_3.png" /> Cartón<br />\
    <img src="styles/legend/bd_2026_7_4.png" /> Envases<br />\
    <img src="styles/legend/bd_2026_7_5.png" /> NO<br />\
    <img src="styles/legend/bd_2026_7_6.png" /> Papel<br />\
    <img src="styles/legend/bd_2026_7_7.png" /> Ropa<br />\
    <img src="styles/legend/bd_2026_7_8.png" /> RSU<br />\
    <img src="styles/legend/bd_2026_7_9.png" /> Vidrio<br />\
    <img src="styles/legend/bd_2026_7_10.png" /> <br />' });
var format_rsu_trasera_actual_8 = new ol.format.GeoJSON();
var features_rsu_trasera_actual_8 = format_rsu_trasera_actual_8.readFeatures(json_rsu_trasera_actual_8, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:32629'});
var jsonSource_rsu_trasera_actual_8 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_rsu_trasera_actual_8.addFeatures(features_rsu_trasera_actual_8);
var lyr_rsu_trasera_actual_8 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_rsu_trasera_actual_8, 
                style: style_rsu_trasera_actual_8,
                popuplayertitle: 'rsu_trasera_actual',
                interactive: false,
                title: '<img src="styles/legend/rsu_trasera_actual_8.png" /> rsu_trasera_actual'
            });
var format_rsu_lateral_nuevos_9 = new ol.format.GeoJSON();
var features_rsu_lateral_nuevos_9 = format_rsu_lateral_nuevos_9.readFeatures(json_rsu_lateral_nuevos_9, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:32629'});
var jsonSource_rsu_lateral_nuevos_9 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_rsu_lateral_nuevos_9.addFeatures(features_rsu_lateral_nuevos_9);
var lyr_rsu_lateral_nuevos_9 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_rsu_lateral_nuevos_9, 
                style: style_rsu_lateral_nuevos_9,
                popuplayertitle: 'rsu_lateral_nuevos',
                interactive: false,
    title: 'rsu_lateral_nuevos<br />\
    <img src="styles/legend/rsu_lateral_nuevos_9_0.png" /> Trasera<br />\
    <img src="styles/legend/rsu_lateral_nuevos_9_1.png" /> Lateral<br />' });

lyr_GoogleSatellite_0.setVisible(true);lyr_OSMStandard_1.setVisible(true);lyr_CL_area_infl_250_2.setVisible(true);lyr_CT_area_infl_250_3.setVisible(true);lyr_CT_area_infl_300_4.setVisible(true);lyr_zonas_de_bolseo_5.setVisible(true);lyr_zonas_de_bols_nuevas_6.setVisible(true);lyr_bd_2026_7.setVisible(true);lyr_rsu_trasera_actual_8.setVisible(true);lyr_rsu_lateral_nuevos_9.setVisible(true);
var layersList = [lyr_GoogleSatellite_0,lyr_OSMStandard_1,lyr_CL_area_infl_250_2,lyr_CT_area_infl_250_3,lyr_CT_area_infl_300_4,lyr_zonas_de_bolseo_5,lyr_zonas_de_bols_nuevas_6,lyr_bd_2026_7,lyr_rsu_trasera_actual_8,lyr_rsu_lateral_nuevos_9];
lyr_CL_area_infl_250_2.set('fieldAliases', {'fid': 'fid', 'Código': 'Código', 'Y': 'Y', 'X': 'X', 'Dirección': 'Dirección', 'Parrquia': 'Parrquia', 'Concello': 'Concello', 'Ruta - Dias recogida - Camión': 'Ruta - Dias recogida - Camión', 'Fracción': 'Fracción', 'Marca': 'Marca', 'Capacidad': 'Capacidad', 'Tipo Contenedor': 'Tipo Contenedor', 'Fecha': 'Fecha', 'Situacion': 'Situacion', 'Propiedad': 'Propiedad', 'Propiedad_1': 'Propiedad_1', 'Foto': 'Foto', 'Auditor': 'Auditor', 'Suelo': 'Suelo', 'Ubicación': 'Ubicación', 'Area de Aportación': 'Area de Aportación', 'Sujetacontenedores': 'Sujetacontenedores', 'Uds': 'Uds', });
lyr_CT_area_infl_250_3.set('fieldAliases', {'fid': 'fid', 'Código': 'Código', 'Y': 'Y', 'X': 'X', 'Dirección': 'Dirección', 'Parrquia': 'Parrquia', 'Concello': 'Concello', 'Ruta - Dias recogida - Camión': 'Ruta - Dias recogida - Camión', 'Fracción': 'Fracción', 'Marca': 'Marca', 'Capacidad': 'Capacidad', 'Tipo Contenedor': 'Tipo Contenedor', 'Fecha': 'Fecha', 'Situacion': 'Situacion', 'Propiedad': 'Propiedad', 'Propiedad_1': 'Propiedad_1', 'Foto': 'Foto', 'Auditor': 'Auditor', 'Suelo': 'Suelo', 'Ubicación': 'Ubicación', 'Area de Aportación': 'Area de Aportación', 'Sujetacontenedores': 'Sujetacontenedores', 'Uds': 'Uds', });
lyr_CT_area_infl_300_4.set('fieldAliases', {'fid': 'fid', 'Código': 'Código', 'Y': 'Y', 'X': 'X', 'Dirección': 'Dirección', 'Parrquia': 'Parrquia', 'Concello': 'Concello', 'Ruta - Dias recogida - Camión': 'Ruta - Dias recogida - Camión', 'Fracción': 'Fracción', 'Marca': 'Marca', 'Capacidad': 'Capacidad', 'Tipo Contenedor': 'Tipo Contenedor', 'Fecha': 'Fecha', 'Situacion': 'Situacion', 'Propiedad': 'Propiedad', 'Propiedad_1': 'Propiedad_1', 'Foto': 'Foto', 'Auditor': 'Auditor', 'Suelo': 'Suelo', 'Ubicación': 'Ubicación', 'Area de Aportación': 'Area de Aportación', 'Sujetacontenedores': 'Sujetacontenedores', 'Uds': 'Uds', 'geom_x': 'geom_x', 'geom_y': 'geom_y', });
lyr_zonas_de_bolseo_5.set('fieldAliases', {'fid': 'fid', 'calle': 'calle', 'observaciones': 'observaciones', 'long': 'long', 'data': 'data', });
lyr_zonas_de_bols_nuevas_6.set('fieldAliases', {'fid': 'fid', 'calle': 'calle', 'observaciones': 'observaciones', 'long': 'long', 'data': 'data', });
lyr_bd_2026_7.set('fieldAliases', {'fid': 'fid', 'Código': 'Código', 'Y': 'Y', 'X': 'X', 'Dirección': 'Dirección', 'Parrquia': 'Parrquia', 'Concello': 'Concello', 'Ruta - Dias recogida - Camión': 'Ruta - Dias recogida - Camión', 'Fracción': 'Fracción', 'Marca': 'Marca', 'Capacidad': 'Capacidad', 'Tipo Contenedor': 'Tipo Contenedor', 'Fecha': 'Fecha', 'Situacion': 'Situacion', 'Propiedad': 'Propiedad', 'Propiedad_1': 'Propiedad_1', 'Foto': 'Foto', 'Auditor': 'Auditor', 'Suelo': 'Suelo', 'Ubicación': 'Ubicación', 'Area de Aportación': 'Area de Aportación', 'Sujetacontenedores': 'Sujetacontenedores', 'Uds': 'Uds', });
lyr_rsu_trasera_actual_8.set('fieldAliases', {'fid': 'fid', 'Código': 'Código', 'Y': 'Y', 'X': 'X', 'Dirección': 'Dirección', 'Parrquia': 'Parrquia', 'Concello': 'Concello', 'Ruta - Dias recogida - Camión': 'Ruta - Dias recogida - Camión', 'Fracción': 'Fracción', 'Marca': 'Marca', 'Capacidad': 'Capacidad', 'Tipo Contenedor': 'Tipo Contenedor', 'Fecha': 'Fecha', 'Situacion': 'Situacion', 'Propiedad': 'Propiedad', 'Propiedad_1': 'Propiedad_1', 'Foto': 'Foto', 'Auditor': 'Auditor', 'Suelo': 'Suelo', 'Ubicación': 'Ubicación', 'Area de Aportación': 'Area de Aportación', 'Sujetacontenedores': 'Sujetacontenedores', 'Uds': 'Uds', });
lyr_rsu_lateral_nuevos_9.set('fieldAliases', {'fid': 'fid', 'Código': 'Código', 'Y': 'Y', 'X': 'X', 'Dirección': 'Dirección', 'Parrquia': 'Parrquia', 'Concello': 'Concello', 'Ruta - Dias recogida - Camión': 'Ruta - Dias recogida - Camión', 'Fracción': 'Fracción', 'Marca': 'Marca', 'Capacidad': 'Capacidad', 'Tipo Contenedor': 'Tipo Contenedor', 'Fecha': 'Fecha', 'Situacion': 'Situacion', 'Propiedad': 'Propiedad', 'Propiedad_1': 'Propiedad_1', 'Foto': 'Foto', 'Auditor': 'Auditor', 'Suelo': 'Suelo', 'Ubicación': 'Ubicación', 'Area de Aportación': 'Area de Aportación', 'Sujetacontenedores': 'Sujetacontenedores', 'Uds': 'Uds', });
lyr_CL_area_infl_250_2.set('fieldImages', {'fid': '', 'Código': '', 'Y': '', 'X': '', 'Dirección': '', 'Parrquia': '', 'Concello': '', 'Ruta - Dias recogida - Camión': '', 'Fracción': '', 'Marca': '', 'Capacidad': '', 'Tipo Contenedor': '', 'Fecha': '', 'Situacion': '', 'Propiedad': '', 'Propiedad_1': '', 'Foto': '', 'Auditor': '', 'Suelo': '', 'Ubicación': '', 'Area de Aportación': '', 'Sujetacontenedores': '', 'Uds': '', });
lyr_CT_area_infl_250_3.set('fieldImages', {'fid': '', 'Código': '', 'Y': '', 'X': '', 'Dirección': '', 'Parrquia': '', 'Concello': '', 'Ruta - Dias recogida - Camión': '', 'Fracción': '', 'Marca': '', 'Capacidad': '', 'Tipo Contenedor': '', 'Fecha': '', 'Situacion': '', 'Propiedad': '', 'Propiedad_1': '', 'Foto': '', 'Auditor': '', 'Suelo': '', 'Ubicación': '', 'Area de Aportación': '', 'Sujetacontenedores': '', 'Uds': '', });
lyr_CT_area_infl_300_4.set('fieldImages', {'fid': '', 'Código': '', 'Y': '', 'X': '', 'Dirección': '', 'Parrquia': '', 'Concello': '', 'Ruta - Dias recogida - Camión': '', 'Fracción': '', 'Marca': '', 'Capacidad': '', 'Tipo Contenedor': '', 'Fecha': '', 'Situacion': '', 'Propiedad': '', 'Propiedad_1': '', 'Foto': '', 'Auditor': '', 'Suelo': '', 'Ubicación': '', 'Area de Aportación': '', 'Sujetacontenedores': '', 'Uds': '', 'geom_x': '', 'geom_y': '', });
lyr_zonas_de_bolseo_5.set('fieldImages', {'fid': 'TextEdit', 'calle': 'TextEdit', 'observaciones': 'TextEdit', 'long': 'TextEdit', 'data': 'DateTime', });
lyr_zonas_de_bols_nuevas_6.set('fieldImages', {'fid': 'TextEdit', 'calle': 'TextEdit', 'observaciones': 'TextEdit', 'long': 'TextEdit', 'data': 'DateTime', });
lyr_bd_2026_7.set('fieldImages', {'fid': 'TextEdit', 'Código': 'TextEdit', 'Y': 'TextEdit', 'X': 'TextEdit', 'Dirección': 'TextEdit', 'Parrquia': 'TextEdit', 'Concello': 'TextEdit', 'Ruta - Dias recogida - Camión': 'TextEdit', 'Fracción': 'ValueMap', 'Marca': 'ValueMap', 'Capacidad': 'ValueMap', 'Tipo Contenedor': 'ValueMap', 'Fecha': 'DateTime', 'Situacion': 'TextEdit', 'Propiedad': 'ValueMap', 'Propiedad_1': 'TextEdit', 'Foto': 'ExternalResource', 'Auditor': 'TextEdit', 'Suelo': 'ValueMap', 'Ubicación': 'ValueMap', 'Area de Aportación': 'CheckBox', 'Sujetacontenedores': 'ValueMap', 'Uds': 'TextEdit', });
lyr_rsu_trasera_actual_8.set('fieldImages', {'fid': 'TextEdit', 'Código': 'Range', 'Y': 'TextEdit', 'X': 'TextEdit', 'Dirección': 'TextEdit', 'Parrquia': 'TextEdit', 'Concello': 'TextEdit', 'Ruta - Dias recogida - Camión': 'TextEdit', 'Fracción': 'TextEdit', 'Marca': 'TextEdit', 'Capacidad': 'Range', 'Tipo Contenedor': 'TextEdit', 'Fecha': 'TextEdit', 'Situacion': 'TextEdit', 'Propiedad': 'TextEdit', 'Propiedad_1': 'TextEdit', 'Foto': 'TextEdit', 'Auditor': 'TextEdit', 'Suelo': 'TextEdit', 'Ubicación': 'TextEdit', 'Area de Aportación': 'TextEdit', 'Sujetacontenedores': 'TextEdit', 'Uds': 'TextEdit', });
lyr_rsu_lateral_nuevos_9.set('fieldImages', {'fid': 'TextEdit', 'Código': 'Range', 'Y': 'TextEdit', 'X': 'TextEdit', 'Dirección': 'TextEdit', 'Parrquia': 'TextEdit', 'Concello': 'TextEdit', 'Ruta - Dias recogida - Camión': 'TextEdit', 'Fracción': 'TextEdit', 'Marca': 'TextEdit', 'Capacidad': 'Range', 'Tipo Contenedor': 'TextEdit', 'Fecha': 'TextEdit', 'Situacion': 'TextEdit', 'Propiedad': 'TextEdit', 'Propiedad_1': 'TextEdit', 'Foto': 'TextEdit', 'Auditor': 'TextEdit', 'Suelo': 'TextEdit', 'Ubicación': 'TextEdit', 'Area de Aportación': 'TextEdit', 'Sujetacontenedores': 'TextEdit', 'Uds': 'TextEdit', });
lyr_CL_area_infl_250_2.set('fieldLabels', {'fid': 'no label', 'Código': 'no label', 'Y': 'no label', 'X': 'no label', 'Dirección': 'no label', 'Parrquia': 'no label', 'Concello': 'no label', 'Ruta - Dias recogida - Camión': 'no label', 'Fracción': 'no label', 'Marca': 'no label', 'Capacidad': 'no label', 'Tipo Contenedor': 'no label', 'Fecha': 'no label', 'Situacion': 'no label', 'Propiedad': 'no label', 'Propiedad_1': 'no label', 'Foto': 'no label', 'Auditor': 'no label', 'Suelo': 'no label', 'Ubicación': 'no label', 'Area de Aportación': 'no label', 'Sujetacontenedores': 'no label', 'Uds': 'no label', });
lyr_CT_area_infl_250_3.set('fieldLabels', {'fid': 'no label', 'Código': 'no label', 'Y': 'no label', 'X': 'no label', 'Dirección': 'no label', 'Parrquia': 'no label', 'Concello': 'no label', 'Ruta - Dias recogida - Camión': 'no label', 'Fracción': 'no label', 'Marca': 'no label', 'Capacidad': 'no label', 'Tipo Contenedor': 'no label', 'Fecha': 'no label', 'Situacion': 'no label', 'Propiedad': 'no label', 'Propiedad_1': 'no label', 'Foto': 'no label', 'Auditor': 'no label', 'Suelo': 'no label', 'Ubicación': 'no label', 'Area de Aportación': 'no label', 'Sujetacontenedores': 'no label', 'Uds': 'no label', });
lyr_CT_area_infl_300_4.set('fieldLabels', {'fid': 'no label', 'Código': 'no label', 'Y': 'no label', 'X': 'no label', 'Dirección': 'no label', 'Parrquia': 'no label', 'Concello': 'no label', 'Ruta - Dias recogida - Camión': 'no label', 'Fracción': 'no label', 'Marca': 'no label', 'Capacidad': 'no label', 'Tipo Contenedor': 'no label', 'Fecha': 'no label', 'Situacion': 'no label', 'Propiedad': 'no label', 'Propiedad_1': 'no label', 'Foto': 'no label', 'Auditor': 'no label', 'Suelo': 'no label', 'Ubicación': 'no label', 'Area de Aportación': 'no label', 'Sujetacontenedores': 'no label', 'Uds': 'no label', 'geom_x': 'no label', 'geom_y': 'no label', });
lyr_zonas_de_bolseo_5.set('fieldLabels', {'fid': 'no label', 'calle': 'inline label - always visible', 'observaciones': 'no label', 'long': 'inline label - always visible', 'data': 'no label', });
lyr_zonas_de_bols_nuevas_6.set('fieldLabels', {'fid': 'no label', 'calle': 'inline label - always visible', 'observaciones': 'no label', 'long': 'inline label - always visible', 'data': 'no label', });
lyr_bd_2026_7.set('fieldLabels', {'fid': 'no label', 'Código': 'no label', 'Y': 'no label', 'X': 'no label', 'Dirección': 'no label', 'Parrquia': 'no label', 'Concello': 'no label', 'Ruta - Dias recogida - Camión': 'no label', 'Fracción': 'inline label - always visible', 'Marca': 'no label', 'Capacidad': 'inline label - always visible', 'Tipo Contenedor': 'inline label - always visible', 'Fecha': 'no label', 'Situacion': 'no label', 'Propiedad': 'no label', 'Propiedad_1': 'no label', 'Foto': 'no label', 'Auditor': 'no label', 'Suelo': 'no label', 'Ubicación': 'no label', 'Area de Aportación': 'no label', 'Sujetacontenedores': 'no label', 'Uds': 'no label', });
lyr_rsu_trasera_actual_8.set('fieldLabels', {'fid': 'inline label - always visible', 'Código': 'no label', 'Y': 'no label', 'X': 'no label', 'Dirección': 'no label', 'Parrquia': 'no label', 'Concello': 'no label', 'Ruta - Dias recogida - Camión': 'no label', 'Fracción': 'inline label - always visible', 'Marca': 'no label', 'Capacidad': 'no label', 'Tipo Contenedor': 'inline label - always visible', 'Fecha': 'no label', 'Situacion': 'no label', 'Propiedad': 'no label', 'Propiedad_1': 'no label', 'Foto': 'no label', 'Auditor': 'no label', 'Suelo': 'no label', 'Ubicación': 'no label', 'Area de Aportación': 'no label', 'Sujetacontenedores': 'no label', 'Uds': 'no label', });
lyr_rsu_lateral_nuevos_9.set('fieldLabels', {'fid': 'no label', 'Código': 'no label', 'Y': 'no label', 'X': 'no label', 'Dirección': 'no label', 'Parrquia': 'no label', 'Concello': 'no label', 'Ruta - Dias recogida - Camión': 'no label', 'Fracción': 'inline label - always visible', 'Marca': 'no label', 'Capacidad': 'inline label - always visible', 'Tipo Contenedor': 'inline label - always visible', 'Fecha': 'no label', 'Situacion': 'no label', 'Propiedad': 'no label', 'Propiedad_1': 'no label', 'Foto': 'no label', 'Auditor': 'no label', 'Suelo': 'no label', 'Ubicación': 'no label', 'Area de Aportación': 'no label', 'Sujetacontenedores': 'no label', 'Uds': 'no label', });
lyr_rsu_lateral_nuevos_9.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});