import React from 'react';
import { Activity, TrendingUp, AlertTriangle, CheckCircle2, Info } from 'lucide-react';

interface RiskFactor {
  name: string;
  contribution: number;
  direction: 'positive' | 'negative';
}

interface RiskResult {
  score: number;
  tier: 'high' | 'medium' | 'low';
  disease: string;
  topFactors: RiskFactor[];
  confidence: number;
}

interface Props {
  result: RiskResult | null;
  isLoading: boolean;
}

const tierConfig = {
  high: {
    label: 'High Risk',
    color: 'text-danger',
    bg: 'bg-red-50 border-red-200',
    barColor: 'bg-danger',
    icon: AlertTriangle,
  },
  medium: {
    label: 'Moderate Risk',
    color: 'text-warning',
    bg: 'bg-amber-50 border-amber-200',
    barColor: 'bg-warning',
    icon: TrendingUp,
  },
  low: {
    label: 'Low Risk',
    color: 'text-success',
    bg: 'bg-green-50 border-green-200',
    barColor: 'bg-success',
    icon: CheckCircle2,
  },
};

export default function RiskOutputPanel({ result, isLoading }: Props) {
  if (isLoading) {
    return (
      <div className="card-base p-5 space-y-4">
        <div className="animate-pulse space-y-3">
          <div className="h-5 bg-muted rounded w-3/4" />
          <div className="h-24 bg-muted rounded" />
          <div className="h-4 bg-muted rounded w-1/2" />
          <div className="space-y-2">
            {Array.from({ length: 5 }).map((_, i) => (
              <div key={`skel-factor-${i + 1}`} className="h-8 bg-muted rounded" />
            ))}
          </div>
        </div>
      </div>
    );
  }

  if (!result) {
    return (
      <div className="card-base p-5 flex flex-col items-center justify-center text-center min-h-[300px]">
        <div className="w-10 h-10 rounded-lg bg-muted flex items-center justify-center mb-3">
          <Activity size={20} className="text-muted-foreground" />
        </div>
        <p className="text-sm font-medium text-foreground mb-1">No Assessment Yet</p>
        <p className="text-xs text-muted-foreground max-w-[200px]">
          Complete the patient form and click Generate Risk Assessment to see results here.
        </p>
      </div>
    );
  }

  const cfg = tierConfig[result.tier];
  const TierIcon = cfg.icon;

  return (
    <div className="space-y-4">
      {/* Score Card */}
      <div className={`card-base p-5 border ${cfg.bg}`}>
        <div className="flex items-center justify-between mb-3">
          <p className="section-label">Risk Score</p>
          <TierIcon size={16} className={cfg.color} />
        </div>
        <div className="flex items-end gap-2 mb-3">
          <span className={`text-5xl font-700 tabular-nums ${cfg.color}`}>
            {result.score}
          </span>
          <span className="text-xl text-muted-foreground mb-1">/100</span>
        </div>
        <div className="h-2 bg-muted rounded-full overflow-hidden mb-2">
          <div
            className={`h-full rounded-full transition-all duration-500 ${cfg.barColor}`}
            style={{ width: `${result.score}%` }}
          />
        </div>
        <div className="flex items-center justify-between">
          <span className={`text-sm font-semibold ${cfg.color}`}>{cfg.label}</span>
          <span className="text-xs text-muted-foreground">
            {result.disease} · {result.confidence}% confidence
          </span>
        </div>
      </div>

      {/* Top Contributing Factors */}
      <div className="card-base p-4">
        <p className="text-sm font-semibold text-foreground mb-3">Top Risk Factors</p>
        <p className="text-xs text-muted-foreground mb-3">
          The main health values that influenced this risk score
        </p>
        <div className="space-y-2.5">
          {result.topFactors.map((factor) => (
            <div key={`factor-${factor.name}`}>
              <div className="flex items-center justify-between mb-1">
                <span className="text-xs font-medium text-foreground">{factor.name}</span>
                <span className={`text-xs font-semibold ${
                  factor.direction === 'positive' ? 'text-danger' : 'text-success'
                }`}>
                  {factor.direction === 'positive' ? '+' : '-'}{factor.contribution} pts
                </span>
              </div>
              <div className="h-1.5 bg-muted rounded-full overflow-hidden">
                <div
                  className={`h-full rounded-full ${
                    factor.direction === 'positive' ? 'bg-danger' : 'bg-success'
                  }`}
                  style={{ width: `${Math.min(100, (factor.contribution / 25) * 100)}%` }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Clinical Note */}
      <div className="flex items-start gap-2 px-3 py-3 rounded-md bg-muted border border-border text-xs text-muted-foreground">
        <Info size={12} className="mt-0.5 flex-shrink-0" />
        <span>
          This risk score is estimated using a machine learning model trained on publicly available health datasets. It is intended to support — not replace — a doctor's assessment. Always consult a licensed healthcare professional for medical advice.
        </span>
      </div>
    </div>
  );
}