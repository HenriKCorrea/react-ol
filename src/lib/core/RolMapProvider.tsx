import { useMemo, useRef, type PropsWithChildren } from "react";
import Map from "ol/Map";
import { RolMapContext } from "./RolMapContext";

export type RolMapProviderProps = PropsWithChildren;

export function RolMapProvider({ children }: RolMapProviderProps) {
  const mapRef = useRef<Map | null>(null);

  const value = useMemo(
    () => ({
      setMap: (nextMap: Map | null) => {
          mapRef.current?.dispose();
          mapRef.current = nextMap;
      },
      setTarget: (target: Parameters<Map["setTarget"]>[0]) => {
        mapRef.current?.setTarget(target);
      },
      addLayer: (layer: Parameters<Map["addLayer"]>[0]) => {
        mapRef.current?.addLayer(layer);
      },
      removeLayer: (layer: Parameters<Map["removeLayer"]>[0]) => {
        return mapRef.current?.removeLayer(layer);
      },
    }),
    [],
  );

  return (
    <RolMapContext.Provider value={value}>{children}</RolMapContext.Provider>
  );
}
