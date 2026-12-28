/* Get Directions — a real map (Leaflet 1.9.4), styled as Ferrari's dealer maps (DWS):
   dark and monochrome (OpenStreetMap tiles, turned grey and dark in CSS on the tile
   pane only, so the pin keeps its red), the standard red
   dot pin only, the details in the floating card. The pin is tied to the dealership's
   coordinates, so it stays on it while the map is panned or zoomed.
   - the wheel zooms only after the map is clicked or focused, so the page scrolls freely
   - desktop: the dealership sits 265px right of the middle, clear of the card
   - reduced motion: no zoom or pan animation
   Without JavaScript the card still carries the address and the route. */
(function () {
  'use strict';
  var el = document.getElementById('dir-map');
  if (!el || !window.L) return;
  var DEALER = [18.4217456, -66.096962];
  var still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var phone = window.matchMedia('(max-width: 48rem)');

  var map = L.map(el, {
    center: DEALER, zoom: 16, minZoom: 11, maxZoom: 19,
    zoomControl: false, scrollWheelZoom: false, attributionControl: true,
    zoomAnimation: !still, fadeAnimation: !still, markerZoomAnimation: !still, inertia: !still,
  });
  L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
    maxZoom: 19,
    attribution: '&copy; <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">OpenStreetMap</a> contributors',
  }).addTo(map);
  map.attributionControl.setPrefix(false);
  L.control.zoom({ position: 'bottomright', zoomInTitle: 'Zoom in', zoomOutTitle: 'Zoom out' }).addTo(map);

  var pin = L.marker(DEALER, {
    icon: L.divIcon({ className: 'pr-dir__pin', iconSize: [18, 18], iconAnchor: [9, 9] }),
    title: 'Ferrari Puerto Rico', alt: 'Ferrari Puerto Rico', keyboard: false, interactive: false,
  }).addTo(map);

  /* frame the dealership: in the middle on a phone, right of the card on a desktop */
  function frame() {
    map.invalidateSize({ pan: false });
    map.setView(DEALER, phone.matches ? 15 : 16, { animate: false });
    if (!phone.matches) map.panBy([-265, 0], { animate: false });
  }
  frame();
  if (phone.addEventListener) phone.addEventListener('change', frame);

  /* the wheel zooms once the visitor has chosen the map, and stops when they leave it */
  map.on('click focus', function () { map.scrollWheelZoom.enable(); });
  el.addEventListener('mouseleave', function () { map.scrollWheelZoom.disable(); });
  map.on('blur', function () { map.scrollWheelZoom.disable(); });
})();
