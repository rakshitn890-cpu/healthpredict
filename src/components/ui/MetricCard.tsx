import React from 'react';
import { LucideIcon, TrendingUp, TrendingDown } from 'lucide-react';
import Icon from '@/components/ui/AppIcon';


interface MetricCardProps {
  label: string;
  value: string | number;
  subtext?: string;
  icon?: LucideIcon;
  trend?: { direction: 'up' | 'down'; value: string; positive?: boolean };
  variant?: 'default' | 'danger' | 'warning' | 'success';
  className?: string;
}

const variantBg: Record<string, string> = {
  default: 'bg-card',
  danger: 'bg-red-50 border-red-200',
  warning: 'bg-amber-50 border-amber-200',
  success: 'bg-green-50 border-green-200',
};

export default function MetricCard({
  label,
  value,
  subtext,
  icon: Icon,
  trend,
  variant = 'default',
  className = '',
}: MetricCardProps) {
  return (
    <div
      className={`card-base p-4 ${variantBg[variant]} ${className}`}
    >
      <div className="flex items-start justify-between mb-2">
        <p className="section-label">{label}</p>
        {Icon && (
          <div className="w-8 h-8 rounded-md bg-muted flex items-center justify-center flex-shrink-0">
            <Icon size={16} className="text-muted-foreground" />
          </div>
        )}
      </div>
      <p className="metric-value mb-1">{value}</p>
      {subtext && <p className="text-xs text-muted-foreground">{subtext}</p>}
      {trend && (
        <div className="flex items-center gap-1 mt-2">
          {trend.direction === 'up' ? (
            <TrendingUp size={12} className={trend.positive ? 'text-success' : 'text-danger'} />
          ) : (
            <TrendingDown size={12} className={trend.positive ? 'text-success' : 'text-danger'} />
          )}
          <span
            className={`text-xs font-medium ${
              trend.positive ? 'text-success' : 'text-danger'
            }`}
          >
            {trend.value}
          </span>
        </div>
      )}
    </div>
  );
}