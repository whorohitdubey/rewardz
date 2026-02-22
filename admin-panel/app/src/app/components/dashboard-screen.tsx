import { RefreshCw, ArrowRight, Clock, User, AlertCircle } from 'lucide-react';
import { vendors, entities, incidents, pendingApprovals, activityLog, moduleIcons, type ModuleType } from '../data/mock-data';
import { VendorStatusChip, ModuleStatusDot } from './ops-status-chip';
import { Sparkline } from './ops-sparkline';

interface DashboardScreenProps {
  onNavigateToEntity?: () => void;
}

export function DashboardScreen({ onNavigateToEntity }: DashboardScreenProps) {
  const now = new Date();
  const dateStr = now.toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric', year: 'numeric' });
  const timeStr = now.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' });

  // Mock error rate data for sparklines
  const errorRateData = [0.2, 0.3, 0.5, 0.4, 0.6, 0.8, 1.2, 1.5, 1.8, 2.1, 2.5, 2.8];

  return (
    <div className="flex-1 bg-[#F8FAFC] overflow-auto">
      <div className="p-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-2xl font-bold text-[#1E293B]">Operations Dashboard</h1>
          <p className="text-sm text-[#94A3B8] mt-1">{dateStr} · {timeStr}</p>
        </div>

        {/* Info Banner */}
        <div className="bg-gradient-to-r from-[#1A56DB] to-[#7C3AED] rounded-lg p-6 mb-6 text-white">
          <div className="flex items-start justify-between">
            <div>
              <h2 className="text-xl font-semibold mb-2">Welcome to RewardOps Platform</h2>
              <p className="text-white/90 text-sm mb-3">
                Centralized control panel for managing loyalty & rewards modules across all partner marketplaces
              </p>
              <div className="flex items-center gap-4 text-sm">
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full bg-white"></div>
                  <span>{entities.length} Active Entities</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full bg-white"></div>
                  <span>{vendors.length} Integrated Vendors</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full bg-white"></div>
                  <span>4 Marketplace Modules</span>
                </div>
              </div>
            </div>
            <button 
              onClick={onNavigateToEntity}
              className="bg-white text-[#1A56DB] px-4 py-2 rounded text-sm font-medium hover:bg-white/90 transition-colors flex items-center gap-2"
            >
              View Entity Details
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Row 1 - Status Strip */}
        <div className="grid grid-cols-3 gap-6 mb-6">
          {/* Vendor Health Summary */}
          <div className="bg-white rounded-lg p-6 shadow-sm border border-[#E2E8F0]">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold text-[#1E293B]">Vendor Health</h3>
              <div className="flex items-center gap-1">
                <span className="relative flex w-2 h-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#059669] opacity-75"></span>
                  <span className="relative inline-flex rounded-full w-2 h-2 bg-[#059669]"></span>
                </span>
              </div>
            </div>
            
            <div className="space-y-3">
              {vendors.map(vendor => (
                <div key={vendor.id} className="flex items-center justify-between">
                  <span className="text-sm text-[#475569] min-w-[100px]">{vendor.name}</span>
                  <div className="flex gap-2">
                    {vendor.modules.map(module => (
                      <div key={module} className="text-xs" title={module}>
                        {moduleIcons[module]}
                      </div>
                    ))}
                  </div>
                  <VendorStatusChip status={vendor.status} latency={vendor.latency} />
                </div>
              ))}
            </div>

            <div className="mt-4 pt-4 border-t border-[#E2E8F0] flex items-center justify-between">
              <span className="text-xs text-[#94A3B8]">Last checked 42 seconds ago</span>
              <button className="text-xs text-[#1A56DB] hover:underline flex items-center gap-1">
                <RefreshCw className="w-3 h-3" />
                Refresh
              </button>
            </div>
          </div>

          {/* Active Incidents */}
          <div className="bg-white rounded-lg p-6 shadow-sm border border-[#E2E8F0]">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold text-[#1E293B]">Active Incidents</h3>
              <div className="text-3xl font-bold text-[#DC2626]">{incidents.length}</div>
            </div>

            <div className="space-y-3">
              {incidents.map(incident => (
                <div key={incident.id} className="border border-[#E2E8F0] rounded p-3">
                  <div className="flex items-start gap-2 mb-1">
                    <span className="text-lg">{moduleIcons[incident.module]}</span>
                    <div className="flex-1">
                      <div className="text-sm font-medium text-[#1E293B]">{incident.entity}</div>
                      <div className="text-xs text-[#475569] mt-1">{incident.description}</div>
                    </div>
                  </div>
                  <div className="text-xs text-[#94A3B8] mt-2">{incident.timestamp}</div>
                </div>
              ))}
            </div>

            <button className="mt-4 text-sm text-[#1A56DB] hover:underline flex items-center gap-1">
              View all incidents
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          {/* Pending Approvals */}
          <div className="bg-white rounded-lg p-6 shadow-sm border border-[#E2E8F0]">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold text-[#1E293B]">Pending Approvals</h3>
              <div className="text-3xl font-bold text-[#D97706]">{pendingApprovals.length}</div>
            </div>

            <div className="space-y-2">
              {pendingApprovals.map(approval => (
                <div key={approval.id} className="border-l-2 border-[#D97706] pl-3 py-2">
                  <div className="text-sm font-medium text-[#1E293B]">{approval.type}</div>
                  <div className="text-xs text-[#475569] mt-1">{approval.entity}</div>
                  <div className="flex items-center gap-2 mt-1">
                    <span className="text-xs text-[#94A3B8]">by {approval.requestedBy}</span>
                    <span className="text-xs text-[#94A3B8]">· {approval.requestedAt}</span>
                  </div>
                </div>
              ))}
            </div>

            <button className="mt-4 text-sm text-[#1A56DB] hover:underline flex items-center gap-1">
              Review all
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Row 2 */}
        <div className="grid grid-cols-3 gap-6 mb-6">
          {/* Module Status Grid */}
          <div className="col-span-2 bg-white rounded-lg p-6 shadow-sm border border-[#E2E8F0]">
            <h3 className="text-lg font-semibold text-[#1E293B] mb-4">Module Status</h3>
            
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-[#E2E8F0]">
                    <th className="text-left py-3 px-4 text-xs font-semibold text-[#475569] uppercase tracking-wider">
                      Entity
                    </th>
                    <th className="text-center py-3 px-4 text-xs font-semibold text-[#475569] uppercase tracking-wider">
                      ✈️ Flights
                    </th>
                    <th className="text-center py-3 px-4 text-xs font-semibold text-[#475569] uppercase tracking-wider">
                      🏨 Hotels
                    </th>
                    <th className="text-center py-3 px-4 text-xs font-semibold text-[#475569] uppercase tracking-wider">
                      🎁 EGV
                    </th>
                    <th className="text-center py-3 px-4 text-xs font-semibold text-[#475569] uppercase tracking-wider">
                      🛍️ Merch
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {entities.map(entity => (
                    <tr key={entity.id} className="border-b border-[#E2E8F0] hover:bg-[#F8FAFC]">
                      <td className="py-3 px-4">
                        <div>
                          <div className="text-sm font-medium text-[#1E293B]">{entity.name}</div>
                          <div className="text-xs text-[#94A3B8]">{entity.code}</div>
                        </div>
                      </td>
                      <td className="py-3 px-4 text-center">
                        <ModuleStatusDot 
                          enabled={entity.modules.flights.enabled} 
                          vendor={entity.modules.flights.primaryVendor?.substring(0, 3).toUpperCase()}
                        />
                      </td>
                      <td className="py-3 px-4 text-center">
                        <ModuleStatusDot 
                          enabled={entity.modules.hotels.enabled}
                          vendor={entity.modules.hotels.primaryVendor?.substring(0, 3).toUpperCase()}
                        />
                      </td>
                      <td className="py-3 px-4 text-center">
                        <ModuleStatusDot 
                          enabled={entity.modules.egv.enabled}
                          vendor={entity.modules.egv.primaryVendor?.substring(0, 3).toUpperCase()}
                        />
                      </td>
                      <td className="py-3 px-4 text-center">
                        <ModuleStatusDot 
                          enabled={entity.modules.merchandise.enabled}
                          vendor={entity.modules.merchandise.primaryVendor?.substring(0, 3).toUpperCase()}
                        />
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Recent Activity Feed */}
          <div className="bg-white rounded-lg p-6 shadow-sm border border-[#E2E8F0]">
            <h3 className="text-lg font-semibold text-[#1E293B] mb-4">Recent Activity</h3>
            
            <div className="space-y-4">
              {activityLog.slice(0, 6).map(activity => {
                const borderColors = {
                  publish: 'border-[#1A56DB]',
                  rollback: 'border-[#D97706]',
                  disable: 'border-[#DC2626]',
                  update: 'border-[#0D9488]'
                };

                return (
                  <div key={activity.id} className={`border-l-2 ${borderColors[activity.actionType]} pl-3`}>
                    <div className="flex items-start gap-2">
                      <div className="w-6 h-6 rounded-full bg-[#1A56DB] text-white text-xs flex items-center justify-center flex-shrink-0">
                        {activity.user.charAt(0)}
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="text-xs text-[#475569]">{activity.action}</div>
                        <div className="text-xs text-[#94A3B8] mt-0.5">{activity.entity}</div>
                        <div className="text-xs text-[#94A3B8] mt-0.5">{activity.timestamp}</div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Row 3 */}
        <div className="grid grid-cols-3 gap-6">
          {/* Sync Status */}
          <div className="bg-white rounded-lg p-6 shadow-sm border border-[#E2E8F0]">
            <h3 className="text-lg font-semibold text-[#1E293B] mb-4">Sync Status</h3>
            
            <div className="space-y-3">
              {vendors.map(vendor => (
                <div key={vendor.id} className="flex items-center justify-between">
                  <div className="flex-1">
                    <div className="text-sm font-medium text-[#1E293B]">{vendor.name}</div>
                    <div className="text-xs text-[#94A3B8] mt-0.5">
                      Last: {vendor.lastSync} · Next: {vendor.nextSync}
                    </div>
                  </div>
                  <button className="text-xs text-[#1A56DB] hover:underline px-3 py-1 border border-[#1A56DB] rounded">
                    Sync
                  </button>
                </div>
              ))}
            </div>
          </div>

          {/* Low Stock Alerts */}
          <div className="bg-white rounded-lg p-6 shadow-sm border border-[#E2E8F0]">
            <h3 className="text-lg font-semibold text-[#1E293B] mb-4">Low Stock Alerts</h3>
            
            <div className="space-y-3">
              <div className="bg-[#DC2626]/5 border border-[#DC2626]/20 rounded p-3">
                <div className="flex items-center justify-between">
                  <div className="flex-1">
                    <div className="text-sm font-medium text-[#1E293B]">Dominos</div>
                    <div className="text-xs text-[#475569] mt-0.5">Food & Beverage · SBI</div>
                    <div className="text-xs font-bold text-[#DC2626] mt-1">Stock: 0</div>
                  </div>
                  <AlertCircle className="w-5 h-5 text-[#DC2626]" />
                </div>
              </div>

              <div className="border border-[#D97706]/20 rounded p-3">
                <div className="flex items-center justify-between">
                  <div className="flex-1">
                    <div className="text-sm font-medium text-[#1E293B]">Starbucks</div>
                    <div className="text-xs text-[#475569] mt-0.5">Food & Beverage · HDFC</div>
                    <div className="text-xs font-medium text-[#D97706] mt-1">Stock: 45</div>
                  </div>
                  <AlertCircle className="w-5 h-5 text-[#D97706]" />
                </div>
              </div>
            </div>
          </div>

          {/* Partner Activity */}
          <div className="bg-white rounded-lg p-6 shadow-sm border border-[#E2E8F0]">
            <h3 className="text-lg font-semibold text-[#1E293B] mb-4">Partner Activity</h3>
            
            <div className="space-y-3">
              {[
                { name: 'Priya S.', entity: 'SBI Rewardz', lastLogin: '2 hours ago', pending: 1 },
                { name: 'Rahul M.', entity: 'ICICI Rewards', lastLogin: '5 hours ago', pending: 2 },
                { name: 'Anita K.', entity: 'HDFC SmartBuy', lastLogin: '1 day ago', pending: 0 },
                { name: 'Vijay P.', entity: 'Axis Privilege', lastLogin: '18 days ago', pending: 0, dormant: true }
              ].map((partner, idx) => (
                <div key={idx} className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full bg-[#1A56DB] text-white text-xs flex items-center justify-center flex-shrink-0">
                    {partner.name.charAt(0)}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="text-sm font-medium text-[#1E293B] flex items-center gap-2">
                      {partner.name}
                      {partner.dormant && (
                        <span className="w-2 h-2 rounded-full bg-[#D97706]" title="Dormant" />
                      )}
                    </div>
                    <div className="text-xs text-[#94A3B8]">{partner.entity}</div>
                    <div className="text-xs text-[#94A3B8]">Last login: {partner.lastLogin}</div>
                  </div>
                  {partner.pending > 0 && (
                    <span className="bg-[#D97706] text-white text-xs rounded-full px-2 py-0.5">
                      {partner.pending}
                    </span>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}