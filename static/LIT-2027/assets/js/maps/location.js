// Map of the location page (`map.script` in location/index.md): markers for
// the entrance and the car park. Leaflet is available as `L`. The theme does
// not ship Leaflet's marker images, so the markers are circles with a label.
// On touch screens one finger scrolls the page instead of moving the map
// (the map is as wide as a phone screen); two fingers zoom, and the buttons
// zoom and return to the venue.
const markers = [
  { lat: 48.358637, lon: 10.906339, text: "Eingang" },
  { lat: 48.35828, lon: 10.90769, text: "Parkplatz", link: "https://maps.app.goo.gl/BqsNDStCY3u9NvVHA" },
];

export default function (map) {
  if (window.matchMedia("(pointer: coarse)").matches) {
    map.dragging.disable();
  }

  for (const m of markers) {
    const popup = m.link ? `${m.text} (<a href="${m.link}">Google Maps</a>)` : m.text;
    L.circleMarker([m.lat, m.lon], { radius: 8 })
      .bindTooltip(m.text, { permanent: true, direction: "right", offset: [8, 0] })
      .bindPopup(popup)
      .addTo(map);
  }
}
