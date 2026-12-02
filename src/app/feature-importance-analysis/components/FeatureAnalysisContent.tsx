import React from 'react';
import ModelMetricsPanel from './ModelMetricsPanel';
import FeatureImportanceChart from './FeatureImportanceChart';
import ShapWaterfallChart from './ShapWaterfallChart';
import FeatureDescriptionTable from './FeatureDescriptionTable';
import { ShieldCheck, Info } from 'lucide-react';

export default function FeatureAnalysisContent() {
  return (
    <div className="px-6 py-6 max-w-screen-2xl mx-auto space-y-6">
      {/* Header */}
      <div className="flex items-start justify-between">
        <div>
          <h1 className="text-xl font-semibold text-foreground">Feature Importance Analysis</h1>
          <p className="text-sm text-muted-foreground mt-0.5">
            Model explainability — Random Forest on UCI Pima + Framingham datasets
          </p>
        </div>
        <div className="flex items-center gap-2 text-xs text-muted-foreground border border-border rounded-md px-3 py-1.5 bg-card">
          <ShieldCheck size={12} className="text-success" />
          <span>Ethical AI · No protected attributes in model</span>
        </div>
      </div>

      {/* Ethical AI Notice */}
      <div className="flex items-start gap-3 px-4 py-3 rounded-md bg-muted border border-border text-xs text-muted-foreground">
        <Info size={14} className="mt-0.5 flex-shrink-0" />
        <span>
          <strong className="text-foreground">Ethical Data Handling:</strong> Race, gender, and socioeconomic proxies are excluded from the predictive model. Feature importance is computed using permutation importance on a held-out test set (n=154) to avoid training data leakage. SHAP values are approximated via TreeExplainer.
        </span>
      </div>

      {/* Model Metrics */}
      <ModelMetricsPanel />

      {/* Charts Row */}
      <div className="grid grid-cols-1 xl:grid-cols-2 2xl:grid-cols-2 gap-4">
        <FeatureImportanceChart />
        <ShapWaterfallChart />
      </div>

      {/* Feature Description Table */}
      <FeatureDescriptionTable />
    </div>
  );
}