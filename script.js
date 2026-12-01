// JavaScript

// 地図の中心とズームレベル
const map = L.map('map').setView(
  [33.67345752177457, 130.44140661378802],
  15
);

// OpenStreetMapを読み込む
L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
  maxZoom: 19,
  attribution: '&copy; OpenStreetMap'
}).addTo(map);

// オリジナルのピン画像を作成
const pinImage = 'data:image/svg+xml;charset=UTF-8,' +
  encodeURIComponent(`
    <svg xmlns="http://www.w3.org/2000/svg"
         width="40" height="40" viewBox="0 0 40 40">
      <path d="M20 2 C10 2 4 10 4 19 C4 29 20 39 20 39
               C20 39 36 29 36 19 C36 10 30 2 20 2Z"
            fill="#d78da9" stroke="#ffffff" stroke-width="2"/>
      <circle cx="20" cy="18" r="6" fill="#ffffff"/>
    </svg>
  `);

// アイコンの設定
const originalIcon = L.icon({
  iconUrl: pinImage,
  iconSize: [40, 40],
  iconAnchor: [20, 40],
  popupAnchor: [0, -40]
});

// マーカーを表示
const marker = L.marker(
  [33.67345752177457, 130.44140661378802],
  { icon: originalIcon }
).addTo(map);

// 吹き出しの設定
marker.bindPopup(
  '<b>九州産業大学</b><br>My University Map'
).openPopup();

// 地図をクリックしたときに緯度・経度を表示
map.on('click', function(e) {
  L.popup()
    .setLatLng(e.latlng)
    .setContent(
      'ここは ' + e.latlng.lat.toFixed(6) +
      ', ' + e.latlng.lng.toFixed(6) + ' です'
    )
    .openOn(map);
});
