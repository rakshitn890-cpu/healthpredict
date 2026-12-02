import React from 'react';

const metrics = [
  { key: 'metric-accuracy', label: 'Accuracy', value: '84.7%', description: 'Correct predictions on test set (n=154)', color: 'text-foreground' },
  { key: 'metric-precision', label: 'Precision', value: '81.2%', description: 'Of predicted positives, true positives', color: 'text-foreground' },
  { key: 'metric-recall', label: 'Recall (Sensitivity)', value: '78.9%', description: 'True positive rate — critical for clinical use', color: 'text-warning' },
  { key: 'metric-specificity', label: 'Specificity', value: '88.3%', description: 'True negative rate — avoids false alarms', color: 'text-foreground' },
  { key: 'metric-f1', label: 'F1 Score', value: '0.800', description: 'Harmonic mean of precision & recall', color: 'text-foreground' },
  { key: 'metric-auc', label: 'AUC-ROC', value: '0.891', description: 'Discriminative ability across all thresholds', color: 'text-success' },
];

export default function ModelMetricsPanel() {
  return (
    <div className="card-base p-4">
      <div className="mb-3">
        <p className="text-sm font-semibold text-foreground">Model Performance Metrics</p>
        <p className="text-xs text-muted-foreground mt-0.5">
          Random Forest Classifier · 100 estimators · max_depth=8 · Test split: 20% stratified
        </p>
      </div>
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3">
        {metrics?.map((m) => (
          <div key={m?.key} className="bg-muted rounded-md p-3">
            <p className="section-label mb-1">{m?.label}</p>
            <p className={`text-xl font-700 tabular-nums ${m?.color}`}>{m?.value}</p>
            <p className="text-xs text-muted-foreground mt-1 leading-tight">{m?.description}</p>
          </div>
        ))}
      </div>
    </div>
  );
}