"use strict";

(() => {
  const container = document.querySelector("#arrival-map");
  const leaflet = window.L;
  if (!container || !leaflet) return;

  const hotel = [32.239589, 76.3265055];
  const stops = Array.from(document.querySelectorAll("[data-travel-point]"), (row) => ({
    heading: row.querySelector("h3"),
    location: row.dataset.travelPoint.split(",").map(Number),
    origin: row.dataset.travelOrigin || row.dataset.travelPoint,
    distance: row.querySelector(".distance-value").textContent.trim()
  }));
  container.hidden = false;

  const map = leaflet.map(container, { scrollWheelZoom: false, zoomSnap: .5 });
  const tiles = leaflet.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
    attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
    maxZoom: 19
  });
  map.fitBounds([hotel, ...stops.map(({ location }) => location)], { padding: [27, 40] });
  tiles.addTo(map);

  function addPin(location, label, badge, isHotel = false) {
    const size = isHotel ? 34 : 28;
    const icon = leaflet.divIcon({
      className: isHotel ? "travel-map-pin travel-map-pin--hotel" : "travel-map-pin",
      html: badge,
      iconSize: [size, size],
      popupAnchor: [0, -size / 2]
    });
    const marker = leaflet.marker(location, { icon, title: label }).addTo(map);
    marker.getElement().setAttribute("aria-label", label);
    return marker;
  }

  function popupContent(name, detail, url) {
    const content = document.createElement("div");
    const title = document.createElement("strong");
    title.textContent = name;
    const description = document.createElement("p");
    description.textContent = detail;
    const directions = document.createElement("a");
    directions.href = url;
    directions.target = "_blank";
    directions.rel = "noopener noreferrer";
    directions.textContent = "Directions to CL Tower";
    content.append(title, description, directions);
    return content;
  }

  function directionsUrl(origin) {
    const url = new URL("https://www.google.com/maps/dir/");
    url.searchParams.set("api", "1");
    url.searchParams.set("destination", "CL Tower, near KCC Bank, Meethanala, McLeod Ganj, Dharamshala");
    if (origin) url.searchParams.set("origin", origin);
    return url.href;
  }

  addPin(hotel, "CL Tower", "CL", true).bindPopup(
    popupContent("CL Tower", "McLeod Ganj, Dharamshala", window.CL_TOWER?.googleMapsDirectionsUrl || directionsUrl())
  );

  stops.forEach(({ heading, location, origin, distance }, index) => {
    const name = heading.textContent.trim();
    const number = String(index + 1);
    const marker = addPin(location, name + ", " + distance + " from CL Tower", number);
    marker.bindPopup(popupContent(name, distance + " from CL Tower", directionsUrl(origin)));

    const button = document.createElement("button");
    button.type = "button";
    button.className = "travel-stop-button";
    button.setAttribute("aria-label", "Show " + name + " on map");
    button.setAttribute("aria-controls", container.id);
    const badge = document.createElement("span");
    badge.className = "travel-stop-number";
    badge.setAttribute("aria-hidden", "true");
    badge.textContent = number;
    button.append(badge, name);
    heading.replaceChildren(button);
    button.addEventListener("click", () => {
      if (!map.getBounds().contains(location)) map.panTo(location, { animate: false });
      marker.openPopup();
      container.scrollIntoView({ block: "nearest" });
      marker.getElement().focus({ preventScroll: true });
    });
  });
})();
