import { useState } from 'react';
import { Search, Filter, Plus, TrendingUp, TrendingDown, Gift, RefreshCw, AlertCircle, ExternalLink } from 'lucide-react';

export function EGVModuleOverview() {
  return (
    <div className="flex-1 overflow-auto">
      {/* Page Header */}
      <div className="bg-white border-b border-[#E2E8F0] px-8 py-6">
        <div className="flex items-center justify-between mb-2">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-[#7C3AED]/10 rounded-lg flex items-center justify-center">
              <Gift className="w-5 h-5 text-[#7C3AED]" />
            </div>
            <div>
              <h1 className="text-[24px] font-bold text-[#0F172A]">🎁 EGV Module</h1>
              <p className="text-[14px] text-[#64748B] mt-0.5">Manage e-gift vouchers across vendors and entities</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <button className="h-[40px] px-4 border border-[#E2E8F0] bg-white text-[#334155] rounded-md hover:bg-[#F8FAFC] transition-colors flex items-center gap-2">
              <Plus className="w-4 h-4" />
              Add Vendor
            </button>
            <button className="h-[40px] px-4 bg-[#7C3AED] text-white rounded-md hover:bg-[#7C3AED]/90 transition-colors">
              View Product Library →
            </button>
          </div>
        </div>
      </div>

      <div className="p-8">
        {/* Stats Bar */}
        <div className="grid grid-cols-4 gap-6 mb-8">
          <div className="bg-white rounded-lg border border-[#E2E8F0] p-6" style={{ boxShadow: '0 1px 3px rgba(0,0,0,0.08), 0 1px 2px rgba(0,0,0,0.04)' }}>
            <div className="text-[12px] font-semibold text-[#64748B] uppercase tracking-wide mb-2">Active Products</div>
            <div className="text-[32px] font-[800] text-[#0F172A] mb-1">847</div>
            <div className="flex items-center gap-1 text-[13px] text-[#059669]">
              <TrendingUp className="w-4 h-4" />
              <span>23 added this week</span>
            </div>
          </div>

          <div className="bg-white rounded-lg border border-[#E2E8F0] p-6" style={{ boxShadow: '0 1px 3px rgba(0,0,0,0.08), 0 1px 2px rgba(0,0,0,0.04)' }}>
            <div className="text-[12px] font-semibold text-[#64748B] uppercase tracking-wide mb-2">Vendors Online</div>
            <div className="text-[32px] font-[800] text-[#0F172A] mb-1">3 / 4</div>
            <div className="flex items-center gap-1 text-[13px] text-[#059669]">
              <span>All UP</span>
            </div>
          </div>

          <div className="bg-white rounded-lg border border-[#E2E8F0] p-6" style={{ boxShadow: '0 1px 3px rgba(0,0,0,0.08), 0 1px 2px rgba(0,0,0,0.04)' }}>
            <div className="text-[12px] font-semibold text-[#64748B] uppercase tracking-wide mb-2">Redemptions Today</div>
            <div className="text-[32px] font-[800] text-[#0F172A] mb-1">3,241</div>
            <div className="flex items-center gap-1 text-[13px] text-[#059669]">
              <TrendingUp className="w-4 h-4" />
              <span>↑ 15% vs yesterday</span>
            </div>
          </div>

          <div className="bg-white rounded-lg border border-[#E2E8F0] p-6" style={{ boxShadow: '0 1px 3px rgba(0,0,0,0.08), 0 1px 2px rgba(0,0,0,0.04)' }}>
            <div className="text-[12px] font-semibold text-[#64748B] uppercase tracking-wide mb-2">Avg Margin</div>
            <div className="text-[32px] font-[800] text-[#0F172A] mb-1">11.4%</div>
            <div className="flex items-center gap-1 text-[13px] text-[#059669]">
              <TrendingUp className="w-4 h-4" />
              <span>↑ 0.3% vs last week</span>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-[480px_1fr_360px] gap-6">
          {/* LEFT PANEL: Vendor Sync Status */}
          <div className="space-y-4">
            {[
              { vendor: 'Woohoo', products: 312, lastSync: '4h ago', nextSync: '2 hours', newProducts: 3, status: 'UP' },
              { vendor: 'QwikCilver', products: 285, lastSync: '2h ago', nextSync: '4 hours', newProducts: 0, status: 'UP' },
              { vendor: 'Xoxoday', products: 196, lastSync: '1h ago', nextSync: '5 hours', newProducts: 1, status: 'UP' },
              { vendor: 'GiftBig', products: 54, lastSync: '8h ago', nextSync: 'Paused', newProducts: 0, status: 'DOWN' },
            ].map((item, idx) => (
              <div key={idx} className="bg-white rounded-lg border border-[#E2E8F0] p-6" style={{ boxShadow: '0 1px 3px rgba(0,0,0,0.08), 0 1px 2px rgba(0,0,0,0.04)' }}>
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center gap-3">
                    <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
                      item.status === 'UP' ? 'bg-[#059669]/10' : 'bg-[#DC2626]/10'
                    }`}>
                      <div className={`w-3 h-3 rounded-full ${
                        item.status === 'UP' ? 'bg-[#059669] animate-pulse' : 'bg-[#DC2626]'
                      }`} />
                    </div>
                    <div>
                      <div className="font-semibold text-[15px] text-[#334155]">{item.vendor}</div>
                      <div className={`text-[12px] font-medium ${
                        item.status === 'UP' ? 'text-[#059669]' : 'text-[#DC2626]'
                      }`}>
                        {item.status}
                      </div>
                    </div>
                  </div>
                  {item.status === 'UP' && (
                    <button className="text-[#7C3AED] hover:text-[#7C3AED]/80">
                      <RefreshCw className="w-4 h-4" />
                    </button>
                  )}
                </div>

                <div className="space-y-2 mb-4">
                  <div className="flex items-center justify-between text-[13px]">
                    <span className="text-[#64748B]">Products</span>
                    <span className="font-semibold text-[#334155]">{item.products}</span>
                  </div>
                  <div className="flex items-center justify-between text-[13px]">
                    <span className="text-[#64748B]">Last sync</span>
                    <span className="font-semibold text-[#334155]">{item.lastSync}</span>
                  </div>
                  {item.status === 'UP' && (
                    <div className="flex items-center justify-between text-[13px]">
                      <span className="text-[#64748B]">Next sync</span>
                      <span className="font-semibold text-[#334155]">in {item.nextSync}</span>
                    </div>
                  )}
                </div>

                {item.newProducts > 0 && (
                  <div className="bg-[#EDE9FE] border border-[#7C3AED]/20 rounded p-2 mb-3">
                    <div className="text-[12px] text-[#7C3AED] font-medium">
                      {item.newProducts} new {item.newProducts === 1 ? 'product' : 'products'} since last sync
                    </div>
                  </div>
                )}

                <div className="flex items-center gap-2">
                  {item.status === 'UP' ? (
                    <>
                      <button className="flex-1 h-[32px] border border-[#E2E8F0] rounded text-[13px] text-[#334155] hover:bg-[#F8FAFC] font-medium">
                        Sync Now
                      </button>
                      <button className="flex-1 h-[32px] bg-[#7C3AED] text-white rounded text-[13px] hover:bg-[#7C3AED]/90 font-medium">
                        View Products →
                      </button>
                    </>
                  ) : (
                    <button className="flex-1 h-[32px] border border-[#DC2626] text-[#DC2626] rounded text-[13px] hover:bg-[#FEE2E2] font-medium">
                      Configure Vendor
                    </button>
                  )}
                </div>
              </div>
            ))}

            {/* Add Vendor Card */}
            <button className="w-full bg-white rounded-lg border-2 border-dashed border-[#E2E8F0] p-6 hover:border-[#7C3AED] hover:bg-[#EDE9FE]/30 transition-colors group">
              <div className="flex items-center justify-center gap-2 text-[#64748B] group-hover:text-[#7C3AED]">
                <Plus className="w-5 h-5" />
                <span className="font-medium">Add New Vendor</span>
              </div>
            </button>
          </div>

          {/* CENTER PANEL: Recent Activity */}
          <div className="bg-white rounded-lg border border-[#E2E8F0] p-6" style={{ boxShadow: '0 1px 3px rgba(0,0,0,0.08), 0 1px 2px rgba(0,0,0,0.04)' }}>
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-[18px] font-semibold text-[#334155]">Recent Activity</h3>
              <button className="text-[13px] text-[#7C3AED] hover:text-[#7C3AED]/80 font-medium">View All →</button>
            </div>

            <div className="space-y-3">
              {/* SKU Mismatch Alert */}
              <div className="bg-[#FEF3C7] border border-[#D97706]/20 rounded-lg p-4">
                <div className="flex items-start gap-3">
                  <AlertCircle className="w-5 h-5 text-[#D97706] flex-shrink-0 mt-0.5" />
                  <div className="flex-1">
                    <div className="text-[14px] font-semibold text-[#334155] mb-1">
                      3 SKU mismatches detected
                    </div>
                    <div className="text-[13px] text-[#64748B] mb-2">
                      Amazon Gift Card, Flipkart GV, Myntra Gift Voucher
                    </div>
                    <button className="text-[13px] text-[#D97706] hover:underline font-medium">
                      Review mismatches →
                    </button>
                  </div>
                </div>
              </div>

              {/* New Products */}
              <div className="bg-[#EDE9FE] border border-[#7C3AED]/20 rounded-lg p-4">
                <div className="flex items-start gap-3">
                  <Gift className="w-5 h-5 text-[#7C3AED] flex-shrink-0 mt-0.5" />
                  <div className="flex-1">
                    <div className="text-[14px] font-semibold text-[#334155] mb-1">
                      4 new products pending review
                    </div>
                    <div className="text-[13px] text-[#64748B] mb-2">
                      From Woohoo (3), Xoxoday (1)
                    </div>
                    <button className="text-[13px] text-[#7C3AED] hover:underline font-medium">
                      Review products →
                    </button>
                  </div>
                </div>
              </div>

              {/* Low Stock Alert */}
              <div className="bg-[#FEE2E2] border border-[#DC2626]/20 rounded-lg p-4">
                <div className="flex items-start gap-3">
                  <AlertCircle className="w-5 h-5 text-[#DC2626] flex-shrink-0 mt-0.5" />
                  <div className="flex-1">
                    <div className="text-[14px] font-semibold text-[#334155] mb-1">
                      8 products low in stock
                    </div>
                    <div className="text-[13px] text-[#64748B] mb-2">
                      May become unavailable soon
                    </div>
                    <button className="text-[13px] text-[#DC2626] hover:underline font-medium">
                      View products →
                    </button>
                  </div>
                </div>
              </div>

              {/* Margin Below Floor */}
              <div className="bg-[#FEE2E2] border border-[#DC2626]/20 rounded-lg p-4">
                <div className="flex items-start gap-3">
                  <AlertCircle className="w-5 h-5 text-[#DC2626] flex-shrink-0 mt-0.5" />
                  <div className="flex-1">
                    <div className="text-[14px] font-semibold text-[#334155] mb-1">
                      2 products below margin floor
                    </div>
                    <div className="text-[13px] text-[#64748B] mb-2">
                      Current: 5.2%, Floor: 6.0%
                    </div>
                    <button className="text-[13px] text-[#DC2626] hover:underline font-medium">
                      Adjust pricing →
                    </button>
                  </div>
                </div>
              </div>

              {/* Recent Changes */}
              <div className="border-t border-[#E2E8F0] pt-3 mt-3">
                <div className="text-[12px] font-semibold text-[#64748B] uppercase tracking-wide mb-3">Recent Changes</div>
                <div className="space-y-2">
                  {[
                    { action: 'Published 12 products', entity: 'SBI Rewardz', time: '2h ago', user: 'Priya K.' },
                    { action: 'Updated margin', entity: 'HDFC SmartBuy', time: '4h ago', user: 'Rahul M.' },
                    { action: 'Deactivated product', entity: 'Axis Rewards', time: '1d ago', user: 'Arjun S.' },
                  ].map((change, idx) => (
                    <div key={idx} className="flex items-center justify-between py-2">
                      <div>
                        <div className="text-[13px] text-[#334155]">{change.action}</div>
                        <div className="text-[12px] text-[#64748B]">{change.entity} • {change.user}</div>
                      </div>
                      <div className="text-[12px] text-[#94A3B8]">{change.time}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* RIGHT PANEL: Category Health */}
          <div className="bg-white rounded-lg border border-[#E2E8F0] p-6" style={{ boxShadow: '0 1px 3px rgba(0,0,0,0.08), 0 1px 2px rgba(0,0,0,0.04)' }}>
            <h3 className="text-[18px] font-semibold text-[#334155] mb-4">Category Health</h3>

            {/* Donut Chart Placeholder */}
            <div className="mb-6 flex items-center justify-center">
              <div className="relative w-48 h-48">
                <svg viewBox="0 0 100 100" className="transform -rotate-90">
                  <circle cx="50" cy="50" r="40" fill="none" stroke="#EDE9FE" strokeWidth="20" />
                  <circle cx="50" cy="50" r="40" fill="none" stroke="#7C3AED" strokeWidth="20" strokeDasharray="75 251" />
                  <circle cx="50" cy="50" r="40" fill="none" stroke="#0D9488" strokeWidth="20" strokeDasharray="50 251" strokeDashoffset="-75" />
                  <circle cx="50" cy="50" r="40" fill="none" stroke="#1A56DB" strokeWidth="20" strokeDasharray="40 251" strokeDashoffset="-125" />
                  <circle cx="50" cy="50" r="40" fill="none" stroke="#EA580C" strokeWidth="20" strokeDasharray="86 251" strokeDashoffset="-165" />
                </svg>
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="text-center">
                    <div className="text-[24px] font-bold text-[#0F172A]">847</div>
                    <div className="text-[12px] text-[#64748B]">Products</div>
                  </div>
                </div>
              </div>
            </div>

            {/* Category List */}
            <div className="space-y-3">
              {[
                { category: 'Shopping', count: 248, margin: 11.2, color: '#7C3AED' },
                { category: 'Food & Dining', count: 189, margin: 13.4, color: '#0D9488' },
                { category: 'Travel', count: 134, margin: 8.9, color: '#1A56DB' },
                { category: 'Entertainment', count: 156, margin: 14.2, color: '#EA580C' },
                { category: 'Fashion', count: 120, margin: 12.6, color: '#D97706' },
              ].map((cat, idx) => (
                <div key={idx} className="flex items-center justify-between py-2 border-b border-[#E2E8F0] last:border-0">
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 rounded-sm" style={{ backgroundColor: cat.color }} />
                    <span className="text-[13px] text-[#334155]">{cat.category}</span>
                  </div>
                  <div className="text-right">
                    <div className="text-[13px] font-semibold text-[#334155]">{cat.count}</div>
                    <div className="text-[11px] text-[#64748B]">{cat.margin}% avg</div>
                  </div>
                </div>
              ))}
            </div>

            <button className="w-full mt-4 h-[36px] border border-[#E2E8F0] rounded-md text-[14px] text-[#334155] hover:bg-[#F8FAFC] font-medium flex items-center justify-center gap-2">
              Manage Categories
              <ExternalLink className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
