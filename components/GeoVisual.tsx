"use client";

import { useState } from "react";

type GeoVisualProps = {
  type: "heat" | "geology" | "flood" | "mining" | "river";
};

function HeatMap() {
  return (
    <svg viewBox="0 0 760 460" role="img" aria-label="Illustrative urban thermal raster and city blocks">
      <defs>
        <linearGradient id="heat-ramp" x1="0" y1="1" x2="1" y2="0">
          <stop offset="0" stopColor="#356d68" />
          <stop offset=".48" stopColor="#d1a459" />
          <stop offset="1" stopColor="#e46d49" />
        </linearGradient>
        <pattern id="city-grid" width="48" height="42" patternUnits="userSpaceOnUse" patternTransform="rotate(-13)">
          <path d="M2 3h31v14H2zM35 3h11v14H35zM2 20h17v18H2zM22 20h24v18H22z" fill="#192329" stroke="#90a5a1" strokeOpacity=".3" strokeWidth="1.5" />
        </pattern>
        <filter id="heat-blur"><feGaussianBlur stdDeviation="30" /></filter>
      </defs>
      <rect width="760" height="460" fill="#192522" />
      <rect width="760" height="460" fill="url(#city-grid)" />
      <g filter="url(#heat-blur)" opacity=".8">
        <path d="M84 282C132 171 207 196 252 245s79-96 158-81 101 107 157 93 79-32 119 22v141H54z" fill="url(#heat-ramp)" />
      </g>
      <path d="M64 374 201 328l96 16 81-81 100 19 95-76 130 23" fill="none" stroke="#d8ece4" strokeWidth="2" strokeDasharray="5 8" />
      <path d="M96 105h130M488 90h175M547 332h108" stroke="#e0e9df" strokeOpacity=".55" />
      <text x="100" y="96" className="svg-annotation">BUILT-UP FABRIC</text>
      <text x="493" y="80" className="svg-annotation">SURFACE TEMPERATURE</text>
      <text x="553" y="322" className="svg-annotation">VEGETATION INDEX</text>
      <g className="heat-scan"><path d="M0 228h760" stroke="#e6c27c" strokeOpacity=".65" /></g>
      <rect x="26" y="26" width="708" height="408" fill="none" stroke="#d3dfd3" strokeOpacity=".24" />
    </svg>
  );
}

function GeologySection() {
  return (
    <svg viewBox="0 0 760 460" role="img" aria-label="Illustrative geological cross-section with folded strata and a fault">
      <defs>
        <linearGradient id="geo-sky" x1="0" y1="0" x2="0" y2="1"><stop stopColor="#23313a" /><stop offset="1" stopColor="#151a20" /></linearGradient>
        <pattern id="rock-hatch" width="12" height="12" patternUnits="userSpaceOnUse" patternTransform="rotate(28)"><path d="M0 0v12" stroke="#e3c18d" strokeOpacity=".18" strokeWidth="2" /></pattern>
      </defs>
      <rect width="760" height="460" fill="url(#geo-sky)" />
      <path d="M0 188 95 166l84 21 91-25 91 28 76-20 101 25 99-21 123 17v249H0z" fill="#35443f" />
      <path d="M0 225c112-43 164 30 260-5s145-50 237-2 149 27 263-5v247H0z" fill="#88704e" />
      <path d="M0 275c105-31 171 45 280 10s139-45 220-4 158 18 260-14v198H0z" fill="#594f42" />
      <path d="M0 336c115-28 173 31 290 9s149-27 228 3 155 2 242-18v135H0z" fill="#343d3a" />
      <path d="M435 162 382 459" stroke="#cfaa71" strokeWidth="4" />
      <path d="M0 225c112-43 164 30 260-5s145-50 237-2 149 27 263-5M0 275c105-31 171 45 280 10s139-45 220-4 158 18 260-14M0 336c115-28 173 31 290 9s149-27 228 3 155 2 242-18" fill="none" stroke="#e4d1aa" strokeOpacity=".66" strokeWidth="2" />
      <path d="M0 225h760v235H0z" fill="url(#rock-hatch)" opacity=".42" />
      <path d="M433 150v-54h118" fill="none" stroke="#d7e4ea" />
      <text x="560" y="99" className="svg-annotation">ILLUSTRATIVE FAULT</text>
      <text x="28" y="416" className="svg-annotation">STRATIGRAPHIC RELATIONSHIPS · CONCEPT</text>
      <path d="M26 26h708v408H26z" fill="none" stroke="#d3dfd3" strokeOpacity=".24" />
    </svg>
  );
}

function FloodTerrain() {
  return (
    <svg viewBox="0 0 760 460" role="img" aria-label="Illustrative elevation model and hydrological flow network">
      <defs>
        <linearGradient id="relief" x1="0" y1="0" x2="1" y2="1">
          <stop stopColor="#77745b" /><stop offset=".45" stopColor="#43554d" /><stop offset="1" stopColor="#172c35" />
        </linearGradient>
        <pattern id="contours" width="100" height="75" patternUnits="userSpaceOnUse"><path d="M-20 45c15-38 61-52 104-31s20 57 77 63" fill="none" stroke="#d5ddc2" strokeOpacity=".27" strokeWidth="1.5" /></pattern>
      </defs>
      <rect width="760" height="460" fill="url(#relief)" />
      <path d="M0 125 86 79l82 41 90-73 93 74 88-56 103 80 114-36 104 51v300H0z" fill="#303f3c" opacity=".8" />
      <path d="M0 125 86 79l82 41 90-73 93 74 88-56 103 80 114-36 104 51v300H0z" fill="url(#contours)" />
      <path className="flow-channel" d="M115 96c41 76 41 100 105 137s81 51 115 95 70 52 102 73 84 17 141 35" fill="none" stroke="#54a8d7" strokeWidth="7" strokeLinecap="round" />
      <path d="M153 102c43 83 63 92 116 118s72 53 102 97M247 91c26 49 68 70 111 91s63 55 80 77M410 114c32 37 63 51 112 72" fill="none" stroke="#86c8e8" strokeOpacity=".55" strokeWidth="2" strokeDasharray="4 10" />
      <path d="M487 275c52-25 87-19 135 3s65 53 117 45v137H471z" fill="#398bff" opacity=".22" />
      <path d="M487 275c52-25 87-19 135 3s65 53 117 45" fill="none" stroke="#8ac4e8" strokeWidth="2" strokeDasharray="8 7" />
      <text x="34" y="35" className="svg-annotation">ELEVATION MODEL · CONCEPT</text>
      <text x="531" y="412" className="svg-annotation">FLOW ACCUMULATION</text>
      <rect x="26" y="26" width="708" height="408" fill="none" stroke="#d3dfd3" strokeOpacity=".24" />
    </svg>
  );
}

function MiningComparison() {
  const [split, setSplit] = useState(53);
  return (
    <div className="comparison-visual">
      <svg viewBox="0 0 760 460" role="img" aria-label={`Illustrative land cover comparison, split at ${split} percent`}>
        <defs>
          <pattern id="forest-texture" width="42" height="36" patternUnits="userSpaceOnUse">
            <path d="M3 19 11 4l8 15h-5l7 12H2l7-12zM27 29l8-17 8 17h-5l4 7H26l4-7z" fill="#526f56" stroke="#9eb387" strokeOpacity=".36" />
          </pattern>
          <pattern id="mine-texture" width="80" height="60" patternUnits="userSpaceOnUse">
            <path d="M0 14 46 4l34 14-50 10zM-6 44 31 27l52 13-38 20z" fill="#856f51" stroke="#c3a47a" strokeOpacity=".46" />
          </pattern>
          <clipPath id="comparison-clip"><rect x="0" y="0" width={`${split * 7.6}`} height="460" /></clipPath>
        </defs>
        <rect width="760" height="460" fill="#26332d" />
        <path d="M0 0h760v460H0z" fill="url(#mine-texture)" />
        <path d="M0 0h760v460H0z" fill="url(#forest-texture)" clipPath="url(#comparison-clip)" />
        <path d="M100 110c84 41 110 6 177 70s92 103 155 100 82 56 135 83" fill="none" stroke="#c7d7ac" strokeWidth="2" strokeDasharray="5 8" opacity=".8" />
        <path d="M0 0h760v460H0z" fill="none" stroke="#d3dfd3" strokeOpacity=".24" />
        <text x="34" y="42" className="svg-annotation">VEGETATION COVER</text>
        <text x="547" y="42" className="svg-annotation">DISTURBED LAND</text>
        <path d={`M${split * 7.6} 0v460`} stroke="#eef2ed" strokeWidth="2" />
        <path d={`M${split * 7.6 - 7} 210h14v40h-14z`} fill="#eef2ed" />
      </svg>
      <label className="comparison-control">
        <span className="sr-only">Compare illustrative land-cover states</span>
        <input type="range" min="15" max="85" value={split} onChange={(event) => setSplit(Number(event.target.value))} aria-label="Move comparison divider" />
      </label>
    </div>
  );
}

function RiverMigration() {
  return (
    <svg viewBox="0 0 760 460" role="img" aria-label="Illustrative historical river channel positions showing migration">
      <defs>
        <pattern id="river-terrain" width="82" height="64" patternUnits="userSpaceOnUse"><path d="M-20 43c22-30 52-28 101-5M-12 57c28-22 54-22 99 0" fill="none" stroke="#c4b995" strokeOpacity=".24" strokeWidth="1.2" /></pattern>
      </defs>
      <rect width="760" height="460" fill="#27352f" />
      <rect width="760" height="460" fill="url(#river-terrain)" />
      <path d="M44 76c95 67 34 88 135 120s64 75 153 89 79 87 174 75 87-33 213 30" fill="none" stroke="#85a987" strokeWidth="34" strokeOpacity=".3" />
      <path d="M44 76c95 67 34 88 135 120s64 75 153 89 79 87 174 75 87-33 213 30" fill="none" stroke="#aec49a" strokeWidth="2" strokeDasharray="8 9" />
      <path className="river-current" d="M30 143c100 49 71 83 157 85s83 52 177 56 87 83 180 65 110 2 177 56" fill="none" stroke="#65b7d5" strokeWidth="10" strokeLinecap="round" />
      <path d="M30 143c100 49 71 83 157 85s83 52 177 56 87 83 180 65 110 2 177 56" fill="none" stroke="#c2e7ec" strokeOpacity=".7" strokeWidth="1.5" strokeDasharray="4 10" />
      <path d="m244 222 35-5-23 27M440 277l33-6-21 27" fill="none" stroke="#e2bb79" strokeWidth="2" />
      <text x="36" y="36" className="svg-annotation">FORMER CHANNEL · CONCEPT</text>
      <text x="523" y="417" className="svg-annotation">OBSERVED CHANNEL · CONCEPT</text>
      <rect x="26" y="26" width="708" height="408" fill="none" stroke="#d3dfd3" strokeOpacity=".24" />
    </svg>
  );
}

export default function GeoVisual({ type }: GeoVisualProps) {
  return (
    <div className={`geo-visual geo-${type}`}>
      {type === "heat" && <HeatMap />}
      {type === "geology" && <GeologySection />}
      {type === "flood" && <FloodTerrain />}
      {type === "mining" && <MiningComparison />}
      {type === "river" && <RiverMigration />}
      <div className="geo-caption mono"><span>Illustrative visualization</span><span>Not research data</span></div>
    </div>
  );
}
