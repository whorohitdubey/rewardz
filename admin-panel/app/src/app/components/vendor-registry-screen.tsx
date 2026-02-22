import { useState } from 'react';
import { Plus, AlertTriangle, Check, Clock, Play, Pause, X as XIcon, ChevronDown } from 'lucide-react';
import { vendors, entities, type Vendor } from '../data/mock-data';
import { VendorStatusChip } from './ops-status-chip';

type VendorLifecycleState = 'ONBOARDING' | 'ACTIVE' | 'DEGRADED' | 'DISABLED' | 'REACTIVATING';

interface VendorWithState extends Vendor {
  state: VendorLifecycleState;
}

interface VendorRegistryScreenProps {
  onNavigate?: (screen: string) => void;
}

export function VendorRegistryScreen({ onNavigate }: VendorRegistryScreenProps = {}) {
  const [showOnboarding, setShowOnboarding] = useState(false);
  const [selectedVendor, setSelectedVendor] = useState<VendorWithState | null>(null);
  const [showDisableConfirmation, setShowDisableConfirmation] = useState(false);

  const vendorsWithState: VendorWithState[] = vendors.map(v => ({
    ...v,
    state: v.status === 'UP' ? 'ACTIVE' : v.status === 'DEGRADED' ? 'DEGRADED' : 'ACTIVE'
  })) as VendorWithState[];

  const getStateColor = (state: VendorLifecycleState) => {
    switch (state) {
      case 'ONBOARDING': return 'text-[#1A56DB] bg-[#1A56DB]/10';
      case 'ACTIVE': return 'text-[#059669] bg-[#059669]/10';
      case 'DEGRADED': return 'text-[#D97706] bg-[#D97706]/10';
      case 'DISABLED': return 'text-[#94A3B8] bg-[#94A3B8]/10';
      case 'REACTIVATING': return 'text-[#7C3AED] bg-[#7C3AED]/10';
    }
  };

  return (
    <div className="flex-1 bg-[#F8FAFC] overflow-auto">
      <div className="p-8">
        {/* Header */}
        <div className="flex items-start justify-between mb-6">
          <div>
            <h1 className="text-2xl font-bold text-[#1E293B]">Vendor Registry</h1>
            <p className="text-sm text-[#94A3B8] mt-1">
              Manage vendor integrations, credentials, and lifecycle states
            </p>
          </div>
          <button
            onClick={() => onNavigate?.('vendor-onboarding')}
            className="px-4 py-2 bg-[#1A56DB] text-white rounded hover:bg-[#1A56DB]/90 transition-colors flex items-center gap-2"
          >
            <Plus className="w-4 h-4" />
            Onboard New Vendor
          </button>
        </div>

        {/* Vendor List */}
        <div className="bg-white rounded-lg border border-[#E2E8F0] shadow-sm">
          <table className="w-full">
            <thead>
              <tr className="border-b border-[#E2E8F0] bg-[#F8FAFC]">
                <th className="text-left py-3 px-4 text-xs font-semibold text-[#475569] uppercase tracking-wider">
                  Vendor
                </th>
                <th className="text-left py-3 px-4 text-xs font-semibold text-[#475569] uppercase tracking-wider">
                  Lifecycle State
                </th>
                <th className="text-left py-3 px-4 text-xs font-semibold text-[#475569] uppercase tracking-wider">
                  Health Status
                </th>
                <th className="text-left py-3 px-4 text-xs font-semibold text-[#475569] uppercase tracking-wider">
                  Modules
                </th>
                <th className="text-right py-3 px-4 text-xs font-semibold text-[#475569] uppercase tracking-wider">
                  Entities Using
                </th>
                <th className="text-left py-3 px-4 text-xs font-semibold text-[#475569] uppercase tracking-wider">
                  Last Incident
                </th>
                <th className="py-3 px-4"></th>
              </tr>
            </thead>
            <tbody>
              {vendorsWithState.map(vendor => (
                <tr 
                  key={vendor.id}
                  className="border-b border-[#E2E8F0] hover:bg-[#F8FAFC] cursor-pointer"
                  onClick={() => setSelectedVendor(vendor)}
                >
                  <td className="py-3 px-4">
                    <div className="text-sm font-medium text-[#1E293B]">{vendor.name}</div>
                    <div className="text-xs text-[#94A3B8]">ID: {vendor.id}</div>
                  </td>
                  <td className="py-3 px-4">
                    <span className={`inline-block px-2 py-1 text-xs font-medium rounded ${getStateColor(vendor.state)}`}>
                      {vendor.state}
                    </span>
                  </td>
                  <td className="py-3 px-4">
                    <VendorStatusChip status={vendor.status} />
                  </td>
                  <td className="py-3 px-4">
                    <div className="flex gap-1">
                      {vendor.modules.map(module => (
                        <span key={module} className="px-2 py-1 bg-[#0D9488]/10 text-[#0D9488] text-xs rounded">
                          {module}
                        </span>
                      ))}
                    </div>
                  </td>
                  <td className="py-3 px-4 text-right">
                    <span className="text-sm text-[#1E293B]">
                      {entities.filter(e => 
                        Object.values(e.modules).some(m => 
                          m.primaryVendor === vendor.id || m.fallbackVendor === vendor.id
                        )
                      ).length}
                    </span>
                  </td>
                  <td className="py-3 px-4">
                    <span className="text-xs text-[#94A3B8]">
                      {vendor.status === 'DEGRADED' ? '15 mins ago' : 'None (7 days)'}
                    </span>
                  </td>
                  <td className="py-3 px-4">
                    <button className="text-[#1A56DB] hover:underline text-sm">
                      View Details →
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Vendor Detail Panel */}
      {selectedVendor && (
        <VendorDetailPanel
          vendor={selectedVendor}
          onClose={() => setSelectedVendor(null)}
          onDisable={() => {
            setShowDisableConfirmation(true);
          }}
        />
      )}

      {/* Onboarding Modal */}
      {showOnboarding && (
        <VendorOnboardingWizard onClose={() => setShowOnboarding(false)} />
      )}

      {/* Disable Confirmation */}
      {showDisableConfirmation && selectedVendor && (
        <VendorDisableConfirmation
          vendor={selectedVendor}
          onClose={() => setShowDisableConfirmation(false)}
          onConfirm={() => {
            setShowDisableConfirmation(false);
            setSelectedVendor(null);
          }}
        />
      )}
    </div>
  );
}

function VendorDetailPanel({ 
  vendor, 
  onClose,
  onDisable 
}: { 
  vendor: VendorWithState; 
  onClose: () => void;
  onDisable: () => void;
}) {
  const timeline = [
    { date: 'Feb 19, 2026', type: 'status', message: 'Vendor health degraded - high latency detected', color: 'text-[#D97706]' },
    { date: 'Feb 17, 2026', type: 'incident', message: 'Infrastructure outage - 2h 15m downtime', color: 'text-[#DC2626]' },
    { date: 'Feb 15, 2026', type: 'config', message: 'Updated API credentials', color: 'text-[#1A56DB]' },
    { date: 'Feb 10, 2026', type: 'entity', message: 'Added to ICICI Rewards entity', color: 'text-[#059669]' },
    { date: 'Feb 5, 2026', type: 'config', message: 'Increased rate limit to 1000/min', color: 'text-[#1A56DB]' },
    { date: 'Jan 28, 2026', type: 'status', message: 'Vendor activated and tested successfully', color: 'text-[#059669]' }
  ];

  const affectedEntities = entities.filter(e => 
    Object.values(e.modules).some(m => 
      m.primaryVendor === vendor.id || m.fallbackVendor === vendor.id
    )
  );

  return (
    <div className="fixed inset-y-0 right-0 w-[600px] bg-white shadow-2xl border-l border-[#E2E8F0] z-50 flex flex-col">
      {/* Header */}
      <div className="p-6 border-b border-[#E2E8F0]">
        <div className="flex items-start justify-between mb-4">
          <div>
            <h2 className="text-xl font-bold text-[#1E293B]">{vendor.name}</h2>
            <p className="text-sm text-[#475569] mt-1">Vendor ID: {vendor.id}</p>
          </div>
          <button onClick={onClose} className="text-[#94A3B8] hover:text-[#1E293B]">
            <XIcon className="w-5 h-5" />
          </button>
        </div>

        <div className="flex items-center gap-3">
          <span className={`inline-block px-3 py-1 text-sm font-medium rounded ${vendor.state === 'ACTIVE' ? 'text-[#059669] bg-[#059669]/10' : 'text-[#D97706] bg-[#D97706]/10'}`}>
            {vendor.state}
          </span>
          <VendorStatusChip status={vendor.status} latency={vendor.latency} />
        </div>
      </div>

      {/* Content */}
      <div className="flex-1 overflow-y-auto p-6 space-y-6">
        {/* Key Metrics */}
        <section>
          <h3 className="text-sm font-semibold text-[#1E293B] mb-3">Performance Metrics</h3>
          <div className="grid grid-cols-2 gap-3">
            <div className="bg-[#F8FAFC] rounded-lg p-3 border border-[#E2E8F0]">
              <div className="text-xs text-[#94A3B8] mb-1">Uptime (30d)</div>
              <div className="text-xl font-bold text-[#1E293B]">{vendor.uptime}%</div>
            </div>
            <div className="bg-[#F8FAFC] rounded-lg p-3 border border-[#E2E8F0]">
              <div className="text-xs text-[#94A3B8] mb-1">Error Rate</div>
              <div className="text-xl font-bold text-[#1E293B]">{vendor.errorRate}%</div>
            </div>
          </div>
        </section>

        {/* Entities Using This Vendor */}
        <section>
          <h3 className="text-sm font-semibold text-[#1E293B] mb-3">
            Entities Using ({affectedEntities.length})
          </h3>
          <div className="space-y-2">
            {affectedEntities.map(entity => (
              <div key={entity.id} className="flex items-center justify-between p-3 bg-[#F8FAFC] rounded border border-[#E2E8F0]">
                <div>
                  <div className="text-sm font-medium text-[#1E293B]">{entity.name}</div>
                  <div className="text-xs text-[#94A3B8]">
                    {Object.entries(entity.modules)
                      .filter(([_, m]) => m.primaryVendor === vendor.id || m.fallbackVendor === vendor.id)
                      .map(([key, m]) => `${key} (${m.primaryVendor === vendor.id ? 'primary' : 'fallback'})`)
                      .join(', ')}
                  </div>
                </div>
                <div className="text-xs text-[#475569]">
                  {entity.activeUsers.toLocaleString()} users
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Timeline */}
        <section>
          <h3 className="text-sm font-semibold text-[#1E293B] mb-3">Activity Timeline</h3>
          <div className="space-y-3">
            {timeline.map((item, idx) => (
              <div key={idx} className="flex gap-3">
                <div className="flex flex-col items-center">
                  <div className={`w-2 h-2 rounded-full ${item.color.replace('text-', 'bg-')}`} />
                  {idx < timeline.length - 1 && (
                    <div className="w-px h-full bg-[#E2E8F0] mt-1" />
                  )}
                </div>
                <div className="flex-1 pb-4">
                  <div className="text-xs text-[#94A3B8] mb-1">{item.date}</div>
                  <div className={`text-sm ${item.color}`}>{item.message}</div>
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>

      {/* Actions */}
      <div className="border-t border-[#E2E8F0] p-6 bg-[#F8FAFC] space-y-2">
        <button className="w-full px-4 py-2 bg-[#1A56DB] text-white rounded hover:bg-[#1A56DB]/90 transition-colors">
          Test Connection
        </button>
        <button className="w-full px-4 py-2 border border-[#E2E8F0] text-[#475569] rounded hover:bg-white transition-colors">
          Update Credentials
        </button>
        <button 
          onClick={onDisable}
          className="w-full px-4 py-2 border border-[#DC2626] text-[#DC2626] rounded hover:bg-[#DC2626]/5 transition-colors"
        >
          Disable Vendor
        </button>
      </div>
    </div>
  );
}

function VendorOnboardingWizard({ onClose }: { onClose: () => void }) {
  const [step, setStep] = useState(1);
  const [testStatus, setTestStatus] = useState<'idle' | 'testing' | 'success' | 'failed'>('idle');

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-8">
      <div className="bg-white rounded-lg w-full max-w-2xl">
        <div className="p-6 border-b border-[#E2E8F0]">
          <h2 className="text-xl font-bold text-[#1E293B]">Onboard New Vendor</h2>
          <p className="text-sm text-[#475569] mt-1">Step {step} of 3</p>
        </div>

        <div className="p-6 space-y-4">
          {step === 1 && (
            <>
              <div>
                <label className="text-sm font-medium text-[#1E293B] block mb-2">Vendor Name</label>
                <input
                  type="text"
                  placeholder="e.g., Booking.com"
                  className="w-full px-3 py-2 border border-[#E2E8F0] rounded"
                />
              </div>
              <div>
                <label className="text-sm font-medium text-[#1E293B] block mb-2">Modules Supported</label>
                <div className="space-y-2">
                  {['Flights', 'Hotels', 'EGV', 'Merchandise'].map(module => (
                    <label key={module} className="flex items-center gap-2">
                      <input type="checkbox" className="w-4 h-4" />
                      <span className="text-sm text-[#475569]">{module}</span>
                    </label>
                  ))}
                </div>
              </div>
            </>
          )}

          {step === 2 && (
            <>
              <div>
                <label className="text-sm font-medium text-[#1E293B] block mb-2">API Endpoint</label>
                <input
                  type="text"
                  placeholder="https://api.vendor.com/v1"
                  className="w-full px-3 py-2 border border-[#E2E8F0] rounded font-mono text-sm"
                />
              </div>
              <div>
                <label className="text-sm font-medium text-[#1E293B] block mb-2">API Key</label>
                <input
                  type="password"
                  placeholder="••••••••••••••••"
                  className="w-full px-3 py-2 border border-[#E2E8F0] rounded font-mono text-sm"
                />
              </div>
              <div>
                <label className="text-sm font-medium text-[#1E293B] block mb-2">API Secret</label>
                <input
                  type="password"
                  placeholder="••••••••••••••••"
                  className="w-full px-3 py-2 border border-[#E2E8F0] rounded font-mono text-sm"
                />
              </div>
            </>
          )}

          {step === 3 && (
            <div className="text-center py-8">
              {testStatus === 'idle' && (
                <>
                  <Clock className="w-16 h-16 text-[#94A3B8] mx-auto mb-4" />
                  <h3 className="text-lg font-semibold text-[#1E293B] mb-2">Ready to Test Connection</h3>
                  <p className="text-sm text-[#475569] mb-4">
                    Click "Test Connection" to verify vendor credentials
                  </p>
                </>
              )}
              {testStatus === 'testing' && (
                <>
                  <div className="w-16 h-16 border-4 border-[#1A56DB] border-t-transparent rounded-full animate-spin mx-auto mb-4" />
                  <h3 className="text-lg font-semibold text-[#1E293B] mb-2">Testing Connection...</h3>
                </>
              )}
              {testStatus === 'success' && (
                <>
                  <Check className="w-16 h-16 text-[#059669] mx-auto mb-4" />
                  <h3 className="text-lg font-semibold text-[#1E293B] mb-2">Connection Successful!</h3>
                  <p className="text-sm text-[#475569] mb-4">
                    Vendor is ready to be activated
                  </p>
                </>
              )}
              {testStatus === 'failed' && (
                <>
                  <AlertTriangle className="w-16 h-16 text-[#DC2626] mx-auto mb-4" />
                  <h3 className="text-lg font-semibold text-[#1E293B] mb-2">Connection Failed</h3>
                  <p className="text-sm text-[#475569] mb-4">
                    Unable to connect. Please check credentials and try again.
                  </p>
                </>
              )}
            </div>
          )}
        </div>

        <div className="border-t border-[#E2E8F0] p-6 flex items-center justify-between">
          <button
            onClick={step === 1 ? onClose : () => setStep(step - 1)}
            className="px-4 py-2 text-[#475569] hover:text-[#1E293B]"
          >
            {step === 1 ? 'Cancel' : 'Back'}
          </button>
          <div className="flex items-center gap-2">
            {step === 3 && testStatus === 'idle' && (
              <button
                onClick={() => {
                  setTestStatus('testing');
                  setTimeout(() => setTestStatus('success'), 2000);
                }}
                className="px-4 py-2 bg-[#1A56DB] text-white rounded hover:bg-[#1A56DB]/90"
              >
                Test Connection
              </button>
            )}
            {step < 3 && (
              <button
                onClick={() => setStep(step + 1)}
                className="px-4 py-2 bg-[#1A56DB] text-white rounded hover:bg-[#1A56DB]/90"
              >
                Next
              </button>
            )}
            {step === 3 && testStatus === 'success' && (
              <button
                onClick={onClose}
                className="px-4 py-2 bg-[#059669] text-white rounded hover:bg-[#059669]/90"
              >
                Activate Vendor
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

function VendorDisableConfirmation({ 
  vendor, 
  onClose, 
  onConfirm 
}: { 
  vendor: VendorWithState; 
  onClose: () => void;
  onConfirm: () => void;
}) {
  const [confirmText, setConfirmText] = useState('');

  const affectedEntities = entities.filter(e => 
    Object.values(e.modules).some(m => m.primaryVendor === vendor.id)
  );
  
  const totalUsers = affectedEntities.reduce((sum, e) => sum + e.activeUsers, 0);

  return (
    <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-[60] p-8">
      <div className="bg-white rounded-lg w-full max-w-2xl">
        <div className="p-6 border-b border-[#E2E8F0]">
          <div className="flex items-center gap-3 mb-2">
            <AlertTriangle className="w-6 h-6 text-[#DC2626]" />
            <h2 className="text-xl font-bold text-[#1E293B]">Disable Vendor: {vendor.name}</h2>
          </div>
          <p className="text-sm text-[#475569]">
            This action will affect active users and requires confirmation
          </p>
        </div>

        <div className="p-6 space-y-4">
          {/* Impact Summary */}
          <div className="bg-[#DC2626]/5 border border-[#DC2626]/20 rounded-lg p-4">
            <h3 className="text-sm font-semibold text-[#1E293B] mb-3">Downstream Impact</h3>
            <div className="space-y-2 text-sm">
              <div className="flex items-center justify-between">
                <span className="text-[#475569]">Entities affected:</span>
                <span className="font-bold text-[#DC2626]">{affectedEntities.length}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-[#475569]">Active users impacted:</span>
                <span className="font-bold text-[#DC2626]">{totalUsers.toLocaleString()}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-[#475569]">Modules affected:</span>
                <span className="font-bold text-[#DC2626]">{vendor.modules.length}</span>
              </div>
            </div>
          </div>

          {/* Affected Entities List */}
          <div>
            <h3 className="text-sm font-semibold text-[#1E293B] mb-2">Affected Entities</h3>
            <div className="space-y-2 max-h-40 overflow-y-auto">
              {affectedEntities.map(entity => (
                <div key={entity.id} className="flex items-center justify-between p-2 bg-[#F8FAFC] rounded text-sm">
                  <span className="text-[#1E293B]">{entity.name}</span>
                  <span className="text-[#475569]">{entity.activeUsers.toLocaleString()} users</span>
                </div>
              ))}
            </div>
          </div>

          {/* Consequences */}
          <div className="bg-[#F8FAFC] rounded-lg p-4">
            <h3 className="text-sm font-semibold text-[#1E293B] mb-2">What happens next:</h3>
            <ul className="space-y-1 text-sm text-[#475569]">
              <li>• All entities will automatically switch to fallback vendors</li>
              <li>• Users may experience brief service interruption during switchover</li>
              <li>• This vendor will be removed from all module configurations</li>
              <li>• Vendor can be reactivated later from the registry</li>
            </ul>
          </div>

          {/* Confirmation Input */}
          <div>
            <label className="text-sm font-medium text-[#1E293B] block mb-2">
              Type <span className="font-mono bg-[#F8FAFC] px-1">CONFIRM</span> to proceed
            </label>
            <input
              type="text"
              value={confirmText}
              onChange={(e) => setConfirmText(e.target.value)}
              placeholder="Type CONFIRM"
              className="w-full px-3 py-2 border border-[#E2E8F0] rounded font-mono"
            />
          </div>
        </div>

        <div className="border-t border-[#E2E8F0] p-6 flex items-center justify-between">
          <button
            onClick={onClose}
            className="px-4 py-2 text-[#475569] hover:text-[#1E293B]"
          >
            Cancel
          </button>
          <button
            onClick={onConfirm}
            disabled={confirmText !== 'CONFIRM'}
            className="px-4 py-2 bg-[#DC2626] text-white rounded hover:bg-[#DC2626]/90 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            Disable Vendor
          </button>
        </div>
      </div>
    </div>
  );
}