import { useEffect, useMemo, useRef } from "react";
import { MapContainer, TileLayer, GeoJSON, Marker, Popup } from "react-leaflet";
import L from "leaflet";
import indiaStates from "../data/indiaStates.json";
import "leaflet/dist/leaflet.css";

const BRAND_GOLD = "#c9a24d";
const BRAND_GOLD_DEEP = "#8f742f";
const DIM_FILL = "#e9e9e9";
const DIM_STROKE = "#c8c8c8";

const normalize = (name = "") => name.toLowerCase().replace(/[\s_()-]/g, "");

const CANDIDATE_KEYS = [
  "NAME_1",
  "name",
  "NAME",
  "st_nm",
  "ST_NM",
  "state",
  "State",
  "STATE",
  "st_name",
  "name_1",
];

const STATE_NAME_MAP = {
  Odisha: ["odisha", "orissa"],
  Jharkhand: ["jharkhand"],
  "West Bengal": ["westbengal"],
  Assam: ["assam"],
};

// Head office coordinates — Niladri Vihar, Bhubaneswar
const HQ_POSITION = [20.3149, 85.8189];
const HQ_LABEL = "Head Office";
const HQ_ADDRESS = "S3/334, Niladri Vihar, Bhubaneswar, Odisha";

// Custom gold pin icon (matches brand color, no external image needed)
const hqIcon = L.divIcon({
  className: "hq-marker",
  html: `
    <div class="hq-marker-pin">
      <div class="hq-marker-pulse"></div>
    </div>
  `,
  iconSize: [26, 26],
  iconAnchor: [13, 13],
});

function detectNameKey(geojson) {
  if (!geojson?.features?.length) return "NAME_1";

  for (const key of CANDIDATE_KEYS) {
    const found = geojson.features.some((f) => {
      const val = f.properties?.[key];
      if (typeof val !== "string") return false;
      const n = normalize(val);
      return n === "odisha" || n === "orissa";
    });
    if (found) return key;
  }

  const sample = geojson.features[0]?.properties || {};
  const fallback = Object.keys(sample).find(
    (k) => typeof sample[k] === "string"
  );
  return fallback || "NAME_1";
}

export default function RegionsMapLeaflet({ activeRegion }) {
  const geoJsonRef = useRef();
  const nameKey = useMemo(() => detectNameKey(indiaStates), []);

  const styleFeature = (feature) => {
    const rawName = feature.properties?.[nameKey] || "";
    const geoName = normalize(rawName);

    const isActive =
      activeRegion === "ALL"
        ? Object.values(STATE_NAME_MAP).flat().includes(geoName)
        : (STATE_NAME_MAP[activeRegion] || []).includes(geoName);

    return {
      fillColor: isActive ? BRAND_GOLD : DIM_FILL,
      weight: isActive ? 2.5 : 0.8,
      opacity: 1,
      color: isActive ? BRAND_GOLD_DEEP : DIM_STROKE,
      fillOpacity: isActive ? 0.75 : 0.4,
    };
  };

  useEffect(() => {
    if (geoJsonRef.current) {
      geoJsonRef.current.eachLayer((layer) => {
        if (layer.feature) {
          layer.setStyle(styleFeature(layer.feature));
        }
      });
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [activeRegion, nameKey]);

  return (
    <MapContainer
      center={[22.5, 82.8]}
      zoom={4.6}
      scrollWheelZoom={false}
      className="regions-map"
    >
      <TileLayer
        attribution="&copy; OpenStreetMap contributors"
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
      />
      <GeoJSON data={indiaStates} style={styleFeature} ref={geoJsonRef} />

      <Marker
        position={HQ_POSITION}
        icon={hqIcon}
        eventHandlers={{
          add: (e) => {
            // Fires the instant Leaflet actually attaches this marker
            // to the map — the reliable point to open its popup.
            e.target.openPopup();
          },
        }}
      >
        <Popup autoClose={false} closeOnClick={false}>
          <strong>{HQ_LABEL}</strong>
          <br />
          {HQ_ADDRESS}
        </Popup>
      </Marker>
    </MapContainer>
  );
}