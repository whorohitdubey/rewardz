import { useState } from 'react';
import { Search, Filter, Settings, Plus, TrendingUp, TrendingDown, AlertTriangle, Check, X, ChevronDown, Edit, MoreVertical, Plane } from 'lucide-react';

export function FlightsModuleOverview() {
  const [selectedRows, setSelectedRows] = useState<string[]>([]);

  return (
    <div className="flex-1 overflow-auto">
      {/* Page Header */}
      <div className="bg-white border-b border-[#E2E8F0] px-8 py-6">
        <div className="flex items-center justify-between mb-2">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-[#1A56DB]/10 rounded-lg flex items-center justify-center">
              <Plane className="w-5 h-5 text-[#1A56DB]" />
            </div>
            <div>
              <h1 className="text-[24px] font-bold text-[#0F172A]">✈ Flights Module</h1>
              <p className="text-[14px] text-[#64748B] mt-0.5">Configure flight search and booking across all entities</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <button className="h-[40px] px-4 border border-[#E2E8F0] bg-white text-[#334155] rounded-md hover:bg-[#F8FAFC] transition-colors flex items-center gap-2">
              <Plus className="w-4 h-4" />
              Add Vendor
            </button>
            <button className="h-[40px] px-4 bg-[#1A56DB] text-white rounded-md hover:bg-[#2563EB] transition-colors flex items-center gap-2">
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
            <div className="text-[32px] font-[800] text-[#0F172A] mb-1">12</div>
            <div className="flex items-center gap-1 text-[13px] text-[#059669]">
              <TrendingUp className="w-4 h-4" />
              <span>2 this month</span>
            </div>
          </div>

          <div className="bg-white rounded-lg border border-[#E2E8F0] p-6" style={{ boxShadow: '0 1px 3px rgba(0,0,0,0.08), 0 1px 2px rgba(0,0,0,0.04)' }}>
            <div className="text-[12px] font-semibold text-[#64748B] uppercase tracking-wide mb-2">Vendors Online</div>
            <div className="text-[32px] font-[800] text-[#0F172A] mb-1">2 / 3</div>
            <div className="flex items-center gap-1 text-[13px] text-[#D97706]">
              <AlertTriangle className="w-4 h-4" />
              <span>1 DEGRADED</span>
            </div>
          </div>

          <div className="bg-white rounded-lg border border-[#E2E8F0] p-6" style={{ boxShadow: '0 1px 3px rgba(0,0,0,0.08), 0 1px 2px rgba(0,0,0,0.04)' }}>
            <div className="text-[12px] font-semibold text-[#64748B] uppercase tracking-wide mb-2">Bookings Today</div>
            <div className="text-[32px] font-[800] text-[#0F172A] mb-1">1,842</div>
            <div className="flex items-center gap-1 text-[13px] text-[#059669]">
              <TrendingUp className="w-4 h-4" />
              <span>↑ 12% vs yesterday</span>
            </div>
          </div>

          <div className="bg-white rounded-lg border border-[#E2E8F0] p-6" style={{ boxShadow: '0 1px 3px rgba(0,0,0,0.08), 0 1px 2px rgba(0,0,0,0.04)' }}>
            <div className="text-[12px] font-semibold text-[#64748B] uppercase tracking-wide mb-2">Avg Response</div>
            <div className="text-[32px] font-[800] text-[#0F172A] mb-1">487ms</div>
            <div className="flex items-center gap-1 text-[13px] text-[#059669]">
              <TrendingDown className="w-4 h-4" />
              <span>↓ 32ms vs avg</span>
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
                    <th className="text-left p-4 text-[12px] font-semibold text-[#64748B] uppercase tracking-wide">Fallback</th>
                    <th className="text-right p-4 text-[12px] font-semibold text-[#64748B] uppercase tracking-wide">Markup %</th>
                    <th className="text-left p-4 text-[12px] font-semibold text-[#64748B] uppercase tracking-wide">Airlines</th>
                    <th className="text-left p-4 text-[12px] font-semibold text-[#64748B] uppercase tracking-wide">Last Modified</th>
                    <th className="text-right p-4 text-[12px] font-semibold text-[#64748B] uppercase tracking-wide">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {[
                    { entity: 'SBI Rewardz', code: 'SBI', type: 'Bank', status: true, primary: 'Amadeus', primaryHealth: 'UP', fallback: 'TBO Holidays', fallbackHealth: 'UP', markup: 3.5, airlines: 'All', modified: '2h ago', user: 'Priya K.' },
                    { entity: 'HDFC SmartBuy', code: 'HDFC', type: 'Bank', status: true, primary: 'Amadeus', primaryHealth: 'UP', fallback: 'Fareify', fallbackHealth: 'UP', markup: 4.0, airlines: '3 selected', modified: '5h ago', user: 'Rahul M.' },
                    { entity: 'Axis Rewards', code: 'AXIS', type: 'Bank', status: true, primary: 'TBO Holidays', primaryHealth: 'DEGRADED', fallback: 'None', fallbackHealth: null, markup: 3.2, airlines: 'All', modified: '1d ago', user: 'Arjun S.' },
                    { entity: 'ICICI iMobile', code: 'ICICI', type: 'Bank', status: false, primary: 'Amadeus', primaryHealth: 'UP', fallback: 'TBO Holidays', fallbackHealth: 'UP', markup: 3.8, airlines: 'All', modified: '3d ago', user: 'Priya K.' },
                  ].map((row, idx) => (
                    <tr 
                      key={idx} 
                      className={`
                        border-b border-[#E2E8F0] hover:bg-[#F8FAFC] transition-colors
                        ${row.primaryHealth === 'DEGRADED' ? 'border-l-4 border-l-[#D97706] bg-[#FEF3C7]/20' : ''}
                        ${!row.status ? 'opacity-60' : ''}
                      `}
                      style={{ height: '44px' }}
                    >
                      <td className="p-4">
                        <div className="flex items-center gap-2">
                          <div className="font-medium text-[14px] text-[#334155]">{row.entity}</div>
                          <span className="px-2 py-0.5 bg-[#F1F5F9] text-[#64748B] text-[11px] rounded font-mono">{row.code}</span>
                          <span className="px-2 py-0.5 bg-[#EFF6FF] text-[#1A56DB] text-[11px] rounded">{row.type}</span>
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
                          <div className={`w-2 h-2 rounded-full ${row.primaryHealth === 'UP' ? 'bg-[#059669]' : 'bg-[#D97706]'}`} />
                          <span className="text-[14px] text-[#334155]">{row.primary}</span>
                          {row.primaryHealth === 'DEGRADED' && <AlertTriangle className="w-4 h-4 text-[#D97706]" />}
                        </div>
                      </td>
                      <td className="p-4">
                        {row.fallback ? (
                          <div className="flex items-center gap-2">
                            <div className={`w-2 h-2 rounded-full ${row.fallbackHealth === 'UP' ? 'bg-[#059669]' : 'bg-[#94A3B8]'}`} />
                            <span className="text-[14px] text-[#334155]">{row.fallback}</span>
                          </div>
                        ) : (
                          <span className="text-[14px] text-[#94A3B8]">None</span>
                        )}
                      </td>
                      <td className="p-4 text-right">
                        <span className="text-[14px] text-[#334155] font-mono">{row.markup}%</span>
                      </td>
                      <td className="p-4">
                        {row.airlines === 'All' ? (
                          <span className="px-2 py-1 bg-[#F1F5F9] text-[#64748B] text-[13px] rounded">All</span>
                        ) : (
                          <span className="px-2 py-1 bg-[#EFF6FF] text-[#1A56DB] text-[13px] rounded">{row.airlines}</span>
                        )}
                      </td>
                      <td className="p-4">
                        <div className="text-[14px] text-[#64748B]">{row.modified}</div>
                      </td>
                      <td className="p-4 text-right">
                        <div className="flex items-center justify-end gap-2">
                          <button className="text-[#1A56DB] hover:text-[#2563EB] text-[13px] font-medium">Edit</button>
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

          {/* RIGHT PANEL: Module Health Summary */}
          <div className="space-y-6">
            <div className="bg-white rounded-lg border border-[#E2E8F0] p-6" style={{ boxShadow: '0 1px 3px rgba(0,0,0,0.08), 0 1px 2px rgba(0,0,0,0.04)' }}>
              <h3 className="text-[18px] font-semibold text-[#334155] mb-4">Module Health Summary</h3>
              
              {/* Vendor Health List */}
              <div className="space-y-4 mb-6">
                <div className="flex items-center justify-between pb-3 border-b border-[#E2E8F0]">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-full bg-[#059669]/10 flex items-center justify-center">
                      <div className="w-3 h-3 rounded-full bg-[#059669] animate-pulse" />
                    </div>
                    <div>
                      <div className="font-medium text-[14px] text-[#334155]">Amadeus</div>
                      <div className="text-[12px] text-[#64748B]">Primary for 8 entities</div>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="text-[14px] font-semibold text-[#059669]">324ms</div>
                    <div className="text-[12px] text-[#64748B]">0.4% errors</div>
                  </div>
                </div>

                <div className="flex items-center justify-between pb-3 border-b border-[#E2E8F0]">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-full bg-[#059669]/10 flex items-center justify-center">
                      <div className="w-3 h-3 rounded-full bg-[#059669]" />
                    </div>
                    <div>
                      <div className="font-medium text-[14px] text-[#334155]">TBO Holidays</div>
                      <div className="text-[12px] text-[#64748B]">Primary for 2 entities</div>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="text-[14px] font-semibold text-[#059669]">512ms</div>
                    <div className="text-[12px] text-[#64748B]">0.8% errors</div>
                  </div>
                </div>

                <div className="flex items-center justify-between pb-3">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-full bg-[#D97706]/10 flex items-center justify-center">
                      <div className="w-3 h-3 rounded-full bg-[#D97706]" />
                    </div>
                    <div>
                      <div className="font-medium text-[14px] text-[#334155]">Fareify</div>
                      <div className="text-[12px] text-[#D97706] font-medium">DEGRADED</div>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="text-[14px] font-semibold text-[#D97706]">2,341ms</div>
                    <div className="text-[12px] text-[#D97706]">4.2% errors</div>
                  </div>
                </div>
              </div>

              {/* Mini Chart Placeholder */}
              <div className="bg-[#F8FAFC] rounded p-4 mb-4">
                <div className="text-[13px] font-medium text-[#334155] mb-2">Booking Success Rate — Last 7 Days</div>
                <div className="h-24 flex items-end justify-between gap-1">
                  {[98, 97, 99, 98, 97, 99, 98].map((val, i) => (
                    <div key={i} className="flex-1 bg-[#059669] rounded-t" style={{ height: `${val}%` }} />
                  ))}
                </div>
              </div>

              {/* Insights */}
              <div className="space-y-3">
                <div className="bg-[#EFF6FF] border border-[#DBEAFE] rounded p-3">
                  <div className="text-[13px] text-[#334155]">
                    <span className="font-semibold">Most used airline:</span> IndiGo (6E) — 34% of bookings
                  </div>
                </div>
                <div className="bg-[#EFF6FF] border border-[#DBEAFE] rounded p-3">
                  <div className="text-[13px] text-[#334155]">
                    <span className="font-semibold">Peak booking time:</span> 9–11am IST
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
