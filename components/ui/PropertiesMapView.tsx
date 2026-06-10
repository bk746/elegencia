"use client";

import { useCallback, useEffect, useRef } from "react";
import L from "leaflet";
import { MapContainer, Marker, TileLayer, useMap, ZoomControl } from "react-leaflet";
import type { Property } from "@/types/property";
import "leaflet/dist/leaflet.css";

function createDotMarkerIcon(property: Property, selected: boolean) {
  const color = property.type === "villa" ? "#FF3B30" : "#FFCC00";
  const size = selected ? 15 : 11;

  return L.divIcon({
    className: "leaflet-dot-marker",
    html: `<span class="${selected ? "apple-map-marker apple-map-marker--active" : "apple-map-marker"}" style="
      width:${size}px;
      height:${size}px;
      background:${color};
    "></span>`,
    iconSize: [size, size],
    iconAnchor: [size / 2, size / 2],
  });
}

function filterByBounds(properties: Property[], bounds: L.LatLngBounds) {
  return properties.filter((p) =>
    bounds.contains([p.coordinates.lat, p.coordinates.lng]),
  );
}

function MapResizer() {
  const map = useMap();

  useEffect(() => {
    const resize = () => map.invalidateSize();

    resize();
    const t1 = window.setTimeout(resize, 100);
    const t2 = window.setTimeout(resize, 450);

    window.addEventListener("resize", resize);

    return () => {
      window.clearTimeout(t1);
      window.clearTimeout(t2);
      window.removeEventListener("resize", resize);
    };
  }, [map]);

  return null;
}

function MapBoundsWatcher({
  properties,
  onVisibleChange,
}: {
  properties: Property[];
  onVisibleChange: (visible: Property[]) => void;
}) {
  const map = useMap();
  const onVisibleChangeRef = useRef(onVisibleChange);

  useEffect(() => {
    onVisibleChangeRef.current = onVisibleChange;
  }, [onVisibleChange]);

  useEffect(() => {
    const update = () => {
      const visible = filterByBounds(properties, map.getBounds());
      onVisibleChangeRef.current(visible);
    };

    update();
    map.on("moveend", update);
    map.on("zoomend", update);

    return () => {
      map.off("moveend", update);
      map.off("zoomend", update);
    };
  }, [map, properties]);

  return null;
}

function MapAnimator({ properties, enabled }: { properties: Property[]; enabled: boolean }) {
  const map = useMap();
  const hasAnimated = useRef(false);

  useEffect(() => {
    if (!enabled || properties.length === 0 || hasAnimated.current) return;

    hasAnimated.current = true;
    map.invalidateSize();
    map.setView([43.5, 6.5], 8);

    const bounds = L.latLngBounds(
      properties.map((p) => [p.coordinates.lat, p.coordinates.lng] as [number, number]),
    );

    const timer = window.setTimeout(() => {
      map.invalidateSize();
      map.flyToBounds(bounds, {
        padding: [48, 48],
        maxZoom: 11,
        duration: 1.4,
        easeLinearity: 0.25,
      });
    }, 500);

    return () => window.clearTimeout(timer);
  }, [map, properties, enabled]);

  return null;
}

function MapFocus({ property }: { property: Property | null }) {
  const map = useMap();

  useEffect(() => {
    if (!property) return;

    map.flyTo([property.coordinates.lat, property.coordinates.lng], 13, {
      duration: 0.9,
      easeLinearity: 0.25,
    });
  }, [map, property]);

  return null;
}

function MapSearchFocus({
  properties,
  focusKey,
}: {
  properties: Property[];
  focusKey: number;
}) {
  const map = useMap();
  const lastKey = useRef(-1);

  useEffect(() => {
    if (focusKey === lastKey.current) return;
    lastKey.current = focusKey;

    if (properties.length === 0) return;

    const bounds = L.latLngBounds(
      properties.map((p) => [p.coordinates.lat, p.coordinates.lng] as [number, number]),
    );

    map.flyToBounds(bounds, {
      padding: [72, 72],
      maxZoom: 12,
      duration: 1.1,
      easeLinearity: 0.25,
    });
  }, [map, properties, focusKey]);

  return null;
}

type PropertiesMapViewProps = {
  properties: Property[];
  visibleProperties: Property[];
  selectedId: string | null;
  onSelect: (id: string) => void;
  onVisibleChange: (visible: Property[]) => void;
  animateOnMount?: boolean;
  searchFocusKey?: number;
};

export default function PropertiesMapView({
  properties,
  visibleProperties,
  selectedId,
  onSelect,
  onVisibleChange,
  animateOnMount = true,
  searchFocusKey = 0,
}: PropertiesMapViewProps) {
  const selectedProperty = properties.find((p) => p.id === selectedId) ?? null;

  const handleVisibleChange = useCallback(
    (visible: Property[]) => onVisibleChange(visible),
    [onVisibleChange],
  );

  return (
    <div className="apple-map-shell relative h-full w-full">
      <MapContainer
        center={[43.5, 6.5]}
        zoom={8}
        scrollWheelZoom
        attributionControl={false}
        zoomControl={false}
        fadeAnimation
        className="apple-map h-full w-full"
        style={{ height: "100%", width: "100%", background: "#f5f5f7" }}
      >
        <ZoomControl position="bottomright" />
        <MapResizer />
        <TileLayer
          attribution=""
          url="https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}"
          maxZoom={19}
          maxNativeZoom={18}
          detectRetina
        />
        <TileLayer
          attribution=""
          url="https://{s}.basemaps.cartocdn.com/light_only_labels/{z}/{x}/{y}{r}.png"
          subdomains={["a", "b", "c", "d"]}
          maxZoom={20}
          detectRetina
          opacity={0.42}
        />
        <MapAnimator properties={properties} enabled={animateOnMount && searchFocusKey === 0} />
        <MapSearchFocus properties={properties} focusKey={searchFocusKey} />
        <MapBoundsWatcher properties={properties} onVisibleChange={handleVisibleChange} />
        <MapFocus property={selectedProperty} />
        {visibleProperties.map((property) => (
          <Marker
            key={property.id}
            position={[property.coordinates.lat, property.coordinates.lng]}
            icon={createDotMarkerIcon(property, selectedId === property.id)}
            eventHandlers={{
              click: () => onSelect(property.id),
            }}
          />
        ))}
      </MapContainer>
      <div className="apple-map-vignette pointer-events-none absolute inset-0 z-[400]" aria-hidden />
    </div>
  );
}
