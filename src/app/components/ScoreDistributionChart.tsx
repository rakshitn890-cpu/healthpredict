'use client';

import React from 'react';
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from 'recharts';

const data = [
  { week: 'Jun 23', avg: 41, high: 18 },
  { week: 'Jun 30', avg: 44, high: 21 },
  { week: 'Jul 7', avg: 38, high: 16 },
  { week: 'Jul 14', avg: 47, high: 24 },
  { week: 'Jul 21', avg: 43, high: 19 },
  { week: 'Jul 27', avg: 45, high: 22 },
];

interface CustomTooltipProps {
  active?: boolean;
  payload?: Array<{ name: string; value: number; color: string }>;
  label?: string;
}

function CustomTooltip({ active, payload, label }: CustomTooltipProps) {
  if (!active || !payload || !payload.length) return null;
  return (
    <div className="card-base p-2 shadow-md text-xs space-y-0.5">
      <p className="font-semibold text-foreground mb-1">{label}</p>
      {payload.map((p) => (
        <p key={`tip-${p.name}`} className="text-muted-foreground">
          {p.name === 'avg' ? 'Avg Score' : 'High Risk Count'}:{' '}
          <span className="font-semibold" style={{ color: p.color }}>
            {p.value}
          </span>
        </p>
      ))}
    </div>
  );
}

export default function ScoreDistributionChart() {
  return (
    <ResponsiveContainer width="100%" height={220}>
      <AreaChart data={data} margin={{ top: 4, right: 8, left: -16, bottom: 0 }}>
        <defs>
          <linearGradient id="gradAvg" x1="0" y1="0" x2="0" y2="1">
            <stop offset="5%" stopColor="var(--primary)" stopOpacity={0.2} />
            <stop offset="95%" stopColor="var(--primary)" stopOpacity={0} />
          </linearGradient>
          <linearGradient id="gradHigh" x1="0" y1="0" x2="0" y2="1">
            <stop offset="5%" stopColor="var(--danger)" stopOpacity={0.15} />
            <stop offset="95%" stopColor="var(--danger)" stopOpacity={0} />
          </linearGradient>
        </defs>
        <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" vertical={false} />
        <XAxis
          dataKey="week"
          tick={{ fontSize: 11, fill: 'var(--muted-foreground)' }}
          axisLine={false}
          tickLine={false}
        />
        <YAxis
          tick={{ fontSize: 11, fill: 'var(--muted-foreground)' }}
          axisLine={false}
          tickLine={false}
        />
        <Tooltip content={<CustomTooltip />} />
        <Area
          type="monotone"
          dataKey="avg"
          stroke="var(--primary)"
          strokeWidth={2}
          fill="url(#gradAvg)"
        />
        <Area
          type="monotone"
          dataKey="high"
          stroke="var(--danger)"
          strokeWidth={2}
          fill="url(#gradHigh)"
        />
      </AreaChart>
    </ResponsiveContainer>
  );
}