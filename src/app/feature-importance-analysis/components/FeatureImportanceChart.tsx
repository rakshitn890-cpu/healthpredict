'use client';

import React from 'react';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Cell,
} from 'recharts';

const featureData = [
  { feature: 'HbA1c (%)', importance: 0.241, group: 'lab' },
  { feature: 'Fasting Glucose', importance: 0.198, group: 'lab' },
  { feature: 'BMI', importance: 0.157, group: 'vitals' },
  { feature: 'Age', importance: 0.112, group: 'demographics' },
  { feature: 'Systolic BP', importance: 0.094, group: 'vitals' },
  { feature: 'LDL Cholesterol', importance: 0.071, group: 'lab' },
  { feature: 'Triglycerides', importance: 0.058, group: 'lab' },
  { feature: 'HDL Cholesterol', importance: 0.041, group: 'lab' },
  { feature: 'Family Hx Diabetes', importance: 0.034, group: 'lifestyle' },
  { feature: 'Smoking Status', importance: 0.022, group: 'lifestyle' },
  { feature: 'Creatinine', importance: 0.018, group: 'lab' },
  { feature: 'Physical Activity', importance: 0.014, group: 'lifestyle' },
].sort((a, b) => a.importance - b.importance);

const groupColors: Record<string, string> = {
  lab: '#0f6fec',
  vitals: '#10b981',
  demographics: '#8b5cf6',
  lifestyle: '#f59e0b',
};

interface CustomTooltipProps {
  active?: boolean;
  payload?: Array<{ value: number; payload: { feature: string; group: string } }>;
}

function CustomTooltip({ active, payload }: CustomTooltipProps) {
  if (!active || !payload || !payload.length) return null;
  const d = payload[0].payload;
  return (
    <div className="card-base p-2 shadow-md text-xs">
      <p className="font-semibold text-foreground mb-0.5">{d.feature}</p>
      <p className="text-muted-foreground">
        Importance: <span className="font-semibold text-foreground">{(payload[0].value * 100).toFixed(1)}%</span>
      </p>
      <p className="text-muted-foreground capitalize">
        Group: <span className="font-medium text-foreground">{d.group}</span>
      </p>
    </div>
  );
}

export default function FeatureImportanceChart() {
  return (
    <div className="card-base p-4">
      <div className="flex items-start justify-between mb-1">
        <div>
          <p className="text-sm font-semibold text-foreground">Global Feature Importance</p>
          <p className="text-xs text-muted-foreground mt-0.5">Permutation importance on test set — higher = more influential</p>
        </div>
      </div>
      {/* Legend */}
      <div className="flex flex-wrap gap-3 mb-4 mt-2">
        {Object.entries(groupColors).map(([group, color]) => (
          <div key={`legend-${group}`} className="flex items-center gap-1.5">
            <div className="w-2.5 h-2.5 rounded-sm" style={{ backgroundColor: color }} />
            <span className="text-xs text-muted-foreground capitalize">{group}</span>
          </div>
        ))}
      </div>
      <ResponsiveContainer width="100%" height={320}>
        <BarChart
          data={featureData}
          layout="vertical"
          margin={{ top: 0, right: 16, left: 8, bottom: 0 }}
        >
          <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" horizontal={false} />
          <XAxis
            type="number"
            tickFormatter={(v) => `${(v * 100).toFixed(0)}%`}
            tick={{ fontSize: 11, fill: 'var(--muted-foreground)' }}
            axisLine={false}
            tickLine={false}
          />
          <YAxis
            type="category"
            dataKey="feature"
            tick={{ fontSize: 11, fill: 'var(--muted-foreground)' }}
            axisLine={false}
            tickLine={false}
            width={120}
          />
          <Tooltip content={<CustomTooltip />} cursor={{ fill: 'var(--muted)', opacity: 0.5 }} />
          <Bar dataKey="importance" radius={[0, 3, 3, 0]}>
            {featureData.map((entry) => (
              <Cell
                key={`cell-${entry.feature}`}
                fill={groupColors[entry.group]}
              />
            ))}
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}