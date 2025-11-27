import React, { useEffect, useState } from "react";
import { MapContainer, TileLayer, Marker, Popup, Polyline } from "react-leaflet";
import L from "leaflet";
import "leaflet/dist/leaflet.css";

// Fix default marker icon issue in Leaflet
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png",
  iconUrl: "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png",
  shadowUrl: "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png",
});

export default function MyMap() {
  const [userPosition, setUserPosition] = useState(null);

  // 📍 Destination (set any coordinates you want)
  const destination = {
    lat: 6.586,
    lng: 3.4,  // Lagos Island (example)
  };

  useEffect(() => {
  if (!navigator.geolocation) {
    console.log("Geolocation not supported");
    return;
  }

  const watchId = navigator.geolocation.watchPosition(
    (pos) => {
      setUserPosition({
        lat: pos.coords.latitude,
        lng: pos.coords.longitude,
      });
    },
    (err) => console.log("Location error:", err),
    {
      enableHighAccuracy: true,
      maximumAge: 0,
      timeout: 5000,
    }
  );

  // cleanup when component unmounts
  return () => navigator.geolocation.clearWatch(watchId);
}, []);


  if (!userPosition) return <p>Finding your location… 🧭</p>;

  const routePoints = [
    [userPosition.lat, userPosition.lng],
    [destination.lat, destination.lng],
  ];

  return (
    <MapContainer center={userPosition} zoom={13} style={{ height: "100vh", width: "100%" }}>
      <TileLayer
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
      />

      {/* 👤 You */}
      <Marker position={userPosition}>
        <Popup>You are here</Popup>
      </Marker>

      {/* 🎯 Destination */}
      <Marker position={destination}>
        <Popup>Destination</Popup>
      </Marker>

      {/* 🪢 Route Line */}
      <Polyline positions={routePoints} />
    </MapContainer>
  );
}
