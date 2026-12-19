import { useMemo } from 'react';
import { geoNaturalEarth1, geoPath, type GeoPermissibleObjects } from 'd3-geo';
import { feature } from 'topojson-client';
import type { Topology, GeometryCollection } from 'topojson-specification';
import landAtlas from 'world-atlas/land-110m.json';

/**
 * Geographically accurate global trade connectivity map using Natural Earth 110m projection.
 * Intentionally avoids fabricated country labels, operational pins, or unconfirmed office locations.
 * Animated great-circle curves illustrate cross-border vision and openness to global trade.
 */
const MAP_WIDTH = 960;
const MAP_HEIGHT = 480;

// Abstract ocean/regional waypoint coordinates [lon, lat] (NOT claimed office addresses)
const CORRIDOR_PAIRS: Array<[[number, number], [number, number], boolean]> = [
  [[-74, 40.7], [4.4, 51.9], true],
  [[4.4, 51.9], [55.3, 25.2], false],
  [[55.3, 25.2], [72.8, 19.0], true],
  [[72.8, 19.0], [103.8, 1.3], false],
  [[103.8, 1.3], [139.7, 35.6], true],
  [[103.8, 1.3], [151.2, -33.8], false],
  [[72.8, 19.0], [18.4, -33.9], false],
  [[-46.6, -23.5], [4.4, 51.9], true],
  [[-118.2, 34.0], [-74, 40.7], false],
];

const WAYPOINTS: Array<[number, number, boolean]> = [
  [-74, 40.7, false],
  [-118.2, 34.0, false],
  [-46.6, -23.5, false],
  [4.4, 51.9, false],
  [18.4, -33.9, false],
  [55.3, 25.2, false],
  [72.8, 19.0, true],
  [103.8, 1.3, false],
  [139.7, 35.6, false],
  [151.2, -33.8, false],
];

export function GlobalRouteMap() {
  const { landPath, arcPaths, points } = useMemo(() => {
    const topo = landAtlas as unknown as Topology<{ land: GeometryCollection }>;
    const landGeo = feature(topo, topo.objects.land);

    const projection = geoNaturalEarth1().fitExtent(
      [
        [18, 22],
        [MAP_WIDTH - 18, MAP_HEIGHT - 22],
      ],
      { type: 'Sphere' }
    );

    const pathGen = geoPath(projection);
    const computedLand = pathGen(landGeo as unknown as GeoPermissibleObjects) || '';

    const computedArcs = CORRIDOR_PAIRS.map(([from, to, accent]) => {
      const lineString = {
        type: 'LineString' as const,
        coordinates: [from, to],
      };
      return {
        d: pathGen(lineString as unknown as GeoPermissibleObjects) || '',
        accent,
      };
    });

    const computedPoints = WAYPOINTS.map(([lon, lat, primary]) => {
      const projected = projection([lon, lat]);
      return projected ? { x: projected[0], y: projected[1], primary } : null;
    }).filter((pt): pt is { x: number; y: number; primary: boolean } => pt !== null);

    return {
      landPath: computedLand,
      arcPaths: computedArcs,
      points: computedPoints,
    };
  }, []);

  return (
    <div className="relative w-full overflow-hidden border border-white/10 bg-[#0B0B0B]">
      <svg
        viewBox={`0 0 ${MAP_WIDTH} ${MAP_HEIGHT}`}
        className="w-full h-auto block"
        role="img"
        aria-label="World map with subtle animated trade corridors illustrating global opportunity"
      >
        <defs>
          <pattern id="mapDotMatrix" width="16" height="16" patternUnits="userSpaceOnUse">
            <circle cx="1" cy="1" r="0.7" fill="#FFFFFF" fillOpacity="0.065" />
          </pattern>
          <linearGradient id="crimsonArc" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.1" />
            <stop offset="50%" stopColor="#E50914" stopOpacity="0.95" />
            <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0.18" />
          </linearGradient>
        </defs>

        <rect width={MAP_WIDTH} height={MAP_HEIGHT} fill="url(#mapDotMatrix)" />

        {/* Subtle latitude guides */}
        <line x1="20" y1="120" x2={MAP_WIDTH - 20} y2="120" stroke="#FFFFFF" strokeOpacity="0.05" strokeDasharray="3 6" />
        <line x1="20" y1="240" x2={MAP_WIDTH - 20} y2="240" stroke="#FFFFFF" strokeOpacity="0.07" />
        <line x1="20" y1="360" x2={MAP_WIDTH - 20} y2="360" stroke="#FFFFFF" strokeOpacity="0.05" strokeDasharray="3 6" />

        {/* Accurate Natural Earth landmasses */}
        <path
          d={landPath}
          fill="#1D1D1D"
          stroke="#FFFFFF"
          strokeOpacity="0.16"
          strokeWidth="0.7"
        />

        {/* Static faint geodesic base corridors */}
        <g>
          {arcPaths.map((arc, idx) => (
            <path
              key={`base-${idx}`}
              d={arc.d}
              fill="none"
              stroke="#FFFFFF"
              strokeOpacity="0.16"
              strokeWidth="0.9"
              strokeDasharray="2 4"
            />
          ))}
        </g>

        {/* Animated route flow pulses */}
        <g>
          {arcPaths.map((arc, idx) => (
            <path
              key={`anim-${idx}`}
              d={arc.d}
              fill="none"
              stroke={arc.accent ? 'url(#crimsonArc)' : '#FFFFFF'}
              strokeOpacity={arc.accent ? '0.95' : '0.42'}
              strokeWidth={arc.accent ? '1.5' : '1.0'}
              className={arc.accent ? 'animate-route-dash' : 'animate-route-dash-slow'}
            />
          ))}
        </g>

        {/* Minimal unlabeled waypoint nodes */}
        <g>
          {points.map((pt, idx) => (
            <g key={`pt-${idx}`}>
              <circle
                cx={pt.x}
                cy={pt.y}
                r={pt.primary ? 8 : 5}
                fill={pt.primary ? '#E50914' : '#FFFFFF'}
                fillOpacity={pt.primary ? 0.18 : 0.08}
              />
              <circle
                cx={pt.x}
                cy={pt.y}
                r={pt.primary ? 2.8 : 2}
                fill={pt.primary ? '#E50914' : '#FFFFFF'}
              />
            </g>
          ))}
        </g>
      </svg>

      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 px-6 py-4 border-t border-white/10 bg-[#080808] text-xs text-[#A3A3A3]">
        <span>Conceptual trade corridor visualization — not a list of active offices</span>
        <span className="font-mono text-neutral-400">Open to global inquiries</span>
      </div>
    </div>
  );
}
