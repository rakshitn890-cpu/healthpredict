import React from 'react';
import Badge from '@/components/ui/Badge';

const features = [
  {
    id: 'feat-hba1c',
    name: 'HbA1c (%)',
    group: 'Lab',
    normalRange: '< 5.7%',
    diabeticRange: '≥ 6.5%',
    importance: '24.1%',
    clinicalMeaning: 'Average blood glucose over 3 months. Strongest single predictor of Type 2 diabetes. Prediabetes: 5.7–6.4%.',
    dataSource: 'UCI Pima',
    ethical: 'Included',
  },
  {
    id: 'feat-glucose',
    name: 'Fasting Glucose (mg/dL)',
    group: 'Lab',
    normalRange: '70–99',
    diabeticRange: '≥ 126',
    importance: '19.8%',
    clinicalMeaning: 'Blood glucose after 8-hour fast. WHO diagnostic threshold for diabetes at 126 mg/dL.',
    dataSource: 'UCI Pima',
    ethical: 'Included',
  },
  {
    id: 'feat-bmi',
    name: 'BMI',
    group: 'Vitals',
    normalRange: '18.5–24.9',
    diabeticRange: '≥ 30',
    importance: '15.7%',
    clinicalMeaning: 'Modifiable risk factor. Obesity (BMI≥30) increases diabetes risk 6–7× vs normal weight.',
    dataSource: 'UCI Pima / Framingham',
    ethical: 'Included',
  },
  {
    id: 'feat-age',
    name: 'Age (years)',
    group: 'Demographics',
    normalRange: 'N/A',
    diabeticRange: '≥ 45 elevated',
    importance: '11.2%',
    clinicalMeaning: 'Risk increases significantly after age 45 for both diabetes and CVD. Non-modifiable.',
    dataSource: 'Framingham',
    ethical: 'Included',
  },
  {
    id: 'feat-sbp',
    name: 'Systolic BP (mmHg)',
    group: 'Vitals',
    normalRange: '< 120',
    diabeticRange: '≥ 140',
    importance: '9.4%',
    clinicalMeaning: 'Primary CVD risk marker. Stage 2 hypertension (≥140) doubles cardiovascular event risk.',
    dataSource: 'Framingham',
    ethical: 'Included',
  },
  {
    id: 'feat-ldl',
    name: 'LDL Cholesterol (mg/dL)',
    group: 'Lab',
    normalRange: '< 100',
    diabeticRange: '≥ 160',
    importance: '7.1%',
    clinicalMeaning: '"Bad" cholesterol. Each 40 mg/dL increase raises CVD event risk by ~22% (CTSU, 2010).',
    dataSource: 'Framingham',
    ethical: 'Included',
  },
  {
    id: 'feat-tg',
    name: 'Triglycerides (mg/dL)',
    group: 'Lab',
    normalRange: '< 150',
    diabeticRange: '≥ 200',
    importance: '5.8%',
    clinicalMeaning: 'Elevated TG indicates insulin resistance and metabolic syndrome. Borderline: 150–199.',
    dataSource: 'UCI Pima',
    ethical: 'Included',
  },
  {
    id: 'feat-hdl',
    name: 'HDL Cholesterol (mg/dL)',
    group: 'Lab',
    normalRange: 'M:≥40, F:≥50',
    diabeticRange: '< 40 (M)',
    importance: '4.1%',
    clinicalMeaning: '"Good" cholesterol — protective. Low HDL is an independent CVD risk factor.',
    dataSource: 'Framingham',
    ethical: 'Included',
  },
  {
    id: 'feat-family-dm',
    name: 'Family Hx — Diabetes',
    group: 'Lifestyle',
    normalRange: 'Absent',
    diabeticRange: 'Present',
    importance: '3.4%',
    clinicalMeaning: 'First-degree relative with T2DM increases personal risk ~2×. Binary feature.',
    dataSource: 'UCI Pima',
    ethical: 'Included',
  },
  {
    id: 'feat-smoking',
    name: 'Smoking Status',
    group: 'Lifestyle',
    normalRange: 'Never',
    diabeticRange: 'Current',
    importance: '2.2%',
    clinicalMeaning: 'Current smokers have 30–40% higher CVD risk. Encoded: never=0, former=1, current=2.',
    dataSource: 'Framingham',
    ethical: 'Included',
  },
  {
    id: 'feat-cr',
    name: 'Serum Creatinine (mg/dL)',
    group: 'Lab',
    normalRange: '0.7–1.3',
    diabeticRange: '> 1.5',
    importance: '1.8%',
    clinicalMeaning: 'Kidney function marker. Elevated creatinine suggests CKD — a diabetes complication indicator.',
    dataSource: 'UCI Pima',
    ethical: 'Included',
  },
  {
    id: 'feat-activity',
    name: 'Physical Activity',
    group: 'Lifestyle',
    normalRange: 'Moderate+',
    diabeticRange: 'Sedentary',
    importance: '1.4%',
    clinicalMeaning: 'Sedentary lifestyle independently increases T2DM risk by ~30%. Encoded as ordinal 0–3.',
    dataSource: 'Framingham',
    ethical: 'Included',
  },
];

const groupBadge: Record<string, string> = {
  Lab: 'bg-blue-50 text-blue-700 border border-blue-200',
  Vitals: 'bg-green-50 text-green-700 border border-green-200',
  Demographics: 'bg-purple-50 text-purple-700 border border-purple-200',
  Lifestyle: 'bg-amber-50 text-amber-700 border border-amber-200',
};

export default function FeatureDescriptionTable() {
  return (
    <div className="card-base overflow-hidden">
      <div className="px-4 py-3 border-b border-border">
        <p className="text-sm font-semibold text-foreground">Feature Reference Guide</p>
        <p className="text-xs text-muted-foreground mt-0.5">
          All 12 model features with clinical context, normal ranges, and data source attribution
        </p>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-border bg-muted/40">
              {[
                'Feature',
                'Group',
                'Normal Range',
                'At-Risk Range',
                'Importance',
                'Clinical Meaning',
                'Dataset',
                'Ethical Use',
              ].map((h) => (
                <th
                  key={`fth-${h}`}
                  className="text-left px-3 py-2 text-xs font-600 text-muted-foreground whitespace-nowrap"
                >
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {features.map((f) => (
              <tr
                key={f.id}
                className="border-b border-border last:border-0 hover:bg-muted/40 transition-colors duration-100"
              >
                <td className="px-3 py-2.5 font-medium text-foreground whitespace-nowrap">{f.name}</td>
                <td className="px-3 py-2.5">
                  <span className={`inline-flex items-center px-2 py-0.5 rounded text-xs font-medium ${groupBadge[f.group]}`}>
                    {f.group}
                  </span>
                </td>
                <td className="px-3 py-2.5 text-xs text-success font-medium whitespace-nowrap">{f.normalRange}</td>
                <td className="px-3 py-2.5 text-xs text-danger font-medium whitespace-nowrap">{f.diabeticRange}</td>
                <td className="px-3 py-2.5">
                  <div className="flex items-center gap-2">
                    <div className="w-12 h-1.5 bg-muted rounded-full overflow-hidden">
                      <div
                        className="h-full bg-primary rounded-full"
                        style={{ width: f.importance }}
                      />
                    </div>
                    <span className="text-xs font-semibold tabular-nums text-foreground">{f.importance}</span>
                  </div>
                </td>
                <td className="px-3 py-2.5 text-xs text-muted-foreground max-w-xs">
                  {f.clinicalMeaning}
                </td>
                <td className="px-3 py-2.5 text-xs text-muted-foreground whitespace-nowrap">{f.dataSource}</td>
                <td className="px-3 py-2.5">
                  <Badge variant="low" label="Included" />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}