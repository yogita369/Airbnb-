import "https://unpkg.com/maplibre-gl@4.7.1/dist/maplibre-gl.js";

const middleOfIndia = [77.2090, 28.6139];

async function getLocation() {
  try {
    const response = await fetch("http://ip-api.com/json/");
    const json = await response.json();
    if (typeof json.lat === "number" && typeof json.lon === "number") {
      return [json.lon, json.lat];
    }
  } catch (error) {}
  return middleOfIndia;
}

async function init() {
  const map = new maplibregl.Map({
    style: "/dark.json",
    style: "https://tiles.openfreemap.org/styles/liberty",
    center: middleOfIndia,
    zoom: 2,
    container: "map",
  });

  const location = await getLocation();
  if (location !== middleOfIndia) {
    map.flyTo({ center: location, zoom: 8 });

    new maplibregl.Popup({
      closeOnClick: false,
    })
      .setLngLat(location)
      .setHTML("<h3><i class=fa-brands fa-airbnb></i></h3>")
      .addTo(map);
  }
}

init();
