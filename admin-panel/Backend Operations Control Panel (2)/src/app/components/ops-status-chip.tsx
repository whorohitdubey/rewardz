import { Circle, X, AlertTriangle } from 'lucide-react';

export type StatusVariant = 'success' | 'warning' | 'error' | 'info' | 'purple' | 'gray' | 'teal';
export type StatusSize = 'sm' | 'md';

interface StatusChipProps {
  variant: StatusVariant;
  size?: StatusSize;
  label: string;
  showDot?: boolean;
  pulse?: boolean;
  className?: string;
}

const variantStyles = {
  success: 'bg-[#059669]/10 text-[#059669] border-[#059669]/20',
  warning: 'bg-[#D97706]/10 text-[#D97706] border-[#D97706]/20',
  error: 'bg-[#DC2626]/10 text-[#DC2626] border-[#DC2626]/20',
  info: 'bg-[#1A56DB]/10 text-[#1A56DB] border-[#1A56DB]/20',
  purple: 'bg-[#7C3AED]/10 text-[#7C3AED] border-[#7C3AED]/20',
  gray: 'bg-[#94A3B8]/10 text-[#475569] border-[#E2E8F0]',
  teal: 'bg-[#0D9488]/10 text-[#0D9488] border-[#0D9488]/20'
};

const dotColors = {
  success: '#059669',
  warning: '#D97706',
  error: '#DC2626',
  info: '#1A56DB',
  purple: '#7C3AED',
  gray: '#94A3B8',
  teal: '#0D9488'
};

const sizeStyles = {
  sm: 'text-xs px-2 py-0.5',
  md: 'text-sm px-3 py-1'
};

export function StatusChip({ 
  variant, 
  size = 'md', 
  label, 
  showDot = false,
  pulse = false,
  className = ''
}: StatusChipProps) {
  const dotColor = dotColors[variant];
  
  return (
    <span 
      className={`
        inline-flex items-center gap-1.5 rounded-full border
        ${variantStyles[variant]} 
        ${sizeStyles[size]}
        ${className}
      `}
    >
      {showDot && (
        <span className="relative flex items-center justify-center">
          {pulse && variant === 'success' && (
            <span 
              className="absolute w-2 h-2 rounded-full animate-ping"
              style={{ backgroundColor: dotColor, opacity: 0.75 }}
            />
          )}
          <Circle 
            className={size === 'sm' ? 'w-2 h-2' : 'w-2.5 h-2.5'} 
            fill={dotColor}
            color={dotColor}
          />
        </span>
      )}
      <span className="font-medium tracking-wide">{label}</span>
    </span>
  );
}

// Convenience components for common status types
export function VendorStatusChip({ 
  status, 
  latency 
}: { 
  status: 'UP' | 'DEGRADED' | 'DOWN'; 
  latency?: number;
}) {
  const variants = {
    UP: 'success' as StatusVariant,
    DEGRADED: 'warning' as StatusVariant,
    DOWN: 'error' as StatusVariant
  };

  return (
    <div className="flex items-center gap-2">
      <StatusChip 
        variant={variants[status]} 
        label={status} 
        showDot 
        pulse={status === 'UP'}
        size="sm"
      />
      {latency && (
        <span className="text-xs text-[#94A3B8]">{latency}ms</span>
      )}
    </div>
  );
}

export function StockStatusChip({ status }: { status: 'IN_STOCK' | 'LOW' | 'OUT_OF_STOCK' }) {
  const configs = {
    IN_STOCK: { variant: 'success' as StatusVariant, label: 'In Stock' },
    LOW: { variant: 'warning' as StatusVariant, label: 'Low Stock' },
    OUT_OF_STOCK: { variant: 'error' as StatusVariant, label: 'Out of Stock' }
  };

  const config = configs[status];
  return <StatusChip variant={config.variant} label={config.label} size="sm" />;
}

export function ModuleStatusDot({ 
  enabled, 
  vendor 
}: { 
  enabled: boolean; 
  vendor?: string;
}) {
  if (!enabled) {
    return (
      <div className="flex items-center justify-center">
        <Circle className="w-3 h-3 text-[#E2E8F0]" />
      </div>
    );
  }

  return (
    <div className="flex flex-col items-center">
      <Circle className="w-3 h-3" fill="#1A56DB" color="#1A56DB" />
      {vendor && (
        <span className="text-[10px] text-[#94A3B8] mt-0.5 whitespace-nowrap">{vendor}</span>
      )}
    </div>
  );
}
