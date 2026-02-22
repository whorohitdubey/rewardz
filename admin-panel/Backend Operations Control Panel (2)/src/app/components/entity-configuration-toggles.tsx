import { useState } from 'react';
import { EntityToggleCard } from './entity-toggle-card';
import { HotelsHierarchicalToggle } from './hotels-hierarchical-toggle';
import { Plane, Hotel, Gift, Package } from 'lucide-react';

export function EntityConfigurationToggles() {
  const [entities, setEntities] = useState([
    {
      id: 'sbi-flights',
      entityName: 'SBI Rewardz',
      moduleName: 'Flights',
      moduleIcon: '✈️',
      state: 'active' as const,
      vendorMapped: true,
      configComplete: true,
      liveBookings: 23
    },
    {
      id: 'hdfc-flights',
      entityName: 'HDFC SmartBuy',
      moduleName: 'Flights',
      moduleIcon: '✈️',
      state: 'pending-approval' as const,
      vendorMapped: true,
      configComplete: true,
      liveBookings: 0
    },
    {
      id: 'axis-flights',
      entityName: 'Axis Rewards',
      moduleName: 'Flights',
      moduleIcon: '✈️',
      state: 'inactive' as const,
      vendorMapped: false,
      configComplete: false,
      liveBookings: 0
    },
    {
      id: 'icici-flights',
      entityName: 'ICICI iMobile',
      moduleName: 'Flights',
      moduleIcon: '✈️',
      state: 'disabled-restricted' as const,
      vendorMapped: true,
      configComplete: true,
      liveBookings: 0
    }
  ]);

  const [userRole] = useState<'super-admin' | 'admin' | 'ops'>('admin');

  return (
    <div className="flex-1 overflow-auto bg-[#F8FAFC]">
      {/* Page Header */}
      <div className="bg-white border-b border-[#E2E8F0] px-8 py-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-[24px] font-bold text-[#0F172A]">Entity Configuration Toggles</h1>
            <p className="text-[14px] text-[#64748B] mt-1">Manage module activation states with validation & approval flows</p>
          </div>
          <div className="flex items-center gap-2">
            <div className="px-3 py-1.5 bg-[#EDE9FE] text-[#7C3AED] rounded-full text-[12px] font-bold uppercase">
              Role: {userRole.replace('-', ' ')}
            </div>
          </div>
        </div>
      </div>

      <div className="p-8 max-w-[1600px] mx-auto space-y-8">
        {/* Toggle States Legend */}
        <div className="bg-white rounded-lg border border-[#E2E8F0] p-6" style={{ boxShadow: '0 1px 3px rgba(0,0,0,0.08)' }}>
          <h2 className="text-[16px] font-semibold text-[#334155] mb-4">Toggle States</h2>
          <div className="grid grid-cols-4 gap-4">
            {[
              { state: 'Active', color: 'bg-[#D1FAE5]', textColor: 'text-[#059669]', desc: 'Module is live and accepting requests' },
              { state: 'Inactive', color: 'bg-[#F1F5F9]', textColor: 'text-[#64748B]', desc: 'Module is disabled, no requests accepted' },
              { state: 'Pending Approval', color: 'bg-[#FEF3C7]', textColor: 'text-[#D97706]', desc: 'Toggle change awaiting admin approval' },
              { state: 'System Restricted', color: 'bg-[#FEE2E2]', textColor: 'text-[#DC2626]', desc: 'Toggle locked by system (cannot change)' }
            ].map((item) => (
              <div key={item.state} className="border border-[#E2E8F0] rounded-lg p-4">
                <div className={`${item.color} ${item.textColor} px-3 py-1.5 rounded-full text-[11px] font-bold uppercase text-center mb-2`}>
                  {item.state}
                </div>
                <p className="text-[12px] text-[#64748B] text-center">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Interaction Flow Diagram */}
        <div className="bg-white rounded-lg border border-[#E2E8F0] p-6" style={{ boxShadow: '0 1px 3px rgba(0,0,0,0.08)' }}>
          <h2 className="text-[16px] font-semibold text-[#334155] mb-4">Toggle Interaction Flow</h2>
          <div className="flex items-center gap-2 overflow-x-auto pb-2">
            {[
              { step: 1, label: 'User Clicks Toggle', color: 'bg-[#1A56DB]' },
              { step: 2, label: 'System Validation', color: 'bg-[#7C3AED]' },
              { step: 3, label: 'Confirmation Modal', color: 'bg-[#D97706]' },
              { step: 4, label: 'Approval Check', color: 'bg-[#059669]' },
              { step: 5, label: 'Status Update & Log', color: 'bg-[#334155]' }
            ].map((item, idx) => (
              <div key={item.step} className="flex items-center flex-shrink-0">
                <div className="flex flex-col items-center">
                  <div className={`${item.color} text-white w-12 h-12 rounded-full flex items-center justify-center font-bold text-[16px] mb-2`}>
                    {item.step}
                  </div>
                  <div className="text-[11px] text-[#64748B] text-center max-w-[120px]">{item.label}</div>
                </div>
                {idx < 4 && (
                  <div className="w-12 h-1 bg-[#E2E8F0] mx-2 flex-shrink-0" />
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Flights Module Toggles */}
        <div>
          <div className="flex items-center gap-2 mb-4">
            <Plane className="w-5 h-5 text-[#1A56DB]" />
            <h2 className="text-[18px] font-semibold text-[#334155]">Flights Module</h2>
          </div>
          <div className="grid grid-cols-1 gap-4">
            {entities.map((entity) => (
              <EntityToggleCard
                key={entity.id}
                entityName={entity.entityName}
                moduleName={entity.moduleName}
                moduleIcon={entity.moduleIcon}
                state={entity.state}
                role={userRole}
                vendorMapped={entity.vendorMapped}
                configComplete={entity.configComplete}
                liveBookings={entity.liveBookings}
                onToggle={() => {
                  // Handle toggle - in real app would make API call
                  setEntities(entities.map(e => 
                    e.id === entity.id 
                      ? { ...e, state: userRole === 'super-admin' 
                          ? (e.state === 'active' ? 'inactive' : 'active') as const
                          : 'pending-approval' as const 
                        }
                      : e
                  ));
                }}
              />
            ))}
          </div>
        </div>

        {/* Hotels Hierarchical Toggle */}
        <div>
          <div className="flex items-center gap-2 mb-4">
            <Hotel className="w-5 h-5 text-[#7C3AED]" />
            <h2 className="text-[18px] font-semibold text-[#334155]">Hotels Module – Hierarchical Control</h2>
          </div>
          <HotelsHierarchicalToggle />
        </div>

        {/* Special Conditions Info */}
        <div className="bg-[#EFF6FF] border border-[#1A56DB]/20 rounded-lg p-6">
          <h3 className="text-[15px] font-semibold text-[#334155] mb-3">Special Conditions</h3>
          <div className="space-y-3 text-[13px] text-[#334155]">
            <div className="flex items-start gap-2">
              <span className="text-[#1A56DB] font-bold">•</span>
              <div>
                <span className="font-semibold">Super Admin:</span> Can toggle immediately without approval. Changes take effect instantly.
              </div>
            </div>
            <div className="flex items-start gap-2">
              <span className="text-[#1A56DB] font-bold">•</span>
              <div>
                <span className="font-semibold">Admin/Ops:</span> Toggle requests go to approval queue. Requires Platform Admin or Super Admin approval.
              </div>
            </div>
            <div className="flex items-start gap-2">
              <span className="text-[#1A56DB] font-bold">•</span>
              <div>
                <span className="font-semibold">Validation:</span> System checks vendor mapping and configuration completion before allowing toggle.
              </div>
            </div>
            <div className="flex items-start gap-2">
              <span className="text-[#1A56DB] font-bold">•</span>
              <div>
                <span className="font-semibold">Hotels Hierarchy:</span> Global OFF → All vendors disabled. Vendor OFF → Only that vendor's properties disabled.
              </div>
            </div>
            <div className="flex items-start gap-2">
              <span className="text-[#1A56DB] font-bold">•</span>
              <div>
                <span className="font-semibold">Audit Trail:</span> Every toggle action is logged with user, timestamp, comment, and IP address.
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
