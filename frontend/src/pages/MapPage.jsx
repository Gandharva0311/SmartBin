import { MapContainer, TileLayer, CircleMarker, Popup } from "react-leaflet";
import { demoBins } from "../data/demoBins.js";
import StatusBadge from "../components/StatusBadge.jsx";

export default function MapPage() {
  return (
    <>
      <div className="page-intro"><div><p className="eyebrow">GEOSPATIAL MONITORING</p><h2>City bin map</h2><p className="subtle">Explore sample bin locations and their simulated availability.</p></div><span className="map-key"><i className="key-dot green-dot" /> Available <i className="key-dot amber-dot" /> Almost full <i className="key-dot red-dot" /> Full</span></div>
      <section className="panel map-panel">
        <MapContainer center={[12.9716, 77.5946]} zoom={13} scrollWheelZoom className="smart-map">
          <TileLayer
            attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          />
          {demoBins.map((bin) => (
            <CircleMarker
              key={bin.id}
              center={[bin.lat, bin.lng]}
              radius={9}
              pathOptions={{
                color: bin.fill >= 90 ? "#c65e50" : bin.fill >= 75 ? "#b17d20" : "#338355",
                fillColor: bin.fill >= 90 ? "#dc7565" : bin.fill >= 75 ? "#e6b34d" : "#55ad78",
                fillOpacity: 0.9,
                weight: 2,
              }}
            >
              <Popup>
                <div className="map-popup"><strong>{bin.id} · {bin.name}</strong><p>{bin.category} waste · {bin.fill}% full</p><StatusBadge status={bin.status} /></div>
              </Popup>
            </CircleMarker>
          ))}
        </MapContainer>
      </section>
      <p className="demo-note">Map points are illustrative demo coordinates around Bengaluru. Replace them with verified pilot-area locations before public use. Follow OpenStreetMap tile usage policies.</p>
    </>
  );
}
