let map;
let marker;

function initMap() {
  map = new google.maps.Map(document.getElementById("map"), {
    center: { lat: 0, lng: 0 },
    zoom: 13,
  });
}

document.getElementById("get-location").addEventListener("click", getLocation);

function getLocation() {
  if (!navigator.geolocation) {
    alert("Geolocation is not supported by your browser");
    return;
  }

  navigator.geolocation.getCurrentPosition(
    (position) => {
      const lat = position.coords.latitude;
      const lng = position.coords.longitude;
      const location = { lat, lng };

      map.setCenter(location);

      if (marker) {
        marker.setPosition(location);
      } else {
        marker = new google.maps.Marker({
          position: location,
          map: map,
          title: "You are here",
        });
      }

      const infoWindow = new google.maps.InfoWindow({
        content: "<h3>You are here</h3>",
      });
      infoWindow.open(map, marker);
    },
    () => {
      alert("Unable to retrieve your location");
    }
  );
}
