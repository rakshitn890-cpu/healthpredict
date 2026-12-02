import React from 'react';
import MetricCard from '@/components/ui/MetricCard';
import PatientTable from './PatientTable';
import DashboardCharts from './DashboardCharts';
import {
  Users,
  AlertTriangle,
  Activity,
  TrendingUp,
  Flag,
  Clock,
} from 'lucide-react';

export default function DashboardContent() {
  return (
    <div className="px-6 py-6 max-w-screen-2xl mx-auto space-y-6">
      {/* Page Header */}
      <div className="flex items-start justify-between">
        <div>
          <h1 className="text-xl font-semibold text-foreground">Disease Risk Dashboard</h1>
          <p className="text-sm text-muted-foreground mt-0.5">
            Population-level risk assessment — UCI Pima + Framingham datasets
          </p>
        </div>
        <div className="flex items-center gap-2 text-xs text-muted-foreground border border-border rounded-md px-3 py-1.5 bg-card">
          <Clock size={12} />
          <span>Last updated: Jul 27, 2026 08:30</span>
        </div>
      </div>

      {/* Privacy Notice */}
      <div className="flex items-start gap-2 px-4 py-3 rounded-md bg-blue-50 border border-blue-200 text-xs text-blue-800">
        <Activity size={14} className="mt-0.5 flex-shrink-0 text-blue-600" />
        <span>
          All patient data is de-identified per HIPAA Safe Harbor guidelines. Risk scores are decision-support tools only and do not constitute a clinical diagnosis.
        </span>
      </div>

      {/* KPI Cards — 5 cards: grid-cols-5 single row on xl+ */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 2xl:grid-cols-5 gap-4">
        <MetricCard
          label="Total Assessed"
          value="123"
          subtext="This month"
          icon={Users}
          trend={{ direction: 'up', value: '+14 vs last month', positive: true }}
        />
        <MetricCard
          label="High-Risk Patients"
          value="27"
          subtext="Score ≥ 60"
          icon={AlertTriangle}
          variant="danger"
          trend={{ direction: 'up', value: '+4 this week', positive: false }}
        />
        <MetricCard
          label="Model AUC-ROC"
          value="0.891"
          subtext="Random Forest classifier"
          icon={Activity}
          variant="success"
          trend={{ direction: 'up', value: '+0.012 vs baseline', positive: true }}
        />
        <MetricCard
          label="Avg Risk Score"
          value="44.2"
          subtext="Population mean"
          icon={TrendingUp}
          trend={{ direction: 'up', value: '+2.1 pts this week', positive: false }}
        />
        <MetricCard
          label="Flagged Today"
          value="4"
          subtext="Require follow-up"
          icon={Flag}
          variant="warning"
        />
      </div>

      {/* Charts Row */}
      <DashboardCharts />

      {/* Patient Table */}
      <div>
        <div className="flex items-center justify-between mb-3">
          <h2 className="text-sm font-semibold text-foreground">Recent Assessments</h2>
          <span className="text-xs text-muted-foreground">Sorted by risk score by default</span>
        </div>
        <PatientTable />
      </div>
    </div>
  );
}