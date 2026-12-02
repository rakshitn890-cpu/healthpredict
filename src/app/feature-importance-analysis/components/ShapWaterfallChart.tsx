'use client';

import React, { useState } from 'react';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  ReferenceLine,
  Cell,
} from 'recharts';

const patients = [
  { id: 'PT-0041', name: 'Marcus Webb', riskScore: 82 },
  { id: 'PT-0038', name: 'Priya Nair', riskScore: 76 },
  { id: 'PT-0035', name: 'David Okafor', riskScore: 88 },
  { id: 'PT-0033', name: 'Linda Kowalski', riskScore: 54 },
  { id: 'PT-0027', name: 'Thomas Nguyen', riskScore: 19 },
];

const shapData: Record<string, Array<{ feature: string; shap: number }>> = {
  'PT-0041': [
    { feature: 'HbA1c 7.1%', shap: 18.4 },
    { feature: 'Glucose 148', shap: 14.2 },
    { feature: 'BMI 31.2', shap: 10.1 },
    { feature: 'Age 58', shap: 7.8 },
    { feature: 'SBP 138', shap: 5.3 },
    { feature: 'LDL 142', shap: 3.1 },
    { feature: 'Family Hx', shap: 2.8 },
    { feature: 'HDL 44', shap: -2.1 },
    { feature: 'Activity Mod.', shap: -1.8 },
    { feature: 'Non-smoker', shap: -3.2 },
  ],
  'PT-0038': [
    { feature: 'LDL 168', shap: 16.1 },
    { feature: 'SBP 144', shap: 13.4 },
    { feature: 'HbA1c 6.8%', shap: 11.2 },
    { feature: 'Age 52', shap: 6.2 },
    { feature: 'BMI 28.7', shap: 5.8 },
    { feature: 'Family CVD', shap: 4.9 },
    { feature: 'Glucose 134', shap: 3.4 },
    { feature: 'HDL 48', shap: -1.9 },
    { feature: 'Non-smoker', shap: -2.8 },
    { feature: 'Activity Mod.', shap: -1.5 },
  ],
  'PT-0035': [
    { feature: 'HbA1c 7.4%', shap: 21.3 },
    { feature: 'Glucose 158', shap: 18.1 },
    { feature: 'BMI 33.1', shap: 13.4 },
    { feature: 'SBP 152', shap: 11.2 },
    { feature: 'Age 61', shap: 9.1 },
    { feature: 'LDL 155', shap: 6.2 },
    { feature: 'Family Hx', shap: 5.4 },
    { feature: 'HDL 38', shap: 3.1 },
    { feature: 'Activity Low', shap: 2.8 },
    { feature: 'Former smoker', shap: 1.9 },
  ],
  'PT-0033': [
    { feature: 'HbA1c 6.1%', shap: 8.2 },
    { feature: 'Glucose 118', shap: 6.1 },
    { feature: 'BMI 26.4', shap: 4.3 },
    { feature: 'Age 47', shap: 3.8 },
    { feature: 'SBP 126', shap: 2.1 },
    { feature: 'LDL 128', shap: 1.8 },
    { feature: 'HDL 58', shap: -3.4 },
    { feature: 'Non-smoker', shap: -4.1 },
    { feature: 'Activity Act.', shap: -4.8 },
    { feature: 'No Family Hx', shap: -2.1 },
  ],
  'PT-0027': [
    { feature: 'Glucose 94', shap: -6.2 },
    { feature: 'HbA1c 5.3%', shap: -8.4 },
    { feature: 'BMI 23.6', shap: -5.1 },
    { feature: 'Age 39', shap: -4.2 },
    { feature: 'SBP 118', shap: -3.8 },
    { feature: 'HDL 62', shap: -4.1 },
    { feature: 'Non-smoker', shap: -3.6 },
    { feature: 'Activity Act.', shap: -4.9 },
    { feature: 'LDL 108', shap: -2.1 },
    { feature: 'No Family Hx', shap: -1.8 },
  ],
};

interface CustomTooltipProps {
  active?: boolean;
  payload?: Array<{ value: number; payload: { feature: string; shap: number } }>;
}

function CustomTooltip({ active, payload }: CustomTooltipProps) {
  if (!active || !payload || !payload.length) return null;
  const d = payload[0].payload;
  return (
    <div className="card-base p-2 shadow-md text-xs">
      <p className="font-semibold text-foreground mb-0.5">{d.feature}</p>
      <p className={`font-semibold ${d.shap > 0 ? 'text-danger' : 'text-success'}`}>
        SHAP: {d.shap > 0 ? '+' : ''}{d.shap.toFixed(1)}
      </p>
      <p className="text-muted-foreground mt-0.5">
        {d.shap > 0 ? 'Increases risk score' : 'Decreases risk score'}
      </p>
    </div>
  );
}

export default function ShapWaterfallChart() {
  const [selectedPatient, setSelectedPatient] = useState('PT-0041');
  const data = shapData[selectedPatient] ?? [];
  const patient = patients.find((p) => p.id === selectedPatient);

  return (
    <div className="card-base p-4">
      <div className="flex items-start justify-between mb-3">
        <div>
          <p className="text-sm font-semibold text-foreground">Per-Patient SHAP Contributions</p>
          <p className="text-xs text-muted-foreground mt-0.5">
            Feature impact direction: red = increases risk, green = decreases risk
          </p>
        </div>
        <select
          value={selectedPatient}
          onChange={(e) => setSelectedPatient(e.target.value)}
          className="input-field text-xs w-auto"
        >
          {patients.map((p) => (
            <option key={`shap-patient-${p.id}`} value={p.id}>
              {p.id} — {p.name}
            </option>
          ))}
        </select>
      </div>
      {patient && (
        <div className="flex items-center gap-2 mb-3 px-3 py-2 bg-muted rounded-md">
          <span className="text-xs text-muted-foreground">{patient.name}</span>
          <span className="text-xs text-muted-foreground">·</span>
          <span className="text-xs font-semibold text-foreground">Risk Score: {patient.riskScore}</span>
        </div>
      )}
      <ResponsiveContainer width="100%" height={300}>
        <BarChart
          data={data}
          layout="vertical"
          margin={{ top: 0, right: 16, left: 8, bottom: 0 }}
        >
          <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" horizontal={false} />
          <XAxis
            type="number"
            tick={{ fontSize: 11, fill: 'var(--muted-foreground)' }}
            axisLine={false}
            tickLine={false}
          />
          <YAxis
            type="category"
            dataKey="feature"
            tick={{ fontSize: 10, fill: 'var(--muted-foreground)' }}
            axisLine={false}
            tickLine={false}
            width={110}
          />
          <Tooltip content={<CustomTooltip />} cursor={{ fill: 'var(--muted)', opacity: 0.5 }} />
          <ReferenceLine x={0} stroke="var(--border)" strokeWidth={1.5} />
          <Bar dataKey="shap" radius={[0, 3, 3, 0]}>
            {data.map((entry) => (
              <Cell
                key={`shap-cell-${entry.feature}`}
                fill={entry.shap > 0 ? '#ef4444' : '#10b981'}
                fillOpacity={0.85}
              />
            ))}
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}