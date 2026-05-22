import React from 'react';
import { TrendingUp, TrendingDown, Minus } from 'lucide-react';
import { cn } from '@/utils/cn';

/**
 * Color variant for the StatCard
 */
export type StatCardVariant = 'default' | 'success' | 'warning' | 'error' | 'info';

/**
 * Trend direction indicator
 */
export type StatCardTrend = 'up' | 'down' | 'neutral';

/**
 * Props for the StatCard component
 */
export interface StatCardProps {
  /** Card title / metric label */
  title: string;
  /** Main metric value (number or formatted string) */
  value: string | number;
  /** Icon displayed alongside the title */
  icon?: React.ReactNode;
  /**
   * Color scheme variant
   * @default 'default'
   */
  variant?: StatCardVariant;
  /** Trend direction arrow */
  trend?: StatCardTrend;
  /** Descriptive label shown next to trend arrow (e.g. "+12% this month") */
  trendLabel?: string;
  /** Additional CSS classes */
  className?: string;
}

const variantStyles: Record<StatCardVariant, { card: string; icon: string }> = {
  default: { card: 'bg-white border-gray-200', icon: 'bg-gray-100 text-gray-600' },
  success: { card: 'bg-white border-green-200', icon: 'bg-green-100 text-green-600' },
  warning: { card: 'bg-white border-amber-200', icon: 'bg-amber-100 text-amber-600' },
  error:   { card: 'bg-white border-red-200',   icon: 'bg-red-100 text-red-600' },
  info:    { card: 'bg-white border-blue-200',   icon: 'bg-blue-100 text-blue-600' },
};

const trendConfig: Record<StatCardTrend, { Icon: typeof TrendingUp; color: string; label: string }> = {
  up:      { Icon: TrendingUp,   color: 'text-green-600', label: 'trending up' },
  down:    { Icon: TrendingDown, color: 'text-red-600',   label: 'trending down' },
  neutral: { Icon: Minus,        color: 'text-gray-500',  label: 'no change' },
};

/**
 * StatCard component for displaying key metrics and KPIs in admin dashboards.
 *
 * @example
 * ```tsx
 * <StatCard
 *   title="Total Sales"
 *   value="R$ 12.450"
 *   variant="success"
 *   trend="up"
 *   trendLabel="+8% this month"
 *   icon={<ShoppingCartIcon className="w-5 h-5" />}
 * />
 * ```
 */
export const StatCard: React.FC<StatCardProps> = ({
  title,
  value,
  icon,
  variant = 'default',
  trend,
  trendLabel,
  className,
}) => {
  const { card: cardStyle, icon: iconStyle } = variantStyles[variant];

  return (
    <div
      className={cn(
        'rounded-xl border p-5 flex flex-col gap-3 shadow-sm',
        cardStyle,
        className
      )}
      role="figure"
      aria-label={`${title}: ${value}`}
    >
      {/* Header row: title + icon */}
      <div className="flex items-center justify-between">
        <span className="text-sm font-medium text-gray-600 truncate">{title}</span>
        {icon && (
          <span className={cn('p-2 rounded-lg flex-shrink-0', iconStyle)} aria-hidden="true">
            {icon}
          </span>
        )}
      </div>

      {/* Value */}
      <span className="text-2xl font-bold text-gray-900 tabular-nums">{value}</span>

      {/* Trend row */}
      {trend && (
        <div className="flex items-center gap-1.5 text-sm">
          {(() => {
            const { Icon, color, label } = trendConfig[trend];
            return (
              <>
                <Icon
                  className={cn('w-4 h-4 flex-shrink-0', color)}
                  aria-label={label}
                />
                {trendLabel && (
                  <span className={cn('font-medium', trendConfig[trend].color)}>
                    {trendLabel}
                  </span>
                )}
              </>
            );
          })()}
        </div>
      )}
    </div>
  );
};

StatCard.displayName = 'StatCard';
