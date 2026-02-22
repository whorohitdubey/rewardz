import { ArrowRight, TrendingUp, TrendingDown, AlertTriangle, CheckCircle, Link as LinkIcon } from 'lucide-react';

export function EGVSummaryPanel({ onNavigate }: { onNavigate: (screen: string) => void }) {
  const metrics = {
    redemptionSuccessRate: 97.8,
    redemptionSuccessRateTrend: 'up' as const,
    skuMismatchRisk: 'MEDIUM' as const,
    skuMismatchCount: 3,
    marginHealth: 'GOOD' as const,
    avgMargin: 2.4,
    failedRedemptions24h: 12,
    totalRedemptions24h: 550
  };

  return (
    <div className="bg-white rounded-lg border border-[#E2E8F0] shadow-sm">
      <div className="p-6 border-b border-[#E2E8F0]">
        <h3 className="text-lg font-semibold text-[#1E293B]">EGV Health Summary</h3>
        <p className="text-sm text-[#475569] mt-1">
          Real-time performance metrics for SBI Rewardz EGV module
        </p>
      </div>

      <div className="p-6 space-y-6">
        {/* Redemption Success Rate */}
        <div>
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm font-medium text-[#475569]">Redemption Success Rate</span>
            <div className="flex items-center gap-2">
              {metrics.redemptionSuccessRateTrend === 'up' ? (
                <TrendingUp className="w-4 h-4 text-[#059669]" />
              ) : (
                <TrendingDown className="w-4 h-4 text-[#DC2626]" />
              )}
              <span className="text-2xl font-bold text-[#1E293B]">
                {metrics.redemptionSuccessRate}%
              </span>
            </div>
          </div>
          <div className="w-full bg-[#E2E8F0] rounded-full h-2 overflow-hidden">
            <div 
              className="bg-[#059669] h-full rounded-full transition-all"
              style={{ width: `${metrics.redemptionSuccessRate}%` }}
            />
          </div>
          <div className="flex items-center justify-between mt-2 text-xs text-[#94A3B8]">
            <span>{metrics.totalRedemptions24h - metrics.failedRedemptions24h} successful</span>
            <span>{metrics.failedRedemptions24h} failed</span>
          </div>
        </div>

        {/* SKU Mismatch Risk */}
        <div>
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm font-medium text-[#475569]">SKU Mismatch Risk</span>
            <div className="flex items-center gap-2">
              {metrics.skuMismatchRisk === 'HIGH' && (
                <>
                  <AlertTriangle className="w-4 h-4 text-[#DC2626]" />
                  <span className="text-sm font-bold text-[#DC2626]">HIGH</span>
                </>
              )}
              {metrics.skuMismatchRisk === 'MEDIUM' && (
                <>
                  <AlertTriangle className="w-4 h-4 text-[#D97706]" />
                  <span className="text-sm font-bold text-[#D97706]">MEDIUM</span>
                </>
              )}
              {metrics.skuMismatchRisk === 'LOW' && (
                <>
                  <CheckCircle className="w-4 h-4 text-[#059669]" />
                  <span className="text-sm font-bold text-[#059669]">LOW</span>
                </>
              )}
            </div>
          </div>
          <div className={`
            rounded-lg p-3 border
            ${metrics.skuMismatchRisk === 'HIGH' ? 'bg-[#DC2626]/5 border-[#DC2626]/20' : ''}
            ${metrics.skuMismatchRisk === 'MEDIUM' ? 'bg-[#D97706]/5 border-[#D97706]/20' : ''}
            ${metrics.skuMismatchRisk === 'LOW' ? 'bg-[#059669]/5 border-[#059669]/20' : ''}
          `}>
            <div className="text-sm text-[#1E293B] mb-1">
              {metrics.skuMismatchCount} potential SKU mismatches detected
            </div>
            <button 
              onClick={() => onNavigate('sku-manager')}
              className="text-xs text-[#1A56DB] hover:underline flex items-center gap-1"
            >
              Review in SKU Manager
              <ArrowRight className="w-3 h-3" />
            </button>
          </div>
        </div>

        {/* Margin Health */}
        <div>
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm font-medium text-[#475569]">Margin Health</span>
            <div className="flex items-center gap-2">
              {metrics.marginHealth === 'GOOD' && (
                <CheckCircle className="w-4 h-4 text-[#059669]" />
              )}
              <span className="text-sm font-bold text-[#059669]">{metrics.marginHealth}</span>
            </div>
          </div>
          <div className="bg-[#F8FAFC] rounded-lg p-3 border border-[#E2E8F0]">
            <div className="flex items-baseline gap-2 mb-1">
              <span className="text-2xl font-bold text-[#1E293B]">{metrics.avgMargin}%</span>
              <span className="text-xs text-[#94A3B8]">average margin</span>
            </div>
            <div className="text-xs text-[#475569]">
              Within target range (2-3%). All published products are profitable.
            </div>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="pt-4 border-t border-[#E2E8F0]">
          <div className="text-xs font-semibold text-[#475569] uppercase tracking-wider mb-3">
            Quick Actions
          </div>
          <div className="space-y-2">
            <button
              onClick={() => onNavigate('product-library')}
              className="w-full flex items-center justify-between px-3 py-2 border border-[#E2E8F0] rounded text-sm text-[#1E293B] hover:bg-[#F8FAFC] transition-colors"
            >
              <span>View Product Library</span>
              <LinkIcon className="w-4 h-4 text-[#94A3B8]" />
            </button>
            <button
              onClick={() => onNavigate('sku-manager')}
              className="w-full flex items-center justify-between px-3 py-2 border border-[#E2E8F0] rounded text-sm text-[#1E293B] hover:bg-[#F8FAFC] transition-colors"
            >
              <span>Open SKU Manager</span>
              <LinkIcon className="w-4 h-4 text-[#94A3B8]" />
            </button>
            <button
              onClick={() => alert('View failed redemption logs')}
              className="w-full flex items-center justify-between px-3 py-2 border border-[#DC2626]/20 rounded text-sm text-[#DC2626] hover:bg-[#DC2626]/5 transition-colors"
            >
              <span>Failed Redemption Logs ({metrics.failedRedemptions24h})</span>
              <LinkIcon className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Governance Boundary */}
      <div className="p-6 border-t border-[#E2E8F0] bg-[#F8FAFC]">
        <div className="flex items-start gap-3">
          <AlertTriangle className="w-5 h-5 text-[#7C3AED] flex-shrink-0 mt-0.5" />
          <div>
            <div className="text-sm font-medium text-[#1E293B] mb-1">
              Partner Admin Control Boundaries
            </div>
            <div className="text-xs text-[#475569] space-y-1">
              <div className="flex items-start gap-2">
                <CheckCircle className="w-3 h-3 text-[#059669] flex-shrink-0 mt-0.5" />
                <span>Partner can show/hide products from approved catalog</span>
              </div>
              <div className="flex items-start gap-2">
                <CheckCircle className="w-3 h-3 text-[#059669] flex-shrink-0 mt-0.5" />
                <span>Partner can reorder product display sequence</span>
              </div>
              <div className="flex items-start gap-2">
                <AlertTriangle className="w-3 h-3 text-[#DC2626] flex-shrink-0 mt-0.5" />
                <span>Partner <strong>cannot</strong> add products outside approved catalog</span>
              </div>
              <div className="flex items-start gap-2">
                <AlertTriangle className="w-3 h-3 text-[#DC2626] flex-shrink-0 mt-0.5" />
                <span>Partner <strong>cannot</strong> modify pricing, margins, or vendor mappings</span>
              </div>
              <div className="flex items-start gap-2">
                <AlertTriangle className="w-3 h-3 text-[#DC2626] flex-shrink-0 mt-0.5" />
                <span>Partner <strong>cannot</strong> change redemption or SKU configurations</span>
              </div>
            </div>
            <button className="text-xs text-[#7C3AED] hover:underline mt-2 flex items-center gap-1">
              Learn more about governance model
              <ArrowRight className="w-3 h-3" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
