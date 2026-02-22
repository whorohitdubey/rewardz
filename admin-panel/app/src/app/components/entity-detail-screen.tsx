import { useState } from 'react';
import { Edit, Pause, Copy, ExternalLink, ChevronRight } from 'lucide-react';
import { entities, vendors, activityLog, type ModuleType } from '../data/mock-data';
import { StatusChip, ModuleStatusDot } from './ops-status-chip';
import { Switch } from './ui/switch';
import { AdvancedModuleSettings } from './advanced-module-settings';
import { EGVSummaryPanel } from './egv-summary-panel';

export function EntityDetailScreen({ onNavigate }: { onNavigate?: (screen: string) => void }) {
  const entity = entities[0]; // SBI Rewardz
  const [activeTab, setActiveTab] = useState('modules');
  const [showAdvancedSettings, setShowAdvancedSettings] = useState(false);
  const [selectedModuleType, setSelectedModuleType] = useState<ModuleType | null>(null);
  const [selectedModuleName, setSelectedModuleName] = useState<string>('');

  const tabs = [
    { id: 'overview', label: 'Overview' },
    { id: 'modules', label: 'Modules' },
    { id: 'products', label: 'Products' },
    { id: 'vendors', label: 'Vendors' },
    { id: 'governance', label: 'Governance Rules' },
    { id: 'reports', label: 'Reports' },
    { id: 'changelog', label: 'Change Log' }
  ];

  const modules = [
    {
      id: 'flights' as ModuleType,
      name: 'Flights',
      icon: '✈️',
      enabled: entity.modules.flights.enabled,
      primaryVendor: entity.modules.flights.primaryVendor,
      fallbackVendor: entity.modules.flights.fallbackVendor,
      config: {
        markup: '3.5%',
        advanceBooking: '365 days',
        airlines: 'All',
        maxBookings: '5 per day'
      },
      lastChanged: '2 hours ago by Priya S.'
    },
    {
      id: 'hotels' as ModuleType,
      name: 'Hotels',
      icon: '🏨',
      enabled: entity.modules.hotels.enabled,
      primaryVendor: entity.modules.hotels.primaryVendor,
      fallbackVendor: entity.modules.hotels.fallbackVendor,
      config: {
        markup: '4%',
        advanceBooking: '180 days',
        starRating: '3+ stars',
        cities: 'Top 50 cities'
      },
      lastChanged: '1 day ago by Rahul M.'
    },
    {
      id: 'egv' as ModuleType,
      name: 'E-Gift Vouchers',
      icon: '🎁',
      enabled: entity.modules.egv.enabled,
      primaryVendor: entity.modules.egv.primaryVendor,
      fallbackVendor: entity.modules.egv.fallbackVendor,
      config: {
        margin: '2-3%',
        categories: '12 active',
        brands: '47 brands',
        minValue: '₹100'
      },
      lastChanged: '3 hours ago by Priya S.'
    },
    {
      id: 'merchandise' as ModuleType,
      name: 'Merchandise',
      icon: '🛍️',
      enabled: entity.modules.merchandise.enabled,
      primaryVendor: entity.modules.merchandise.primaryVendor,
      fallbackVendor: entity.modules.merchandise.fallbackVendor,
      config: {
        markup: '5%',
        categories: 'Electronics, Home',
        shipping: 'Free above ₹2000',
        returns: '7 days'
      },
      lastChanged: 'Never'
    }
  ];

  return (
    <div className="flex-1 bg-[#F8FAFC] overflow-auto">
      <div className="p-8">
        {/* Breadcrumb */}
        <div className="flex items-center gap-2 text-sm text-[#94A3B8] mb-4">
          <span className="hover:text-[#1A56DB] cursor-pointer">Entities</span>
          <ChevronRight className="w-4 h-4" />
          <span className="text-[#1E293B]">{entity.name}</span>
        </div>

        {/* Header */}
        <div className="bg-white rounded-lg p-6 shadow-sm border border-[#E2E8F0] mb-6">
          <div className="flex items-start justify-between mb-4">
            <div className="flex items-center gap-4">
              <div>
                <div className="flex items-center gap-3 mb-2">
                  <h1 className="text-2xl font-bold text-[#1E293B]">{entity.name}</h1>
                  <span className="px-3 py-1 bg-[#1A56DB]/10 text-[#1A56DB] font-mono text-sm rounded border border-[#1A56DB]/20">
                    {entity.code}
                  </span>
                  <StatusChip variant="success" label="ACTIVE" size="sm" showDot />
                </div>
                <div className="flex items-center gap-4 text-sm text-[#475569]">
                  <span className="px-2 py-0.5 bg-[#F8FAFC] rounded border border-[#E2E8F0]">
                    {entity.type}
                  </span>
                  <span>Created: Jan 15, 2024</span>
                  <span>Last modified: 2 hours ago</span>
                </div>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <button className="px-4 py-2 border border-[#E2E8F0] text-[#475569] rounded text-sm hover:bg-[#F8FAFC] transition-colors flex items-center gap-2">
                <Edit className="w-4 h-4" />
                Edit Entity
              </button>
              <button className="px-4 py-2 border border-[#D97706] text-[#D97706] rounded text-sm hover:bg-[#D97706]/5 transition-colors flex items-center gap-2">
                <Pause className="w-4 h-4" />
                Pause
              </button>
              <button className="px-4 py-2 border border-[#E2E8F0] text-[#475569] rounded text-sm hover:bg-[#F8FAFC] transition-colors flex items-center gap-2">
                <Copy className="w-4 h-4" />
                Duplicate Config
              </button>
              <button className="px-4 py-2 bg-[#1A56DB] text-white rounded text-sm hover:bg-[#1A56DB]/90 transition-colors flex items-center gap-2">
                <ExternalLink className="w-4 h-4" />
                View as Partner
              </button>
            </div>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-4 gap-4 pt-4 border-t border-[#E2E8F0]">
            <div>
              <div className="text-xs text-[#94A3B8] mb-1">Active Users (24h)</div>
              <div className="text-2xl font-bold text-[#1E293B]">{entity.activeUsers.toLocaleString()}</div>
            </div>
            <div>
              <div className="text-xs text-[#94A3B8] mb-1">Active Modules</div>
              <div className="text-2xl font-bold text-[#1E293B]">
                {Object.values(entity.modules).filter(m => m.enabled).length} / 4
              </div>
            </div>
            <div>
              <div className="text-xs text-[#94A3B8] mb-1">Published Products</div>
              <div className="text-2xl font-bold text-[#1E293B]">247</div>
            </div>
            <div>
              <div className="text-xs text-[#94A3B8] mb-1">Monthly Transactions</div>
              <div className="text-2xl font-bold text-[#1E293B]">12,450</div>
            </div>
          </div>
        </div>

        {/* Tabs */}
        <div className="bg-white rounded-t-lg border-b border-[#E2E8F0] px-6 shadow-sm">
          <div className="flex items-center gap-1 -mb-px">
            {tabs.map(tab => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`
                  px-4 py-3 text-sm font-medium transition-colors relative
                  ${activeTab === tab.id 
                    ? 'text-[#1A56DB] border-b-2 border-[#1A56DB]' 
                    : 'text-[#475569] hover:text-[#1E293B]'
                  }
                `}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* Tab Content */}
        <div className="bg-white rounded-b-lg p-6 shadow-sm border-x border-b border-[#E2E8F0]">
          {activeTab === 'modules' && (
            <div className="grid grid-cols-2 gap-6">
              {modules.map(module => (
                <div 
                  key={module.id}
                  className={`
                    border-2 rounded-lg p-6 transition-all
                    ${module.enabled 
                      ? 'border-[#1A56DB] bg-white' 
                      : 'border-[#E2E8F0] bg-[#F8FAFC]'
                    }
                  `}
                >
                  {/* Module Header */}
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex items-center gap-3">
                      <div className="text-3xl">{module.icon}</div>
                      <div>
                        <h3 className="text-lg font-semibold text-[#1E293B]">{module.name}</h3>
                        <div className="text-xs text-[#94A3B8] mt-0.5">
                          {module.lastChanged}
                        </div>
                      </div>
                    </div>
                    <Switch checked={module.enabled} />
                  </div>

                  {/* Vendor Selection */}
                  {module.enabled && (
                    <div className="space-y-3 mb-4">
                      <div>
                        <label className="text-xs text-[#475569] mb-1 block">Primary Vendor</label>
                        <select className="w-full px-3 py-2 border border-[#E2E8F0] rounded text-sm focus:outline-none focus:ring-2 focus:ring-[#1A56DB]">
                          <option>{vendors.find(v => v.id === module.primaryVendor)?.name || 'Select vendor'}</option>
                          {vendors.filter(v => v.modules.includes(module.id)).map(v => (
                            <option key={v.id} value={v.id}>{v.name}</option>
                          ))}
                        </select>
                      </div>

                      {module.fallbackVendor && (
                        <div>
                          <label className="text-xs text-[#475569] mb-1 block">Fallback Vendor</label>
                          <select className="w-full px-3 py-2 border border-[#E2E8F0] rounded text-sm focus:outline-none focus:ring-2 focus:ring-[#1A56DB]">
                            <option>{vendors.find(v => v.id === module.fallbackVendor)?.name || 'Select vendor'}</option>
                            {vendors.filter(v => v.modules.includes(module.id)).map(v => (
                              <option key={v.id} value={v.id}>{v.name}</option>
                            ))}
                          </select>
                        </div>
                      )}
                    </div>
                  )}

                  {/* Config Fields */}
                  {module.enabled && (
                    <div className="grid grid-cols-2 gap-3 mb-4">
                      {Object.entries(module.config).map(([key, value]) => (
                        <div key={key} className="bg-[#F8FAFC] rounded p-2">
                          <div className="text-xs text-[#94A3B8] mb-0.5 capitalize">
                            {key.replace(/([A-Z])/g, ' $1').trim()}
                          </div>
                          <div className="text-sm font-medium text-[#1E293B]">{value}</div>
                        </div>
                      ))}
                    </div>
                  )}

                  {/* Footer */}
                  <button
                    className="text-sm text-[#1A56DB] hover:underline"
                    onClick={() => {
                      setShowAdvancedSettings(true);
                      setSelectedModuleType(module.id);
                      setSelectedModuleName(module.name);
                    }}
                  >
                    Advanced Settings →
                  </button>
                </div>
              ))}
            </div>
          )}

          {activeTab === 'changelog' && (
            <div>
              <div className="mb-4">
                <h3 className="text-lg font-semibold text-[#1E293B] mb-2">Change History</h3>
                <p className="text-sm text-[#475569]">
                  Complete audit trail of all configuration changes for this entity
                </p>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-[#E2E8F0] bg-[#F8FAFC]">
                      <th className="text-left py-3 px-4 text-xs font-semibold text-[#475569] uppercase tracking-wider">
                        Timestamp
                      </th>
                      <th className="text-left py-3 px-4 text-xs font-semibold text-[#475569] uppercase tracking-wider">
                        Changed By
                      </th>
                      <th className="text-left py-3 px-4 text-xs font-semibold text-[#475569] uppercase tracking-wider">
                        Module
                      </th>
                      <th className="text-left py-3 px-4 text-xs font-semibold text-[#475569] uppercase tracking-wider">
                        Field
                      </th>
                      <th className="text-left py-3 px-4 text-xs font-semibold text-[#475569] uppercase tracking-wider">
                        Previous Value
                      </th>
                      <th className="text-left py-3 px-4 text-xs font-semibold text-[#475569] uppercase tracking-wider">
                        New Value
                      </th>
                      <th className="py-3 px-4"></th>
                    </tr>
                  </thead>
                  <tbody>
                    {[
                      { time: '2 hours ago', user: 'Priya S.', module: 'Flights', field: 'Markup %', prev: '3.0%', new: '3.5%' },
                      { time: '5 hours ago', user: 'Priya S.', module: 'EGV', field: 'Primary Vendor', prev: 'QwikCilver', new: 'Woohoo' },
                      { time: '1 day ago', user: 'Rahul M.', module: 'Hotels', field: 'Advance Booking', prev: '120 days', new: '180 days' },
                      { time: '3 days ago', user: 'Priya S.', module: 'Flights', field: 'Max Bookings', prev: '3 per day', new: '5 per day' }
                    ].map((change, idx) => (
                      <tr key={idx} className="border-b border-[#E2E8F0] hover:bg-[#F8FAFC]">
                        <td className="py-3 px-4">
                          <span className="text-sm text-[#475569]">{change.time}</span>
                        </td>
                        <td className="py-3 px-4">
                          <div className="flex items-center gap-2">
                            <div className="w-6 h-6 rounded-full bg-[#1A56DB] text-white text-xs flex items-center justify-center">
                              {change.user.charAt(0)}
                            </div>
                            <span className="text-sm text-[#1E293B]">{change.user}</span>
                          </div>
                        </td>
                        <td className="py-3 px-4">
                          <span className="text-sm text-[#1E293B]">{change.module}</span>
                        </td>
                        <td className="py-3 px-4">
                          <span className="text-sm text-[#475569]">{change.field}</span>
                        </td>
                        <td className="py-3 px-4">
                          <span className="text-sm text-[#DC2626] line-through bg-[#DC2626]/5 px-2 py-1 rounded">
                            {change.prev}
                          </span>
                        </td>
                        <td className="py-3 px-4">
                          <span className="text-sm text-[#059669] bg-[#059669]/5 px-2 py-1 rounded font-medium">
                            {change.new}
                          </span>
                        </td>
                        <td className="py-3 px-4">
                          <button className="text-sm text-[#1A56DB] hover:underline">
                            Rollback
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {activeTab !== 'modules' && activeTab !== 'changelog' && (
            <div className="text-center py-12">
              <div className="text-4xl mb-2">📋</div>
              <h3 className="text-lg font-semibold text-[#1E293B] mb-1">
                {tabs.find(t => t.id === activeTab)?.label}
              </h3>
              <p className="text-sm text-[#475569]">
                This tab content is coming soon
              </p>
            </div>
          )}
        </div>
      </div>

      {/* Advanced Module Settings */}
      {showAdvancedSettings && selectedModuleType && (
        <AdvancedModuleSettings
          moduleType={selectedModuleType}
          moduleName={selectedModuleName}
          onClose={() => setShowAdvancedSettings(false)}
        />
      )}

      {/* EGV Summary Panel - Show in a side panel */}
      {activeTab === 'modules' && entity.modules.egv.enabled && onNavigate && (
        <div className="mt-6">
          <EGVSummaryPanel onNavigate={onNavigate} />
        </div>
      )}
    </div>
  );
}