'use client';

import React, { useState, useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { ShieldCheck, Info, ChevronDown, ChevronUp, Loader2, CheckCircle2 } from 'lucide-react';
import RiskOutputPanel from './RiskOutputPanel';

interface PatientFormData {
  // Demographics
  patientId: string;
  age: number;
  gender: string;
  ethnicity: string;
  // Vitals
  height: number;
  weight: number;
  bmi: number;
  systolicBp: number;
  diastolicBp: number;
  heartRate: number;
  // Lab Values
  fastingGlucose: number;
  hba1c: number;
  ldl: number;
  hdl: number;
  triglycerides: number;
  creatinine: number;
  // Lifestyle
  smokingStatus: string;
  physicalActivity: string;
  familyHistoryDiabetes: boolean;
  familyHistoryCVD: boolean;
  diseaseTarget: string;
}

interface RiskResult {
  score: number;
  tier: 'high' | 'medium' | 'low';
  disease: string;
  topFactors: Array<{ name: string; contribution: number; direction: 'positive' | 'negative' }>;
  confidence: number;
}

function SectionHeader({
  title,
  subtitle,
  open,
  onToggle,
}: {
  title: string;
  subtitle: string;
  open: boolean;
  onToggle: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onToggle}
      className="w-full flex items-center justify-between py-3 border-b border-border text-left"
    >
      <div>
        <p className="text-sm font-semibold text-foreground">{title}</p>
        <p className="text-xs text-muted-foreground mt-0.5">{subtitle}</p>
      </div>
      {open ? (
        <ChevronUp size={16} className="text-muted-foreground flex-shrink-0" />
      ) : (
        <ChevronDown size={16} className="text-muted-foreground flex-shrink-0" />
      )}
    </button>
  );
}

function FieldError({ message }: { message?: string }) {
  if (!message) return null;
  return <p className="text-xs text-danger mt-1">{message}</p>;
}

function RangeHint({ label, normal }: { label: string; normal: string }) {
  return (
    <span className="text-xs text-muted-foreground ml-1">
      · Normal: {normal}
    </span>
  );
}

export default function PatientDataInputContent() {
  const [openSections, setOpenSections] = useState({
    demographics: true,
    vitals: true,
    labs: true,
    lifestyle: true,
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [riskResult, setRiskResult] = useState<RiskResult | null>(null);

  const {
    register,
    handleSubmit,
    watch,
    setValue,
    formState: { errors },
  } = useForm<PatientFormData>({
    defaultValues: {
      diseaseTarget: 'diabetes',
      gender: '',
      ethnicity: '',
      smokingStatus: 'never',
      physicalActivity: 'moderate',
      familyHistoryDiabetes: false,
      familyHistoryCVD: false,
    },
  });

  const toggleSection = (section: keyof typeof openSections) => {
    setOpenSections((prev) => ({ ...prev, [section]: !prev[section] }));
  };

  const watchHeight = watch('height');
  const watchWeight = watch('weight');

  // Auto-compute BMI
  React.useEffect(() => {
    if (watchHeight && watchWeight && watchHeight > 0) {
      const heightM = watchHeight / 100;
      const bmi = parseFloat((watchWeight / (heightM * heightM)).toFixed(1));
      setValue('bmi', bmi);
    }
  }, [watchHeight, watchWeight, setValue]);

  // Backend integration point: replace with POST to /api/predict
  const onSubmit = async (data: PatientFormData) => {
    setIsSubmitting(true);
    await new Promise((r) => setTimeout(r, 1800));

    // Mock prediction logic based on input values
    const glucoseRisk = data.fastingGlucose > 125 ? 25 : data.fastingGlucose > 100 ? 12 : 3;
    const hba1cRisk = data.hba1c > 6.5 ? 22 : data.hba1c > 5.7 ? 10 : 2;
    const bmiRisk = data.bmi > 30 ? 15 : data.bmi > 25 ? 8 : 2;
    const bpRisk = data.systolicBp > 140 ? 12 : data.systolicBp > 130 ? 6 : 1;
    const ldlRisk = data.ldl > 160 ? 10 : data.ldl > 130 ? 5 : 1;
    const familyRisk = (data.familyHistoryDiabetes ? 8 : 0) + (data.familyHistoryCVD ? 6 : 0);
    const smokeRisk = data.smokingStatus === 'current' ? 7 : data.smokingStatus === 'former' ? 3 : 0;
    const ageRisk = data.age > 55 ? 10 : data.age > 45 ? 6 : data.age > 35 ? 3 : 1;

    const rawScore = glucoseRisk + hba1cRisk + bmiRisk + bpRisk + ldlRisk + familyRisk + smokeRisk + ageRisk;
    const score = Math.min(99, Math.max(5, rawScore));
    const tier = score >= 60 ? 'high' : score >= 35 ? 'medium' : 'low';

    const result: RiskResult = {
      score,
      tier,
      disease: data.diseaseTarget === 'diabetes' ? 'Diabetes' : data.diseaseTarget === 'cvd' ? 'CVD' : 'Both',
      confidence: 87.4,
      topFactors: [
        { name: 'Fasting Glucose', contribution: glucoseRisk, direction: data.fastingGlucose > 100 ? 'positive' : 'negative' },
        { name: 'HbA1c', contribution: hba1cRisk, direction: data.hba1c > 5.7 ? 'positive' : 'negative' },
        { name: 'BMI', contribution: bmiRisk, direction: data.bmi > 25 ? 'positive' : 'negative' },
        { 