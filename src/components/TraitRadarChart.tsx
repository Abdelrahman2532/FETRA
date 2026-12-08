import React from 'react';
import { TRAIT_METADATA } from '../services/mockData';
import { TraitDimension } from '../types/fetra';

interface TraitRadarChartProps {
  currentScores: Record<TraitDimension, number>;
  previousScores?: Record<TraitDimension, number>;
  size?: number;
}

const DIMENSIONS: TraitDimension[] = [
  'creative',
  'analytical',
  'scientific',
  'social',
  'linguistic',
  'kinesthetic',
];

export const TraitRadarChart: React.FC<TraitRadarChartProps> = ({
  currentScores,
  previousScores,
  size = 290,
}) => {
  const center = size / 2;
  const maxRadius = size * 0.34;
  const levels = [0.25, 0.5, 0.75, 1];

  const getPoint = (index: number, value0to100: number) => {
    const angle = (Math.PI * 2 * index) / DIMENSIONS.length - Math.PI / 2;
    const r = (Math.max(0, Math.min(100, value0to100)) / 100) * maxRadius;
    return {
      x: center + r * Math.cos(angle),
      y: center + r * Math.sin(angle),
    };
  };

  const buildPolygonPoints = (scores: Record<TraitDimension, number>) =>
    DIMENSIONS.map((dim, idx) => {
      const pt = getPoint(idx, scores[dim] ?? 50);
      return `${pt.x.toFixed(1)},${pt.y.toFixed(1)}`;
    }).join(' ');

  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 12 }}>
      <svg
        width={size}
        height={size}
        viewBox={`0 0 ${size} ${size}`}
        role="img"
        aria-label="FETRA 6-Dimension Trait Radar Chart"
        style={{ overflow: 'visible', maxWidth: '100%', height: 'auto' }}
      >
        <defs>
          <linearGradient id="fetraRadarFill" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#f97416" stopOpacity="0.34" />
            <stop offset="50%" stopColor="#f5991a" stopOpacity="0.24" />
            <stop offset="100%" stopColor="#10b981" stopOpacity="0.34" />
          </linearGradient>
        </defs>

        {/* Concentric grid rings */}
        {levels.map((lvl) => {
          const pts = DIMENSIONS.map((_, idx) => {
            const pt = getPoint(idx, lvl * 100);
            return `${pt.x.toFixed(1)},${pt.y.toFixed(1)}`;
          }).join(' ');
          return (
            <polygon
              key={lvl}
              points={pts}
              fill="none"
              stroke="#e0e2ea"
              strokeWidth="1"
              strokeDasharray={lvl < 1 ? '3 3' : undefined}
            />
          );
        })}

        {/* Axis spokes & labels */}
        {DIMENSIONS.map((dim, idx) => {
          const outer = getPoint(idx, 100);
          const labelPt = getPoint(idx, 126);
          const meta = TRAIT_METADATA[dim];
          return (
            <g key={dim}>
              <line
                x1={center}
                y1={center}
                x2={outer.x}
                y2={outer.y}
                stroke="#e0e2ea"
                strokeWidth="1"
              />
              <text
                x={labelPt.x}
                y={labelPt.y}
                textAnchor="middle"
                dominantBaseline="middle"
                fontSize="11"
                fontWeight="600"
                fill="#151938"
              >
                {meta.label.split(' ')[0]}
              </text>
            </g>
          );
        })}

        {/* Previous assessment comparison polygon */}
        {previousScores && (
          <polygon
            points={buildPolygonPoints(previousScores)}
            fill="rgba(60, 92, 201, 0.1)"
            stroke="#3c5cc9"
            strokeWidth="1.75"
            strokeDasharray="4 3"
          />
        )}

        {/* Current assessment polygon */}
        <polygon
          points={buildPolygonPoints(currentScores)}
          fill="url(#fetraRadarFill)"
          stroke="#f97416"
          strokeWidth="2.4"
        />

        {/* Data dots */}
        {DIMENSIONS.map((dim, idx) => {
          const pt = getPoint(idx, currentScores[dim] ?? 50);
          return (
            <circle
              key={dim}
              cx={pt.x}
              cy={pt.y}
              r="4.2"
              fill={TRAIT_METADATA[dim].color}
              stroke="#ffffff"
              strokeWidth="1.5"
            />
          );
        })}
      </svg>

      {previousScores && (
        <div style={{ display: 'flex', gap: 18, fontSize: 12, color: 'var(--fetra-text-muted)' }}>
          <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
            <span
              style={{
                width: 12,
                height: 3,
                borderRadius: 2,
                background: 'var(--fetra-orange)',
                display: 'inline-block',
              }}
            />
            Current
          </span>
          <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
            <span
              style={{
                width: 12,
                height: 3,
                borderRadius: 2,
                borderTop: '2px dashed #3c5cc9',
                display: 'inline-block',
              }}
            />
            Previous
          </span>
        </div>
      )}
    </div>
  );
};
