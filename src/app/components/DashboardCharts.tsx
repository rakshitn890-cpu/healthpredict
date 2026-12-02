'use client';

import React from 'react';
import dynamic from 'next/dynamic';

const RiskDistributionChart = dynamic(
  () => import('./RiskDistributionChart'),
  { ssr: false, loading: () => <div className="animate-pulse bg-muted rounded-md h-[220px] w-full" /> }
);

const ScoreDistributionChart = dynamic(
  () => import('./ScoreDistributionChart'),
  { ssr: false, loading: () => <div className="animate-pulse bg-muted rounded-md h-[220px] w-full" /> }
);

export default function DashboardCharts() {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-2 2xl:grid-cols-2 gap-4">
      {/* Risk Tier Distribution */}
      <div className="card-base p-4">
        <div className="flex items-center justify-between mb-1">
          <h2 className="text-sm font-semibold text-foreground">Risk Tier Distribution</h2>
          <span className="text-xs text-muted-foreground">All diseases · 123 patients</span>
        </div>
        <p className="text-xs text-muted-foreground mb-4">Patient count by 5-year risk score band</p>
        <RiskDistributionChart />
      </div>

      {/* Weekly Score Trend */}
      <div className="card-base p-4">
        <div className="flex items-center justify-between mb-1">
          <h2 className="text-sm font-semibold text-foreground">Weekly Risk Trend</h2>
          <span className="text-xs text-muted-foreground">Last 6 weeks</span>
        </div>
        <p className="text-xs text-muted-foreground mb-4">
          Average risk score
          <span className="inline-block w-3 h-0.5 bg-primary mx-1 align-middle" />
          and high-risk count
          <span className="inline-block w-3 h-0.5 bg-danger mx-1 align-middle" />
        </p>
        <ScoreDistributionChart />
      </div>
    </div>
  );
}