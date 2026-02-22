import { useState } from 'react';
import { Search, Filter, Download, Calendar, User, FileText, ChevronDown, ChevronRight, Copy, RotateCcw } from 'lucide-react';
import React from 'react';

export function AuditLogFlow() {
  const [expandedRow, setExpandedRow] = useState<number | null>(null);
  const [selectedFilters, setSelectedFilters] = useState({
    timeRange: 'Last 7 days',
    entity: 'All Entities',
    module: 'All Modules',
    user: 'All Users',
    action: 'All Actions'
  });

  return (
    <div className="flex-1 overflow-auto bg-[#F8FAFC]">
      {/* Page Header */}
      <div className="bg-white border-b border-[#E2E8F0] px-8 py-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-[24px] font-bold text-[#0F172A]">Audit Log</h1>
            <p className="text-[14px] text-[#64748B] mt-1">Complete, immutable record of all configuration changes</p>
          </div>
          <div className="flex items-center gap-3">
            <button className="h-[40px] px-4 border border-[#E2E8F0] bg-white text-[#334155] rounded-md hover:bg-[#F8FAFC] transition-colors flex items-center gap-2">
              <Download className="w-4 h-4" />
              Export
              <ChevronDown className="w-4 h-4" />
            </button>
            <button className="h-[40px] px-4 border border-[#E2E8F0] bg-white text-[#334155] rounded-md hover:bg-[#F8FAFC] transition-colors flex items-center gap-2">
              <Calendar className="w-4 h-4" />
              Schedule Report
            </button>
          </div>
        </div>
      </div>

      <div className="p-8">
        {/* Filter Bar */}
        <div className="bg-white rounded-lg border border-[#E2E8F0] p-6 mb-6" style={{ boxShadow: '0 1px 3px rgba(0,0,0,0.08)' }}>
          <div className="flex items-center gap-3 flex-wrap">
            {/* Time Range */}
            <div className="flex-shrink-0">
              <button className="h-[36px] px-4 border border-[#E2E8F0] rounded-md text-[14px] text-[#334155] hover:bg-[#F8FAFC] flex items-center gap-2">
                <Calendar className="w-4 h-4" />
                {selectedFilters.timeRange}
                <ChevronDown className="w-4 h-4" />
              </button>
            </div>

            {/* Entity Filter */}
            <div className="flex-shrink-0">
              <button className="h-[36px] px-4 border border-[#E2E8F0] rounded-md text-[14px] text-[#334155] hover:bg-[#F8FAFC] flex items-center gap-2">
                {selectedFilters.entity}
                <ChevronDown className="w-4 h-4" />
              </button>
            </div>

            {/* Module Filter */}
            <div className="flex-shrink-0">
              <button className="h-[36px] px-4 border border-[#E2E8F0] rounded-md text-[14px] text-[#334155] hover:bg-[#F8FAFC] flex items-center gap-2">
                {selectedFilters.module}
                <ChevronDown className="w-4 h-4" />
              </button>
            </div>

            {/* User Filter */}
            <div className="flex-shrink-0">
              <button className="h-[36px] px-4 border border-[#E2E8F0] rounded-md text-[14px] text-[#334155] hover:bg-[#F8FAFC] flex items-center gap-2">
                <User className="w-4 h-4" />
                {selectedFilters.user}
                <ChevronDown className="w-4 h-4" />
              </button>
            </div>

            {/* Action Filter */}
            <div className="flex-shrink-0">
              <button className="h-[36px] px-4 border border-[#E2E8F0] rounded-md text-[14px] text-[#334155] hover:bg-[#F8FAFC] flex items-center gap-2">
                {selectedFilters.action}
                <ChevronDown className="w-4 h-4" />
              </button>
            </div>

            {/* Search */}
            <div className="flex-1 min-w-[300px]">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#94A3B8]" />
                <input
                  type="text"
                  placeholder="Search by field name, value, entity..."
                  className="w-full h-[36px] pl-10 pr-4 border border-[#E2E8F0] rounded-md text-[14px]"
                />
              </div>
            </div>

            {/* Clear Filters */}
            <button className="h-[36px] px-4 text-[14px] text-[#64748B] hover:text-[#334155]">
              Clear Filters
            </button>
          </div>

          {/* Active Filters */}
          <div className="flex items-center gap-2 mt-4">
            <span className="text-[12px] text-[#64748B]">Active filters:</span>
            <span className="px-2 py-1 bg-[#EFF6FF] text-[#1A56DB] text-[12px] rounded flex items-center gap-1">
              Last 7 days
              <button className="hover:bg-[#DBEAFE] rounded-full w-4 h-4 flex items-center justify-center">×</button>
            </span>
          </div>
        </div>

        {/* Audit Log Table */}
        <div className="bg-white rounded-lg border border-[#E2E8F0]" style={{ boxShadow: '0 1px 3px rgba(0,0,0,0.08)' }}>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-[#E2E8F0] bg-[#F8FAFC]">
                  <th className="text-left p-4 text-[12px] font-semibold text-[#64748B] uppercase tracking-wide w-8"></th>
                  <th className="text-left p-4 text-[12px] font-semibold text-[#64748B] uppercase tracking-wide">Timestamp</th>
                  <th className="text-left p-4 text-[12px] font-semibold text-[#64748B] uppercase tracking-wide">User</th>
                  <th className="text-left p-4 text-[12px] font-semibold text-[#64748B] uppercase tracking-wide">Action</th>
                  <th className="text-left p-4 text-[12px] font-semibold text-[#64748B] uppercase tracking-wide">Entity</th>
                  <th className="text-left p-4 text-[12px] font-semibold text-[#64748B] uppercase tracking-wide">Module</th>
                  <th className="text-left p-4 text-[12px] font-semibold text-[#64748B] uppercase tracking-wide">Field Changed</th>
                  <th className="text-left p-4 text-[12px] font-semibold text-[#64748B] uppercase tracking-wide">Before → After</th>
                  <th className="text-left p-4 text-[12px] font-semibold text-[#64748B] uppercase tracking-wide">IP Address</th>
                </tr>
              </thead>
              <tbody>
                {[
                  {
                    id: 1,
                    timestamp: 'Feb 22, 2026 · 14:32:11 IST',
                    relativeTime: '23 minutes ago',
                    user: 'Priya K.',
                    role: 'Ops Manager',
                    avatar: 'PK',
                    action: 'PUBLISHED',
                    actionColor: 'blue',
                    entity: 'SBI Rewardz',
                    module: 'Flights',
                    moduleIcon: '✈️',
                    field: 'primary_vendor_id',
                    before: 'vendor_amadeus',
                    after: 'vendor_tbo_holidays',
                    ip: '192.168.1.42',
                    changeId: 'CHG-2026-0221-1847'
                  },
                  {
                    id: 2,
                    timestamp: 'Feb 22, 2026 · 12:15:03 IST',
                    relativeTime: '3 hours ago',
                    user: 'Rahul M.',
                    role: 'Platform Admin',
                    avatar: 'RM',
                    action: 'UPDATED',
                    actionColor: 'teal',
                    entity: 'HDFC SmartBuy',
                    module: 'EGV',
                    moduleIcon: '🎁',
                    field: 'margin_floor',
                    before: '6.0',
                    after: '8.0',
                    ip: '192.168.1.58',
                    changeId: 'CHG-2026-0221-1823'
                  },
                  {
                    id: 3,
                    timestamp: 'Feb 22, 2026 · 09:42:18 IST',
                    relativeTime: '5 hours ago',
                    user: 'Arjun S.',
                    role: 'Catalog Ops',
                    avatar: 'AS',
                    action: 'APPROVED',
                    actionColor: 'green',
                    entity: 'Axis Rewards',
                    module: 'Hotels',
                    moduleIcon: '🏨',
                    field: 'rate_cache_ttl',
                    before: '600',
                    after: '900',
                    ip: '192.168.1.73',
                    changeId: 'CHG-2026-0221-1756'
                  },
                  {
                    id: 4,
                    timestamp: 'Feb 21, 2026 · 18:20:45 IST',
                    relativeTime: '1 day ago',
                    user: 'Priya K.',
                    role: 'Ops Manager',
                    avatar: 'PK',
                    action: 'ROLLBACK',
                    actionColor: 'orange',
                    entity: 'SBI Rewardz',
                    module: 'Merchandise',
                    moduleIcon: '🛍️',
                    field: 'config_snapshot',
                    before: 'v2.3',
                    after: 'v2.2',
                    ip: '192.168.1.42',
                    changeId: 'CHG-2026-0220-1689'
                  },
                  {
                    id: 5,
                    timestamp: 'Feb 21, 2026 · 16:55:12 IST',
                    relativeTime: '1 day ago',
                    user: 'System',
                    role: 'Automated',
                    avatar: 'SY',
                    action: 'CREDENTIAL_ROTATED',
                    actionColor: 'purple',
                    entity: 'Platform',
                    module: 'Vendors',
                    moduleIcon: '🔧',
                    field: 'api_credentials',
                    before: '••••••••A7X2',
                    after: '••••••••B9Y4',
                    ip: '10.0.0.1',
                    changeId: 'CHG-2026-0220-1654'
                  },
                ].flatMap((log) => {
                  const rows = [
                    <tr 
                      key={log.id}
                      className="border-b border-[#E2E8F0] hover:bg-[#F8FAFC] transition-colors cursor-pointer"
                      style={{ height: '44px' }}
                      onClick={() => setExpandedRow(expandedRow === log.id ? null : log.id)}
                    >
                      <td className="p-4">
                        <button className="text-[#64748B] hover:text-[#334155]">
                          {expandedRow === log.id ? (
                            <ChevronDown className="w-4 h-4" />
                          ) : (
                            <ChevronRight className="w-4 h-4" />
                          )}
                        </button>
                      </td>
                      <td className="p-4">
                        <div className="text-[14px] text-[#334155]">{log.timestamp}</div>
                        <div className="text-[12px] text-[#94A3B8]">{log.relativeTime}</div>
                      </td>
                      <td className="p-4">
                        <div className="flex items-center gap-2">
                          <div className="w-8 h-8 rounded-full bg-[#1A56DB]/10 flex items-center justify-center text-[#1A56DB] text-[11px] font-semibold">
                            {log.avatar}
                          </div>
                          <div>
                            <div className="text-[14px] text-[#334155] font-medium">{log.user}</div>
                            <div className="text-[12px] text-[#64748B]">{log.role}</div>
                          </div>
                        </div>
                      </td>
                      <td className="p-4">
                        <span className={`
                          px-2 py-1 text-[11px] rounded font-semibold uppercase
                          ${log.actionColor === 'blue' ? 'bg-[#DBEAFE] text-[#1A56DB]' : ''}
                          ${log.actionColor === 'teal' ? 'bg-[#CCFBF1] text-[#0D9488]' : ''}
                          ${log.actionColor === 'green' ? 'bg-[#D1FAE5] text-[#059669]' : ''}
                          ${log.actionColor === 'orange' ? 'bg-[#FEF3C7] text-[#D97706]' : ''}
                          ${log.actionColor === 'purple' ? 'bg-[#EDE9FE] text-[#7C3AED]' : ''}
                        `}>
                          {log.action}
                        </span>
                      </td>
                      <td className="p-4">
                        <span className="text-[14px] text-[#334155]">{log.entity}</span>
                      </td>
                      <td className="p-4">
                        <div className="flex items-center gap-1 text-[14px] text-[#334155]">
                          <span>{log.moduleIcon}</span>
                          <span>{log.module}</span>
                        </div>
                      </td>
                      <td className="p-4">
                        <span className="text-[13px] font-mono text-[#334155]">{log.field}</span>
                      </td>
                      <td className="p-4">
                        <div className="flex items-center gap-2 text-[13px]">
                          <span className="line-through text-[#DC2626] bg-[#FEE2E2] px-2 py-0.5 rounded font-mono">{log.before}</span>
                          <span className="text-[#94A3B8]">→</span>
                          <span className="text-[#059669] bg-[#D1FAE5] px-2 py-0.5 rounded font-mono">{log.after}</span>
                        </div>
                      </td>
                      <td className="p-4">
                        <span className="text-[13px] text-[#94A3B8] font-mono">{log.ip}</span>
                      </td>
                    </tr>
                  ];

                  // Expanded Row Detail
                  if (expandedRow === log.id) {
                    rows.push(
                      <tr key={`${log.id}-expanded`} className="bg-[#F8FAFC] border-b border-[#E2E8F0]">
                        <td colSpan={9} className="p-6">
                          <div className="space-y-4">
                            <div className="flex items-center justify-between">
                              <h4 className="text-[16px] font-semibold text-[#334155]">Full Change Record</h4>
                              <div className="flex items-center gap-2">
                                <button className="h-[32px] px-3 border border-[#E2E8F0] rounded text-[13px] text-[#334155] hover:bg-white flex items-center gap-2">
                                  <Copy className="w-3 h-3" />
                                  Copy Change ID
                                </button>
                                <button className="h-[32px] px-3 bg-[#D97706] text-white rounded text-[13px] hover:bg-[#D97706]/90 flex items-center gap-2">
                                  <RotateCcw className="w-3 h-3" />
                                  Rollback to "before" state
                                </button>
                              </div>
                            </div>

                            <div className="grid grid-cols-2 gap-4">
                              <div className="bg-white border border-[#E2E8F0] rounded-lg p-4">
                                <div className="text-[12px] font-semibold text-[#64748B] uppercase tracking-wide mb-2">Change ID</div>
                                <div className="text-[14px] font-mono text-[#334155]">{log.changeId}</div>
                              </div>
                              <div className="bg-white border border-[#E2E8F0] rounded-lg p-4">
                                <div className="text-[12px] font-semibold text-[#64748B] uppercase tracking-wide mb-2">Session ID</div>
                                <div className="text-[14px] font-mono text-[#334155]">sess_a7x9m2k</div>
                              </div>
                            </div>

                            <div className="bg-white border border-[#E2E8F0] rounded-lg p-4">
                              <div className="text-[14px] font-semibold text-[#334155] mb-3">Complete Diff</div>
                              <div className="bg-[#0F172A] rounded p-4 text-[13px] font-mono overflow-x-auto">
                                <div className="text-[#94A3B8]">{'{'}</div>
                                <div className="ml-4">
                                  <div className="text-[#E2E8F0]">"{log.field}": {'{'}</div>
                                  <div className="ml-4">
                                    <div className="bg-[#DC2626]/20 text-[#FCA5A5] px-2 -mx-2">"before": "{log.before}",</div>
                                    <div className="bg-[#059669]/20 text-[#86EFAC] px-2 -mx-2">"after": "{log.after}"</div>
                                  </div>
                                  <div className="text-[#E2E8F0]">{'}'}</div>
                                </div>
                                <div className="text-[#94A3B8]">{'}'}</div>
                              </div>
                            </div>

                            <div className="flex items-center gap-3">
                              <button className="flex items-center gap-2 text-[13px] text-[#1A56DB] hover:underline">
                                <Download className="w-4 h-4" />
                                Download "before" snapshot (JSON)
                              </button>
                              <button className="flex items-center gap-2 text-[13px] text-[#1A56DB] hover:underline">
                                <Download className="w-4 h-4" />
                                Download "after" snapshot (JSON)
                              </button>
                            </div>
                          </div>
                        </td>
                      </tr>
                    );
                  }

                  return rows;
                })}
              </tbody>
            </table>
          </div>

          {/* Pagination */}
          <div className="border-t border-[#E2E8F0] p-4 flex items-center justify-between">
            <div className="text-[14px] text-[#64748B]">
              Showing <span className="font-semibold text-[#334155]">1-5</span> of <span className="font-semibold text-[#334155]">847</span> records
            </div>
            <div className="flex items-center gap-2">
              <button className="h-[32px] px-3 border border-[#E2E8F0] rounded text-[14px] text-[#334155] hover:bg-[#F8FAFC] disabled:opacity-50 disabled:cursor-not-allowed" disabled>
                Previous
              </button>
              <button className="h-[32px] w-[32px] bg-[#1A56DB] text-white rounded text-[14px] font-medium">1</button>
              <button className="h-[32px] w-[32px] border border-[#E2E8F0] rounded text-[14px] text-[#334155] hover:bg-[#F8FAFC]">2</button>
              <button className="h-[32px] w-[32px] border border-[#E2E8F0] rounded text-[14px] text-[#334155] hover:bg-[#F8FAFC]">3</button>
              <span className="text-[#94A3B8]">...</span>
              <button className="h-[32px] w-[32px] border border-[#E2E8F0] rounded text-[14px] text-[#334155] hover:bg-[#F8FAFC]">170</button>
              <button className="h-[32px] px-3 border border-[#E2E8F0] rounded text-[14px] text-[#334155] hover:bg-[#F8FAFC]">
                Next
              </button>
            </div>
          </div>
        </div>

        {/* Summary Stats */}
        <div className="grid grid-cols-4 gap-6 mt-6">
          <div className="bg-white rounded-lg border border-[#E2E8F0] p-4" style={{ boxShadow: '0 1px 3px rgba(0,0,0,0.08)' }}>
            <div className="text-[12px] text-[#64748B] mb-1">Total Changes (7d)</div>
            <div className="text-[24px] font-bold text-[#0F172A]">847</div>
          </div>
          <div className="bg-white rounded-lg border border-[#E2E8F0] p-4" style={{ boxShadow: '0 1px 3px rgba(0,0,0,0.08)' }}>
            <div className="text-[12px] text-[#64748B] mb-1">Unique Users</div>
            <div className="text-[24px] font-bold text-[#0F172A]">12</div>
          </div>
          <div className="bg-white rounded-lg border border-[#E2E8F0] p-4" style={{ boxShadow: '0 1px 3px rgba(0,0,0,0.08)' }}>
            <div className="text-[12px] text-[#64748B] mb-1">Rollbacks</div>
            <div className="text-[24px] font-bold text-[#DC2626]">3</div>
          </div>
          <div className="bg-white rounded-lg border border-[#E2E8F0] p-4" style={{ boxShadow: '0 1px 3px rgba(0,0,0,0.08)' }}>
            <div className="text-[12px] text-[#64748B] mb-1">Approvals Pending</div>
            <div className="text-[24px] font-bold text-[#D97706]">5</div>
          </div>
        </div>
      </div>
    </div>
  );
}