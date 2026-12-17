"use client";

import { useId } from "react";

type LabVisualProps = {
  type: "terrain" | "points" | "landcover" | "model";
};

const meshRows = Array.from({ length: 10 }, (_, row) => {
  const y = 110 + row * 22;
  const points = Array.from({ length: 18 }, (_, column) => {
    const x = 56 + column * 34;
    const height = Math.round(
      Math.sin(column * 0.52 + row * 0.17) * 18 +
      Math.cos(column * 0.21 - row * 0.3) * 11,
    );
    return `${x},${y - height}`;
  });
  return `M${points.join(" L")}`;
});

const pointCloud = Array.from({ length: 150 }, (_, index) => {
  const column = index % 15;
  const row = Math.floor(index / 15);
  const x = 94 + column * 35 + (row % 2) * 6;
  const terrain = Math.round(
    70 +
    row * 21 -
    Math.sin(column * 0.47 + row * 0.2) * 25 -
    Math.cos(column * 0.28) * 13,
  );
  return { x, y: terrain, color: row < 3 ? "#96b3a5" : row > 7 ? "#bd9b6b" : "#83a9bf" };
});

const landcoverBlocks = Array.from({ length: 117 }, (_, index) => {
  const column = index % 13;
  const row = Math.floor(index / 13);
  const x = 38 + column * 47;
  const y = 56 + row * 31;
  let fill = "#526b55";
  if ((column > 7 && row < 4) || (column < 3 && row > 5)) fill = "#a88a5e";
  if (row === 3 && column > 3 && column < 10) fill = "#76866c";
  if ((column + row * 2) % 11 === 0) fill = "#536f86";
  return { x, y, fill };
});

function TerrainVisual() {
  const id = useId().replace(/:/g, "");
  const contourLines = Array.from({ length: 8 }, (_, index) => {
    const y = 90 + index * 29;
    const shift = index * 4;
    return `M${48 + shift} ${y + 28} C150 ${y - 24} 206 ${y + 44} 296 ${y + 8} S430 ${y - 34} 516 ${y + 6} S604 ${y + 32} 650 ${y - 6}`;
  });

  return (
    <svg viewBox="0 0 680 340" role="img" aria-label="Illustrative terrain mesh and contour lines">
      <defs>
        <linearGradient id={`terrain-shade-${id}`} x1="0" y1="0" x2="1" y2="1">
          <stop stopColor="#638170" stopOpacity=".84" />
          <stop offset=".48" stopColor="#3d5861" stopOpacity=".58" />
          <stop offset="1" stopColor="#1b2c37" stopOpacity=".9" />
        </linearGradient>
        <pattern id={`terrain-grid-${id}`} width="24" height="24" patternUnits="userSpaceOnUse">
          <path d="M24 0H0V24" fill="none" stroke="#bfd3cc" strokeOpacity=".12" />
        </pattern>
      </defs>
      <path d="M28 247 113 165l81 31 89-99 94 82 84-45 102 73 91-25v117H28z" fill={`url(#terrain-shade-${id})`} />
      {contourLines.map((path) => <path key={path} d={path} fill="none" stroke="#c7d7c3" strokeOpacity=".38" strokeWidth="1.3" />)}
      <path d="M28 247 113 165l81 31 89-99 94 82 84-45 102 73 91-25v117H28z" fill={`url(#terrain-grid-${id})`} />
      <g fill="none" stroke="#9ebdc5" strokeOpacity=".58" strokeWidth="1">
        {meshRows.map((path) => <path key={path} d={path} />)}
      </g>
      <path d="M28 277h624M54 290h570" stroke="#c5cdd8" strokeOpacity=".18" />
      <text x="34" y="32" className="svg-annotation">DIGITAL ELEVATION MODEL · ILLUSTRATIVE</text>
      <text x="516" y="322" className="svg-annotation">RELIEF / SURFACE</text>
    </svg>
  );
}

function PointVisual() {
  return (
    <svg viewBox="0 0 680 340" role="img" aria-label="Illustrative topographic point cloud">
      <path d="M25 260 107 208l85 20 86-100 88 61 85-35 104 70 100-23v96H25z" fill="#26353b" />
      <path d="M32 262c80-52 126-22 184-34s74-96 139-95 91 49 150 45 97 36 142 30" fill="none" stroke="#a3baaa" strokeOpacity=".3" strokeWidth="1" />
      <g>
        {pointCloud.map((point, index) => (
          <circle
            key={index}
            className="point-sample"
            cx={point.x}
            cy={point.y}
            r={index % 9 === 0 ? 2.3 : 1.4}
            fill={point.color}
            style={{ animationDelay: `${(index % 23) * -0.13}s` }}
          />
        ))}
      </g>
      <path d="M33 285h616M55 296h568" stroke="#c5cdd8" strokeOpacity=".19" />
      <text x="34" y="32" className="svg-annotation">POINT DENSITY · CONCEPT</text>
      <text x="516" y="322" className="svg-annotation">SAMPLE / ELEVATION</text>
    </svg>
  );
}

function LandcoverVisual() {
  return (
    <svg viewBox="0 0 680 340" role="img" aria-label="Illustrative land-cover classification raster">
      <rect x="28" y="42" width="624" height="254" fill="#18241f" />
      <g>
        {landcoverBlocks.map((block, index) => (
          <rect
            key={index}
            className="classification-cell"
            x={block.x}
            y={block.y}
            width="44"
            height="28"
            rx="1"
            fill={block.fill}
            style={{ animationDelay: `${(index % 19) * -0.17}s` }}
          />
        ))}
      </g>
      <path d="M62 237c96-26 144-72 227-59s131 38 204-9 109-21 143-44" fill="none" stroke="#6fa9c1" strokeWidth="4" strokeOpacity=".9" />
      <path d="M62 237c96-26 144-72 227-59s131 38 204-9 109-21 143-44" fill="none" stroke="#d2e8e4" strokeWidth="1" strokeDasharray="3 7" />
      <text x="34" y="32" className="svg-annotation">LAND-COVER CLASSES · ILLUSTRATIVE</text>
      <g className="landcover-legend">
        <rect x="42" y="308" width="8" height="8" fill="#526b55" /><text x="56" y="316" className="svg-annotation">VEGETATION</text>
        <rect x="164" y="308" width="8" height="8" fill="#a88a5e" /><text x="178" y="316" className="svg-annotation">BARE / BUILT</text>
        <rect x="298" y="308" width="8" height="8" fill="#536f86" /><text x="312" y="316" className="svg-annotation">WATER</text>
      </g>
    </svg>
  );
}

function ModelVisual() {
  return (
    <svg viewBox="0 0 680 340" role="img" aria-label="Illustrative spatial modelling workflow">
      <path className="model-flow" d="M130 161h132m58 0h132" fill="none" stroke="#7ea9c2" strokeWidth="1.5" strokeDasharray="6 7" />
      <path d="m250 155 12 6-12 6m190-12 12 6-12 6" fill="none" stroke="#a6c4d2" strokeWidth="1.5" />
      <g className="model-stage">
        <path d="M50 104 129 65l80 39-80 39z" fill="#32413a" stroke="#9bb6a5" />
        <path d="M50 104v94l79 41v-96z" fill="#26342f" stroke="#9bb6a5" />
        <path d="M129 143v96l80-42v-93z" fill="#1e2b2b" stroke="#9bb6a5" />
        <path d="m66 104 64-31 61 30-62 31z" fill="#596b50" opacity=".8" />
      </g>
      <g className="model-stage stage-center">
        <path d="M270 104 349 65l80 39-80 39z" fill="#3b5560" stroke="#90b9cd" />
        <path d="M270 104v94l79 41v-96z" fill="#2c414a" stroke="#90b9cd" />
        <path d="M349 143v96l80-42v-93z" fill="#24333c" stroke="#90b9cd" />
        <path d="M291 102v35m28-49v47m29-33v27m28-41v48m28-33v33" stroke="#b3d2db" strokeOpacity=".52" />
      </g>
      <g className="model-stage stage-output">
        <path d="M470 104 549 65l80 39-80 39z" fill="#544a38" stroke="#cab17e" />
        <path d="M470 104v94l79 41v-96z" fill="#393b32" stroke="#cab17e" />
        <path d="M549 143v96l80-42v-93z" fill="#292e2c" stroke="#cab17e" />
        <path d="M490 179c33-26 43-12 61-27s37 4 58-19" fill="none" stroke="#9bbbbb" strokeWidth="3" />
      </g>
      <text x="67" y="278" className="svg-annotation">OBSERVATION</text>
      <text x="297" y="278" className="svg-annotation">MODEL</text>
      <text x="493" y="278" className="svg-annotation">SPATIAL OUTPUT</text>
      <text x="34" y="32" className="svg-annotation">SPATIAL PROCESS · CONCEPT</text>
    </svg>
  );
}

export default function LabVisual({ type }: LabVisualProps) {
  return (
    <div className={`lab-visual lab-visual-${type}`}>
      {type === "terrain" && <TerrainVisual />}
      {type === "points" && <PointVisual />}
      {type === "landcover" && <LandcoverVisual />}
      {type === "model" && <ModelVisual />}
    </div>
  );
}
