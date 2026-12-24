import { memo, useMemo, useRef, useState } from "react";
import { FiArrowUpRight, FiGlobe, FiMapPin, FiZoomIn, FiZoomOut } from "react-icons/fi";
import { feature } from "topojson-client";
import type { GeometryCollection, Topology } from "topojson-specification";
import map from "world-atlas/countries-110m.json";
import "./maps.css";

// Abdul's own places in India — pinpointed on the map. Press a pin or a
// card to zoom there, see the photo (where verified) and open Street View.
const places = [
  {
    id: "snu-chennai",
    name: "Shiv Nadar University Chennai",
    short: "SNU Chennai",
    tag: "College · Current",
    detail: "B.Tech AI & Data Science (2025–2029) · Rajiv Gandhi Salai, Kalavakkam, Chengalpattu",
    x: 80.1961,
    y: 12.7522,
    photo: "/places/snu-chennai.webp",
    query: "Shiv Nadar University Chennai, Kalavakkam",
  },
  {
    id: "goodluck-srikandapuram",
    name: "Good Luck Matric Hr. Sec. School",
    short: "Good Luck School",
    tag: "School · 12th Std",
    detail: "Higher Secondary (Class XII), 589/600 · Srikandapuram, Kuthalam, Mayiladuthurai",
    x: 79.5792,
    y: 10.9884,
    query: "Good Luck Matriculation Higher Secondary School Srikandapuram Mayiladuthurai",
  },
  {
    id: "nisha-therizhandur",
    name: "Nisha Matric Hr. Sec. School",
    short: "Nisha School",
    tag: "School · 10th Std",
    detail: "Secondary School (Class X) · Therizhandur, Kuthalam, Mayiladuthurai",
    x: 79.58,
    y: 11.04,
    query: "Nisha Matriculation Higher Secondary School Therizhandur Mayiladuthurai",
  },
];

function pathFor(polygon: number[][][]) {
  return polygon
    .map((ring) => "M" + ring.map(([x, y]) => x.toFixed(2) + "," + (-y).toFixed(2)).join("L") + "Z")
    .join("");
}
const atlas = map as unknown as Topology<{ countries: GeometryCollection }>;
const paths = feature(atlas, atlas.objects.countries).features.map((f) => {
  const shape = f.geometry;
  return shape.type === "Polygon"
    ? pathFor(shape.coordinates)
    : shape.type === "MultiPolygon"
      ? shape.coordinates.map(pathFor).join("")
      : "";
});

const Land = memo(function Land() {
  return (
    <g className="land">
      {paths.map((d, i) => (
        <path key={i} d={d} fillRule="evenodd" />
      ))}
    </g>
  );
});

export default function Maps() {
  const [place, setPlace] = useState<(typeof places)[number] | null>(null);
  const [region, setRegion] = useState(false);
  const atlasRef = useRef<HTMLDivElement>(null);
  function selectPlace(p: (typeof places)[number]) {
    setPlace(p);
    setRegion(false);
    requestAnimationFrame(() =>
      atlasRef.current?.scrollIntoView({ behavior: "smooth", block: "center" }),
    );
  }
  function showAll() {
    setPlace(null);
    setRegion(false);
  }
  const view = useMemo(
    () =>
      place
        ? { x: place.x, y: place.y, scale: 30 }
        : region
          ? { x: 79.9, y: 11.9, scale: 12 }
          : { x: 80, y: 20.5, scale: 5 },
    [place, region],
  );
  return (
    <section className="maps">
      <div className="map-title">
        <FiGlobe />
        <h1>Maps</h1>
        <span>Abdul's places in India</span>
      </div>
      <div className="map-layout">
        <div className="atlas" ref={atlasRef}>
          <svg viewBox="-180 -90 360 180" aria-hidden="true">
            <g style={{ transform: `scale(${view.scale}) translate(${-view.x}px,${view.y}px)` }}>
              <Land />
            </g>
          </svg>
          {places.map((p) => {
            const left = 50 + ((p.x - view.x) * view.scale) / 3.6;
            const top = 50 - ((p.y - view.y) * view.scale) / 1.8;
            if (left < -3 || left > 103 || top < -3 || top > 103) return null;
            // The two school villages are ~6 km apart, so their pins overlap
            // when zoomed in — nudge them sideways so both stay pressable.
            const offsetX =
              view.scale >= 10
                ? p.id === "goodluck-srikandapuram"
                  ? -22
                  : p.id === "nisha-therizhandur"
                    ? 22
                    : 0
                : 0;
            return (
              <button
                key={p.id}
                type="button"
                className={"place-dot" + (place?.id === p.id ? " selected" : "")}
                style={{
                  left: left + "%",
                  top: top + "%",
                  zIndex: place?.id === p.id ? 6 : 3,
                  opacity: place && place.id !== p.id ? 0.7 : 1,
                  transform: offsetX
                    ? `translate(calc(-50% + ${offsetX}px), -92%)`
                    : undefined,
                }}
                onClick={() => selectPlace(p)}
                aria-label={`Zoom to ${p.name}`}
                title={p.name}
              >
                <FiMapPin aria-hidden="true" />
                {place && <span>{p.short}</span>}
              </button>
            );
          })}
          <button
            type="button"
            className="icon"
            aria-label={place || region ? "Show all of India" : "Zoom to Tamil Nadu places"}
            onClick={() => (place || region ? showAll() : setRegion(true))}
          >
            {place || region ? <FiZoomOut /> : <FiZoomIn />}
          </button>
          <span>Natural Earth</span>
        </div>
        <div className="place-panel">
          {place ? (
            <>
              <div className="place-panel-score">
                <span>{place.tag}</span>
                <button type="button" className="place-back" onClick={showAll}>
                  All places
                </button>
              </div>
              {"photo" in place && place.photo && (
                <img className="place-photo" src={place.photo} alt={place.name} />
              )}
              <h2>{place.name}</h2>
              <p>{place.detail}</p>
              <p className="place-coords">
                {place.y.toFixed(4)}° N, {place.x.toFixed(4)}° E · India
              </p>
              <div className="place-actions">
                <a
                  className="primary"
                  href={`https://www.google.com/maps/@?api=1&map_action=pano&viewpoint=${place.y},${place.x}`}
                  target="_blank"
                  rel="noreferrer"
                >
                  Street View <FiArrowUpRight aria-hidden="true" />
                </a>
                <a
                  href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(place.query)}`}
                  target="_blank"
                  rel="noreferrer"
                >
                  Open in Google Maps <FiArrowUpRight aria-hidden="true" />
                </a>
                {place.id === "goodluck-srikandapuram" && (
                  <a
                    href="/newsletter/good-luck-newsletter-may-2025.pdf"
                    target="_blank"
                    rel="noreferrer"
                  >
                    12th result in the school newsletter (PDF) <FiArrowUpRight aria-hidden="true" />
                  </a>
                )}
              </div>
              <p className="place-note">
                Street View opens the nearest photographed road to the pin. Small village roads may
                not have coverage yet — Google Maps still shows the exact spot.
              </p>
            </>
          ) : (
            <>
              <div className="place-panel-score">
                <span>India · 3 pinpoints</span>
              </div>
              <h2>Three places, one journey</h2>
              <p>
                These are the places that shaped Abdul's journey — his college in Chennai and his
                two schools in Mayiladuthurai district, Tamil Nadu.
              </p>
              <p className="place-coords">Chennai · Srikandapuram · Therizhandur</p>
              <p>
                Press a pin on the map or a card below to zoom there — with the photo and Street
                View for each place.
              </p>
            </>
          )}
        </div>
      </div>
      <div className="places">
        <div className="places-head">
          <FiMapPin aria-hidden="true" />
          <h2>Abdul's places</h2>
          <span>India · pinpointed — press a card or a pin</span>
        </div>
        <div className="place-cards">
          {places.map((p) => (
            <button
              key={p.id}
              type="button"
              className={"place-card" + (place?.id === p.id ? " selected" : "")}
              onClick={() => selectPlace(p)}
              aria-pressed={place?.id === p.id}
            >
              <span className="place-tag">{p.tag}</span>
              <strong>{p.name}</strong>
              <span>{p.detail}</span>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
