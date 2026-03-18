import { type CSSProperties, type ReactNode } from "react";
import Map from "ol/Map";
import View from "ol/View";
import type { ViewOptions } from "ol/View";
import { useRolMap } from "../hooks";
import "ol/ol.css";
import TileLayer from "ol/layer/Tile";
import { OSM } from "ol/source";

export type RolMapProps = {
  className?: string;
  style?: CSSProperties;
  viewOptions?: ViewOptions;
  children?: ReactNode;
};

export function RolMap({
  className,
  style,
  children,
  viewOptions,
}: RolMapProps) {
  const { setMap, setTarget } = useRolMap();
  
  const handleRef = (element: HTMLDivElement | null) => {
    if (element !== null) {
      // Mouting component
      setMap(
        new Map({
          target: element,
          view: new View({
            ...viewOptions,
          }),
          layers: [
            new TileLayer({
              
              source: new OSM(),
            }),
          ]
        }),
      );
    } else {
      // Unmouting component
      setTarget(undefined);
      setMap(null);
    }
  };

  return (
    <>
      <div
        ref={handleRef}
        className={className}
        style={{ width: "100%", height: "100%", ...style }}
      />
      {children}
    </>
  );
}
