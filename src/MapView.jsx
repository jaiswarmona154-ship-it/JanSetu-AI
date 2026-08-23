import {
  MapContainer,
  TileLayer,
  CircleMarker,
  Popup,
} from "react-leaflet";

import "leaflet/dist/leaflet.css";

function MapView({ requests }) {
  return (
    <MapContainer
      center={[22.5, 78.9]}
      zoom={5}
      style={{ height: "500px", width: "100%", borderRadius: "12px" }}
    >
      <TileLayer
        attribution='&copy; OpenStreetMap contributors'
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
      />

      {requests.map((request) => (
        <CircleMarker
          key={request.id}
          center={[request.lat, request.lng]}
          radius={request.priority >= 80 ? 12 : 8}
          pathOptions={{
            color:
              request.priority >= 80
                ? "red"
                : request.priority >= 60
                ? "orange"
                : "green",
            fillOpacity: 0.7,
          }}
        >
          <Popup>
            <strong>
              {request.state} — {request.district}
            </strong>

            <br />

            Category: {request.category}

            <br />

            Urgency: {request.urgency}

            <br />

            Priority: {request.priority}/100
          </Popup>
        </CircleMarker>
      ))}
    </MapContainer>
  );
}

export default MapView;