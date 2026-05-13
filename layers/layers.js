var wms_layers = [];


        var lyr_GoogleSatellite_0 = new ol.layer.Tile({
            'title': 'Google Satellite',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: '<a href="https://www.google.at/permissions/geoguidelines/attr-guide.html">Map data ©2015 Google</a>',
                url: 'https://mt1.google.com/vt/lyrs=s&x={x}&y={y}&z={z}'
            })
        });
var format_ADMINISTRASIKECAMATAN_AR_50K_1 = new ol.format.GeoJSON();
var features_ADMINISTRASIKECAMATAN_AR_50K_1 = format_ADMINISTRASIKECAMATAN_AR_50K_1.readFeatures(json_ADMINISTRASIKECAMATAN_AR_50K_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_ADMINISTRASIKECAMATAN_AR_50K_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_ADMINISTRASIKECAMATAN_AR_50K_1.addFeatures(features_ADMINISTRASIKECAMATAN_AR_50K_1);
var lyr_ADMINISTRASIKECAMATAN_AR_50K_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_ADMINISTRASIKECAMATAN_AR_50K_1, 
                style: style_ADMINISTRASIKECAMATAN_AR_50K_1,
                popuplayertitle: 'ADMINISTRASIKECAMATAN_AR_50K',
                interactive: true,
                title: '<img src="styles/legend/ADMINISTRASIKECAMATAN_AR_50K_1.png" /> ADMINISTRASIKECAMATAN_AR_50K'
            });
var format_PEMUKIMAN_AR_50K_2 = new ol.format.GeoJSON();
var features_PEMUKIMAN_AR_50K_2 = format_PEMUKIMAN_AR_50K_2.readFeatures(json_PEMUKIMAN_AR_50K_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_PEMUKIMAN_AR_50K_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_PEMUKIMAN_AR_50K_2.addFeatures(features_PEMUKIMAN_AR_50K_2);
var lyr_PEMUKIMAN_AR_50K_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_PEMUKIMAN_AR_50K_2, 
                style: style_PEMUKIMAN_AR_50K_2,
                popuplayertitle: 'PEMUKIMAN_AR_50K',
                interactive: true,
                title: '<img src="styles/legend/PEMUKIMAN_AR_50K_2.png" /> PEMUKIMAN_AR_50K'
            });
var format_Buffered_3 = new ol.format.GeoJSON();
var features_Buffered_3 = format_Buffered_3.readFeatures(json_Buffered_3, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Buffered_3 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Buffered_3.addFeatures(features_Buffered_3);
var lyr_Buffered_3 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Buffered_3, 
                style: style_Buffered_3,
                popuplayertitle: 'Buffered',
                interactive: true,
                title: '<img src="styles/legend/Buffered_3.png" /> Buffered'
            });
var format_datadapurmbgdipadang_4 = new ol.format.GeoJSON();
var features_datadapurmbgdipadang_4 = format_datadapurmbgdipadang_4.readFeatures(json_datadapurmbgdipadang_4, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_datadapurmbgdipadang_4 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_datadapurmbgdipadang_4.addFeatures(features_datadapurmbgdipadang_4);
var lyr_datadapurmbgdipadang_4 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_datadapurmbgdipadang_4, 
                style: style_datadapurmbgdipadang_4,
                popuplayertitle: 'data dapur mbg di padang',
                interactive: true,
                title: '<img src="styles/legend/datadapurmbgdipadang_4.png" /> data dapur mbg di padang'
            });

lyr_GoogleSatellite_0.setVisible(true);lyr_ADMINISTRASIKECAMATAN_AR_50K_1.setVisible(true);lyr_PEMUKIMAN_AR_50K_2.setVisible(true);lyr_Buffered_3.setVisible(true);lyr_datadapurmbgdipadang_4.setVisible(true);
var layersList = [lyr_GoogleSatellite_0,lyr_ADMINISTRASIKECAMATAN_AR_50K_1,lyr_PEMUKIMAN_AR_50K_2,lyr_Buffered_3,lyr_datadapurmbgdipadang_4];
lyr_ADMINISTRASIKECAMATAN_AR_50K_1.set('fieldAliases', {'KDPPUM': 'KDPPUM', 'NAMOBJ': 'NAMOBJ', 'REMARK': 'REMARK', 'KDPBPS': 'KDPBPS', 'FCODE': 'FCODE', 'LUASWH': 'LUASWH', 'UUPP': 'UUPP', 'SRS_ID': 'SRS_ID', 'LCODE': 'LCODE', 'METADATA': 'METADATA', 'KDEBPS': 'KDEBPS', 'KDEPUM': 'KDEPUM', 'KDCBPS': 'KDCBPS', 'KDCPUM': 'KDCPUM', 'KDBBPS': 'KDBBPS', 'KDBPUM': 'KDBPUM', 'WADMKD': 'WADMKD', 'WIADKD': 'WIADKD', 'WADMKC': 'WADMKC', 'WIADKC': 'WIADKC', 'WADMKK': 'WADMKK', 'WIADKK': 'WIADKK', 'WADMPR': 'WADMPR', 'WIADPR': 'WIADPR', 'TIPADM': 'TIPADM', 'Shape_Leng': 'Shape_Leng', 'Shape_Area': 'Shape_Area', });
lyr_PEMUKIMAN_AR_50K_2.set('fieldAliases', {'NAMOBJ': 'NAMOBJ', 'FCODE': 'FCODE', 'REMARK': 'REMARK', 'SRS_ID': 'SRS_ID', 'LCODE': 'LCODE', 'METADATA': 'METADATA', 'SHAPE_Leng': 'SHAPE_Leng', 'SHAPE_Area': 'SHAPE_Area', });
lyr_Buffered_3.set('fieldAliases', {'id': 'id', 'nama_dapur': 'nama_dapur', 'kecamatan': 'kecamatan', 'kelurahan': 'kelurahan', 'latitude': 'latitude', 'longitude': 'longitude', 'jumlah_peg': 'jumlah_peg', 'produksi_p': 'produksi_p', });
lyr_datadapurmbgdipadang_4.set('fieldAliases', {'id': 'id', 'nama_dapur': 'nama_dapur', 'kecamatan': 'kecamatan', 'kelurahan': 'kelurahan', 'latitude': 'latitude', 'longitude': 'longitude', 'jumlah_peg': 'jumlah_peg', 'produksi_p': 'produksi_p', });
lyr_ADMINISTRASIKECAMATAN_AR_50K_1.set('fieldImages', {'KDPPUM': 'TextEdit', 'NAMOBJ': 'TextEdit', 'REMARK': 'TextEdit', 'KDPBPS': 'TextEdit', 'FCODE': 'TextEdit', 'LUASWH': 'TextEdit', 'UUPP': 'TextEdit', 'SRS_ID': 'TextEdit', 'LCODE': 'TextEdit', 'METADATA': 'TextEdit', 'KDEBPS': 'TextEdit', 'KDEPUM': 'TextEdit', 'KDCBPS': 'TextEdit', 'KDCPUM': 'TextEdit', 'KDBBPS': 'TextEdit', 'KDBPUM': 'TextEdit', 'WADMKD': 'TextEdit', 'WIADKD': 'TextEdit', 'WADMKC': 'TextEdit', 'WIADKC': 'TextEdit', 'WADMKK': 'TextEdit', 'WIADKK': 'TextEdit', 'WADMPR': 'TextEdit', 'WIADPR': 'TextEdit', 'TIPADM': 'TextEdit', 'Shape_Leng': 'TextEdit', 'Shape_Area': 'TextEdit', });
lyr_PEMUKIMAN_AR_50K_2.set('fieldImages', {'NAMOBJ': '', 'FCODE': '', 'REMARK': '', 'SRS_ID': '', 'LCODE': '', 'METADATA': '', 'SHAPE_Leng': '', 'SHAPE_Area': '', });
lyr_Buffered_3.set('fieldImages', {'id': '', 'nama_dapur': '', 'kecamatan': '', 'kelurahan': '', 'latitude': '', 'longitude': '', 'jumlah_peg': '', 'produksi_p': '', });
lyr_datadapurmbgdipadang_4.set('fieldImages', {'id': 'TextEdit', 'nama_dapur': 'TextEdit', 'kecamatan': 'TextEdit', 'kelurahan': 'TextEdit', 'latitude': 'TextEdit', 'longitude': 'TextEdit', 'jumlah_peg': 'TextEdit', 'produksi_p': 'TextEdit', });
lyr_ADMINISTRASIKECAMATAN_AR_50K_1.set('fieldLabels', {'KDPPUM': 'no label', 'NAMOBJ': 'no label', 'REMARK': 'no label', 'KDPBPS': 'no label', 'FCODE': 'no label', 'LUASWH': 'no label', 'UUPP': 'no label', 'SRS_ID': 'no label', 'LCODE': 'no label', 'METADATA': 'no label', 'KDEBPS': 'no label', 'KDEPUM': 'no label', 'KDCBPS': 'no label', 'KDCPUM': 'no label', 'KDBBPS': 'no label', 'KDBPUM': 'no label', 'WADMKD': 'no label', 'WIADKD': 'no label', 'WADMKC': 'no label', 'WIADKC': 'no label', 'WADMKK': 'no label', 'WIADKK': 'no label', 'WADMPR': 'no label', 'WIADPR': 'no label', 'TIPADM': 'no label', 'Shape_Leng': 'no label', 'Shape_Area': 'no label', });
lyr_PEMUKIMAN_AR_50K_2.set('fieldLabels', {'NAMOBJ': 'no label', 'FCODE': 'no label', 'REMARK': 'no label', 'SRS_ID': 'no label', 'LCODE': 'no label', 'METADATA': 'no label', 'SHAPE_Leng': 'no label', 'SHAPE_Area': 'no label', });
lyr_Buffered_3.set('fieldLabels', {'id': 'no label', 'nama_dapur': 'no label', 'kecamatan': 'no label', 'kelurahan': 'no label', 'latitude': 'no label', 'longitude': 'no label', 'jumlah_peg': 'no label', 'produksi_p': 'no label', });
lyr_datadapurmbgdipadang_4.set('fieldLabels', {'id': 'no label', 'nama_dapur': 'no label', 'kecamatan': 'no label', 'kelurahan': 'no label', 'latitude': 'no label', 'longitude': 'no label', 'jumlah_peg': 'no label', 'produksi_p': 'no label', });
lyr_datadapurmbgdipadang_4.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});