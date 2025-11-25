// JavaScript
console.log('Hello world!');

const map = L.map('map').setView([33.67295684651102, 130.44848871616938], 15);

L.tileLayer('https://cyberjapandata.gsi.go.jp/xyz/pale/{z}/{x}/{y}.png', {
    attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
}).addTo(map);

L.marker([33.67295684651102, 130.44848871616938]).addTo(map).bindPopup('こんにちは！');

//アイコン
const whiteIcon = L.icon({
  iconUrl: 'images/ico_yellow.png',
  shadowUrl: 'images/ico_shadow.png',

iconSize:     [40, 40], // size of the icon
shadowSize:   [40, 40], // size of the shadow
iconAnchor:   [20, 40], // point of the icon which will correspond to marker's location
shadowAnchor: [20, 40],  // the same for the shadow
popupAnchor:  [0, -42] // point from which the popup should open relative to the iconAnchor
});

L.marker([33.672011040759955, 130.44192416870033], { icon: whiteIcon }).addTo(map).bindPopup('こんばんは！');

//アイコン
const PinkIcon = L.icon({
  iconUrl: 'images/ico_pink.png',
  shadowUrl: 'images/ico_shadow.png',

iconSize:     [40, 40], // size of the icon
shadowSize:   [40, 40], // size of the shadow
iconAnchor:   [20, 40], // point of the icon which will correspond to marker's location
shadowAnchor: [20, 40],  // the same for the shadow
popupAnchor:  [0, -42] // point from which the popup should open relative to the iconAnchor
});

L.marker([33.65970309943016, 130.4462666411624], { icon: PinkIcon }).addTo(map).bindPopup('1000-7');

// Open Street Map hot
L.tileLayer('https://{s}.tile.openstreetmap.fr/hot/{z}/{x}/{y}.png', {
  attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors, Tiles style by Humanitarian OpenStreetMap Team hosted by OpenStreetMap France'
}).addTo(map);

// クリック位置の緯度経度表示
const popup = L.popup();

function onMapClick(e) {
  popup
    .setLatLng(e.latlng)
    .setContent("ここは" + e.latlng.toString() + "です")
    .openOn(map);
}

map.on('click', onMapClick);

const circle = L.circle([33.669068, 130.444021], {
  color: 'red', //円の輪郭線の色
  fillColor: '#f03', //円の塗りつぶしの色
  fillOpacity: 0.3, //塗りつぶしの不透明度
  radius: 2000 //半径、メートルで指定
}).addTo(map);

// 多角形の表示
const polygon = L.polygon([
  [33.656352, 130.488052],
  [33.617192, 130.416985],
  [33.616907, 130.534058]
], {
  color: 'green',
  fillColor: 'rgba(110, 242, 39, 1)',
  fillOpacity: 0.3
}).addTo(map);