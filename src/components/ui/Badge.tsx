import React from 'react';

type BadgeVariant = 'high' | 'medium' | 'low' | 'pending' | 'reviewed' | 'processing';

interface BadgeProps {
  variant: BadgeVariant;
  label: string;
  className?: string;
}

const variantClasses: Record<BadgeVariant, string> = {
  high: 'risk-high border',
  medium: 'risk-medium border',
  low: 'risk-low border',
  pending: 'status-pending border',
  reviewed: 'status-reviewed border',
  processing: 'bg-purple-50 text-purple-700 border border-purple-200',
};

export default function Badge({ variant, label, className = '' }: BadgeProps) {
  return (
    <span
      className={`inline-flex items-center px-2 py-0.5 rounded text-xs font-medium ${variantClasses[variant]} ${className}`}
    >
      {label}
    </span>
  );
}