import { useState } from 'react';
import { Search, Filter, Settings, Plus, TrendingUp, TrendingDown, Hotel, Clock, AlertTriangle, MoreVertical } from 'lucide-react';

export function HotelsModuleOverview() {
  return (
    <div className="flex-1 overflow-auto">
      {/* Page Header */}
      <div className="bg-white border-b border-[#E2E8F0] px-8 py-6">
        <div className="flex items-center justify-between mb-2">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-[#0D9488]/10 rounded-lg flex items-center justify-center">
              <Hotel className="w-5 h-5 text-[#0D9488]" />
            </div>
            <div>
              <h1 className="text-[24px] font-bold text-[#0F172A]">🏨 Hotels Module</h1>
              <p className="text-[14px] text-[#64748B] mt-0.5">Configure hotel search and booking across all entities</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <button className="h-[40px] px-4 border border-[#E2E8F0] bg-white text-[#334155] rounded-md hover:bg-[#F8FAFC] transition-colors flex items-center gap-2">
              <Plus className="w-4 h-4" />
              Add Vendor
            </button>
            <button className="h-[40px] px-4 bg-[#0D9488] text-white rounded-md hover:bg-[#0D9488]/90 transition-colors flex items-center gap-2">
              <Settings className="w-4 h-4" />
              Module Settings
            </button>
          </div>
        </div>
      </div>

      <div className="p-8">
        {/* Stats Bar */}
        <div className="grid grid-cols-4 gap-6 mb-8">
          <div className="bg-white rounded-lg border border-[#E2E8F0] p-6" style={{ boxShadow: '0 1px 3px rgba(0,0,0,0.08), 0 1px 2px rgba(0,0,0,0.04)' }}>
            <div className="text-[12px] font-semibold text-[#64748B] uppercase tracking-wide mb-2">Active Entities</div>
            <div className="text-[32px] font-[800] text-[#0F172A] mb-1">9</div>
            <div className="flex items-center gap-1 text-[13px] text-[#059669]">
              <TrendingUp className="w-4 h-4" />
              <span>1 this month</span>
            </div>
          </div>

          <div className="bg-white rounded-lg border border-[#E2E8F0] p-6" style={{ boxShadow: '0 1px 3px rgba(0,0,0,0.08), 0 1px 2px rgba(0,0,0,0.04)' }}>
            <div className="text-[12px] font-semibold text-[#64748B] uppercase tracking-wide mb-2">Vendors Online</div>
            <div className="text-[32px] font-[800] text-[#0F172A] mb-1">2 / 3</div>
            <div className="flex items-center gap-1 text-[13px] text-[#059669]">
              <span>All UP</span>
            </div>
          </div>

          <div className="bg-white rounded-lg border border-[#E2E8F0] p-6" style={{ boxShadow: '0 1px 3px rgba(0,0,0,0.08), 0 1px 2px rgba(0,0,0,0.04)' }}>
            <div className="text-[12px] font-semibold text-[#64748B] uppercase tracking-wide mb-2">Bookings Today</div>
            <div className="text-[32px] font-[800] text-[#0F172A] mb-1">642</div>
            <div className="flex items-center gap-1 text-[13px] text-[#059669]">
              <TrendingUp className="w-4 h-4" />
              <span>↑ 8% vs yesterday</span>
            </div>
          </div>

          <div className="bg-white rounded-lg border border-[#E2E8F0] p-6" style={{ boxShadow: '0 1px 3px rgba(0,0,0,0.08), 0 1px 2px rgba(0,0,0,0.04)' }}>
            <div className="text-[12px] font-semibold text-[#64748B] uppercase tracking-wide mb-2">Avg Search Time</div>
            <div className="text-[32px] font-[800] text-[#0F172A] mb-1">1.2s</div>
            <div className="flex items-center gap-1 text-[13px] text-[#D97706]">
              <TrendingUp className="w-4 h-4" />
              <span>↑ 0.2s vs avg</span>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-[1fr_480px] gap-6">
          {/* LEFT PANEL: Entity Configuration Table */}
          <div className="bg-white rounded-lg border border-[#E2E8F0]" style={{ boxShadow: '0 1px 3px rgba(0,0,0,0.08), 0 1px 2px rgba(0,0,0,0.04)' }}>
            <div className="p-6 border-b border-[#E2E8F0]">
              <div className="flex items-center justify-between">
                <h2 className="text-[18px] font-semibold text-[#334155]">Entity Configurations</h2>
                <div className="flex items-center gap-2">
                  <div className="relative">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#94A3B8]" />
                    <input
                      type="text"
                      placeholder="Search entities..."
                      className="h-[36px] pl-9 pr-4 border border-[#E2E8F0] rounded-md text-[14px] w-64"
                    />
                  </div>
                  <button className="h-[36px] px-3 border border-[#E2E8F0] rounded-md text-[14px] text-[#334155] hover:bg-[#F8FAFC] flex items-center gap-2">
                    <Filter className="w-4 h-4" />
                    Filter
                  </button>
                </div>
              </div>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-[#E2E8F0] bg-[#F8FAFC]">
                    <th className="text-left p-4 text-[12px] font-semibold text-[#64748B] uppercase tracking-wide">Entity</th>
                    <th className="text-left p-4 text-[12px] font-semibold text-[#64748B] uppercase tracking-wide">Status</th>
                    <th className="text-left p-4 text-[12px] font-semibold text-[#64748B] uppercase tracking-wide">Primary Vendor</th>
                    <th className="text-left p-4 text-[12px] font-semibold text-[#64748B] uppercase tracking-wide">Star Rating Min</th>
                    <th className="text-left p-4 text-[12px] font-semibold text-[#64748B] uppercase tracking-wide">Property Types</th>
                    <th className="text-right p-4 text-[12px] font-semibold text-[#64748B] uppercase tracking-wide">Markup %</th>
                    <th className="text-left p-4 text-[12px] font-semibold text-[#64748B] uppercase tracking-wide">Last Modified</th>
                    <th className="text-right p-4 text-[12px] font-semibold text-[#64748B] uppercase tracking-wide">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {[
                    { entity: 'SBI Rewardz', code: 'SBI', status: true, primary: 'Hotelbeds', health: 'UP', stars: 3, types: ['Hotel', 'Resort'], markup: 4.5, modified: '1h ago' },
                    { entity: 'HDFC SmartBuy', code: 'HDFC', status: true, primary: 'Expedia Partner', health: 'UP', stars: 4, types: ['Hotel'], markup: 5.0, modified: '3h ago' },
                    { entity: 'Axis Rewards', code: 'AXIS', status: true, primary: 'Hotelbeds', health: 'UP', stars: 3, types: ['Hotel', 'Resort', 'Villa'], markup: 4.2, modified: '1d ago' },
                    { entity: 'ICICI iMobile', code: 'ICICI', status: true, primary: 'Expedia Partner', health: 'UP', stars: 0, types: ['Hotel', 'Resort'], markup: 4.8, modified: '2d ago' },
                    { entity: 'Kotak 811', code: 'KOTAK', status: false, primary: 'Hotelbeds', health: 'UP', stars: 3, types: ['Hotel'], markup: 4.0, modified: '5d ago' },
                  ].map((row, idx) => (
                    <tr 
                      key={idx} 
                      className={`
                        border-b border-[#E2E8F0] hover:bg-[#F8FAFC] transition-colors
                        ${!row.status ? 'opacity-60' : ''}
                      `}
                      style={{ height: '44px' }}
                    >
                      <td className="p-4">
                        <div className="flex items-center gap-2">
                          <div className="font-medium text-[14px] text-[#334155]">{row.entity}</div>
                          <span className="px-2 py-0.5 bg-[#F1F5F9] text-[#64748B] text-[11px] rounded font-mono">{row.code}</span>
                          {!row.status && <span className="px-2 py-0.5 bg-[#FEE2E2] text-[#DC2626] text-[11px] rounded font-semibold">Disabled</span>}
                        </div>
                      </td>
                      <td className="p-4">
                        <button className={`
                          relative w-12 h-6 rounded-full transition-colors
                          ${row.status ? 'bg-[#059669]' : 'bg-[#E2E8F0]'}
                        `}>
                          <div className={`
                            absolute top-1 w-4 h-4 rounded-full bg-white transition-transform
                            ${row.status ? 'translate-x-7' : 'translate-x-1'}
                          `} />
                        </button>
                      </td>
                      <td className="p-4">
                        <div className="flex items-center gap-2">
                          <div className="w-2 h-2 rounded-full bg-[#059669]" />
                          <span className="text-[14px] text-[#334155]">{row.primary}</span>
                        </div>
                      </td>
                      <td className="p-4">
                        {row.stars === 0 ? (
                          <span className="text-[14px] text-[#94A3B8]">All</span>
                        ) : (
                          <div className="flex items-center gap-0.5">
                            {Array.from({ length: row.stars }).map((_, i) => (
                              <span key={i} className="text-[#D97706]">★</span>
                            ))}
                            <span className="text-[13px] text-[#64748B] ml-1">+</span>
                          </div>
                        )}
                      </td>
                      <td className="p-4">
                        <div className="flex items-center gap-1">
                          {row.types.map((type, i) => (
                            <span key={i} className="px-2 py-1 bg-[#CCFBF1] text-[#0D9488] text-[11px] rounded">{type}</span>
                          ))}
                        </div>
                      </td>
                      <td className="p-4 text-right">
                        <span className="text-[14px] text-[#334155] font-mono">{row.markup}%</span>
                      </td>
                      <td className="p-4">
                        <div className="text-[14px] text-[#64748B]">{row.modified}</div>
                      </td>
                      <td className="p-4 text-right">
                        <div className="flex items-center justify-end gap-2">
                          <button className="text-[#0D9488] hover:text-[#0D9488]/80 text-[13px] font-medium">Edit</button>
                          <button className="text-[#64748B] hover:text-[#334155]">
                            <MoreVertical className="w-4 h-4" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* RIGHT PANEL: Rate Cache Monitor */}
          <div className="space-y-6">
            <div className="bg-white rounded-lg border border-[#E2E8F0] p-6" style={{ boxShadow: '0 1px 3px rgba(0,0,0,0.08), 0 1px 2px rgba(0,0,0,0.04)' }}>
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-[18px] font-semibold text-[#334155]">Rate Cache Status</h3>
                <button className="text-[13px] text-[#0D9488] hover:text-[#0D9488]/80 font-medium">View All →</button>
              </div>
              
              {/* Cache Status Items */}
              <div className="space-y-3">
                {[
                  { entity: 'SBI Rewardz', property: 'Taj Mahal Palace', cached: '2 min ago', ttl: '600s', status: 'FRESH' },
                  { entity: 'HDFC SmartBuy', property: 'ITC Grand Chola', cached: '8 min ago', ttl: '600s', status: 'FRESH' },
                  { entity: 'Axis Rewards', property: 'Oberoi Mumbai', cached: '12 min ago', ttl: '600s', status: 'STALE' },
                ].map((item, idx) => (
                  <div key={idx} className={`
                    p-3 rounded border
                    ${item.status === 'FRESH' ? 'bg-[#D1FAE5] border-[#059669]/20' : 'bg-[#FEE2E2] border-[#DC2626]/20'}
                  `}>
                    <div className="flex items-start justify-between mb-1">
                      <div>
                        <div className="text-[13px] font-medium text-[#334155]">{item.entity}</div>
                        <div className="text-[12px] text-[#64748B]">{item.property}</div>
                      </div>
                      <span className={`
                        px-2 py-0.5 text-[10px] font-semibold rounded uppercase
                        ${item.status === 'FRESH' ? 'bg-[#059669] text-white' : 'bg-[#DC2626] text-white'}
                      `}>
                        {item.status}
                      </span>
                    </div>
                    <div className="flex items-center gap-2 text-[12px] text-[#64748B]">
                      <Clock className="w-3 h-3" />
                      <span>Cached {item.cached} • TTL {item.ttl}</span>
                    </div>
                  </div>
                ))}
              </div>

              <button className="w-full mt-4 h-[36px] border border-[#E2E8F0] rounded-md text-[14px] text-[#334155] hover:bg-[#F8FAFC] font-medium">
                Flush All Stale Caches
              </button>
            </div>

            {/* Conversion Insight */}
            <div className="bg-white rounded-lg border border-[#E2E8F0] p-6" style={{ boxShadow: '0 1px 3px rgba(0,0,0,0.08), 0 1px 2px rgba(0,0,0,0.04)' }}>
              <h3 className="text-[18px] font-semibold text-[#334155] mb-4">Insights</h3>
              
              <div className="space-y-3">
                <div className="bg-[#CCFBF1] border border-[#0D9488]/20 rounded p-3">
                  <div className="text-[13px] text-[#334155] mb-1">
                    <span className="font-semibold">34%</span> of users who view a hotel rate complete a booking
                  </div>
                  <div className="text-[12px] text-[#64748B]">Conversion rate (Last 30 days)</div>
                </div>

                <div className="bg-[#CCFBF1] border border-[#0D9488]/20 rounded p-3">
                  <div className="text-[13px] text-[#334155] mb-1">
                    <span className="font-semibold">Most popular property type:</span> Hotel (78%)
                  </div>
                  <div className="text-[12px] text-[#64748B]">Followed by Resort (15%) and Villa (7%)</div>
                </div>

                <div className="bg-[#FEF3C7] border border-[#D97706]/20 rounded p-3 flex items-start gap-2">
                  <AlertTriangle className="w-4 h-4 text-[#D97706] flex-shrink-0 mt-0.5" />
                  <div>
                    <div className="text-[13px] text-[#334155] mb-1">
                      <span className="font-semibold">3 entities</span> have cache TTL below recommended threshold
                    </div>
                    <button className="text-[12px] text-[#D97706] hover:underline font-medium">Review settings →</button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
