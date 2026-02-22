import { useState } from 'react';
import { Hotel, Plus, Settings, ChevronRight, X, Check, AlertCircle } from 'lucide-react';

type FlowType = 'add-vendor' | 'module-settings' | 'entity-config' | null;

export function HotelsModuleDetail() {
  const [activeFlow, setActiveFlow] = useState<FlowType>(null);
  const [flowStep, setFlowStep] = useState(1);

  return (
    <div className="flex-1 overflow-auto">
      {/* Page Header */}
      <div className="bg-white border-b border-[#E2E8F0] px-8 py-6">
        <div className="flex items-center justify-between">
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
            <button 
              onClick={() => setActiveFlow('add-vendor')}
              className="h-[40px] px-4 border border-[#E2E8F0] bg-white text-[#334155] rounded-md hover:bg-[#F8FAFC] transition-colors flex items-center gap-2"
            >
              <Plus className="w-4 h-4" />
              Add Vendor
            </button>
            <button 
              onClick={() => setActiveFlow('module-settings')}
              className="h-[40px] px-4 bg-[#0D9488] text-white rounded-md hover:bg-[#0D9488]/90 transition-colors flex items-center gap-2"
            >
              <Settings className="w-4 h-4" />
              Module Settings
            </button>
          </div>
        </div>
      </div>

      <div className="p-8 max-w-[1600px] mx-auto">
        {/* Stats Bar */}
        <div className="grid grid-cols-4 gap-6 mb-8">
          {[
            { label: 'Active Entities', value: '9', trend: '1 this month', up: true },
            { label: 'Vendors Online', value: '3 / 3', trend: 'All UP', up: true },
            { label: 'Bookings Today', value: '642', trend: '↑ 8% vs yesterday', up: true },
            { label: 'Avg Search Time', value: '1.2s', trend: 'Excellent', up: true }
          ].map((stat, idx) => (
            <div key={idx} className="bg-white rounded-lg border border-[#E2E8F0] p-6" style={{ boxShadow: '0 1px 3px rgba(0,0,0,0.08)' }}>
              <div className="text-[12px] font-semibold text-[#64748B] uppercase tracking-wide mb-2">{stat.label}</div>
              <div className="text-[32px] font-[800] text-[#0F172A] mb-1">{stat.value}</div>
              <div className="text-[13px] text-[#059669]">{stat.trend}</div>
            </div>
          ))}
        </div>

        {/* Entity Configuration Cards */}
        <div className="mb-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-[18px] font-semibold text-[#334155]">Entity Configurations</h2>
            <button 
              onClick={() => setActiveFlow('entity-config')}
              className="text-[14px] text-[#0D9488] hover:text-[#0D9488]/80 font-medium flex items-center gap-1"
            >
              Configure Entity
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>

          <div className="grid grid-cols-2 gap-6">
            {[
              { entity: 'SBI Rewardz', code: 'SBI', status: true, primary: 'Hotelbeds', stars: 3, types: ['Hotel', 'Resort'] },
              { entity: 'HDFC SmartBuy', code: 'HDFC', status: true, primary: 'Expedia', stars: 4, types: ['Hotel'] },
              { entity: 'Axis Rewards', code: 'AXIS', status: true, primary: 'Hotelbeds', stars: 3, types: ['Hotel', 'Villa'] },
              { entity: 'ICICI iMobile', code: 'ICICI', status: true, primary: 'Expedia', stars: 0, types: ['All'] }
            ].map((row, idx) => (
              <div key={idx} className="bg-white rounded-lg border border-[#E2E8F0] p-6 hover:shadow-md transition-shadow" style={{ boxShadow: '0 1px 3px rgba(0,0,0,0.08)' }}>
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <div className="flex items-center gap-2 mb-1">
                      <div className="font-semibold text-[16px] text-[#334155]">{row.entity}</div>
                      <span className="px-2 py-0.5 bg-[#F1F5F9] text-[#64748B] text-[11px] rounded font-mono">{row.code}</span>
                    </div>
                  </div>
                  <button className={`
                    relative w-12 h-6 rounded-full transition-colors
                    ${row.status ? 'bg-[#059669]' : 'bg-[#E2E8F0]'}
                  `}>
                    <div className={`
                      absolute top-1 w-4 h-4 rounded-full bg-white transition-transform
                      ${row.status ? 'translate-x-7' : 'translate-x-1'}
                    `} />
                  </button>
                </div>

                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-[13px] text-[#64748B]">Primary Vendor</span>
                    <span className="text-[14px] font-medium text-[#334155]">{row.primary}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-[13px] text-[#64748B]">Min Star Rating</span>
                    {row.stars === 0 ? (
                      <span className="text-[14px] text-[#64748B]">All</span>
                    ) : (
                      <div className="flex items-center gap-0.5">
                        {Array.from({ length: row.stars }).map((_, i) => (
                          <span key={i} className="text-[#D97706]">★</span>
                        ))}
                      </div>
                    )}
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-[13px] text-[#64748B]">Property Types</span>
                    <div className="flex items-center gap-1">
                      {row.types.slice(0, 2).map((type, i) => (
                        <span key={i} className="px-2 py-0.5 bg-[#CCFBF1] text-[#0D9488] text-[11px] rounded">{type}</span>
                      ))}
                    </div>
                  </div>
                </div>

                <button 
                  onClick={() => setActiveFlow('entity-config')}
                  className="w-full mt-4 h-[36px] border border-[#E2E8F0] rounded-md text-[14px] text-[#334155] hover:bg-[#F8FAFC] font-medium"
                >
                  Configure
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* FLOW MODALS - Similar structure to Flights */}
      {activeFlow && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-8" onClick={() => setActiveFlow(null)}>
          <div className="bg-white rounded-lg w-full max-w-4xl max-h-[90vh] overflow-hidden flex flex-col" onClick={(e) => e.stopPropagation()}>
            
            {activeFlow === 'module-settings' && (
              <>
                <div className="border-b border-[#E2E8F0] p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <h2 className="text-[20px] font-bold text-[#0F172A]">Hotels Module Settings</h2>
                      <p className="text-[14px] text-[#64748B] mt-1">Configure hotel-specific operational rules</p>
                    </div>
                    <button onClick={() => setActiveFlow(null)} className="text-[#64748B] hover:text-[#334155]">
                      <X className="w-5 h-5" />
                    </button>
                  </div>
                </div>

                <div className="flex-1 overflow-y-auto p-6 space-y-6">
                  <div className="bg-white border border-[#E2E8F0] rounded-lg p-6">
                    <h3 className="text-[16px] font-semibold text-[#334155] mb-4">Search Settings</h3>
                    <div className="space-y-4">
                      <div>
                        <label className="block text-[14px] font-medium text-[#334155] mb-2">Max Search Results</label>
                        <input
                          type="number"
                          defaultValue={100}
                          className="w-full h-[40px] px-4 border border-[#E2E8F0] rounded-md text-[14px] font-mono"
                        />
                      </div>
                      <div>
                        <label className="block text-[14px] font-medium text-[#334155] mb-2">Rate Cache TTL (seconds)</label>
                        <input
                          type="number"
                          defaultValue={600}
                          className="w-full h-[40px] px-4 border border-[#E2E8F0] rounded-md text-[14px] font-mono"
                        />
                      </div>
                      <div className="flex items-center justify-between">
                        <div>
                          <div className="text-[14px] font-medium text-[#334155]">Enable Guest Reviews</div>
                          <div className="text-[13px] text-[#64748B]">Show ratings and reviews from vendors</div>
                        </div>
                        <button className="relative w-12 h-6 rounded-full bg-[#059669]">
                          <div className="absolute top-1 w-4 h-4 rounded-full bg-white translate-x-7" />
                        </button>
                      </div>
                    </div>
                  </div>

                  <div className="bg-white border border-[#E2E8F0] rounded-lg p-6">
                    <h3 className="text-[16px] font-semibold text-[#334155] mb-4">Property Filters</h3>
                    <div className="space-y-4">
                      <div>
                        <label className="block text-[14px] font-medium text-[#334155] mb-2">Default Min Star Rating</label>
                        <select className="w-full h-[40px] px-4 border border-[#E2E8F0] rounded-md text-[14px]">
                          <option>No minimum</option>
                          <option>3 stars and above</option>
                          <option>4 stars and above</option>
                          <option>5 stars only</option>
                        </select>
                      </div>
                      <div>
                        <label className="block text-[14px] font-medium text-[#334155] mb-2">Allowed Property Types</label>
                        <div className="grid grid-cols-3 gap-2">
                          {['Hotel', 'Resort', 'Villa', 'Apartment', 'Guest House', 'Hostel'].map((type) => (
                            <button key={type} className="h-[36px] border-2 border-[#E2E8F0] rounded-md text-[13px] hover:border-[#0D9488]/50">
                              {type}
                            </button>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="bg-white border border-[#E2E8F0] rounded-lg p-6">
                    <h3 className="text-[16px] font-semibold text-[#334155] mb-4">Booking Rules</h3>
                    <div className="space-y-4">
                      <div>
                        <label className="block text-[14px] font-medium text-[#334155] mb-2">Advance Booking Window (days)</label>
                        <input
                          type="number"
                          defaultValue={180}
                          className="w-full h-[40px] px-4 border border-[#E2E8F0] rounded-md text-[14px] font-mono"
                        />
                      </div>
                      <div>
                        <label className="block text-[14px] font-medium text-[#334155] mb-2">Cancellation Policy</label>
                        <select className="w-full h-[40px] px-4 border border-[#E2E8F0] rounded-md text-[14px]">
                          <option>Vendor Policy</option>
                          <option>Platform Policy</option>
                          <option>Flexible (Free cancellation up to 48h)</option>
                        </select>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="border-t border-[#E2E8F0] p-6 flex items-center justify-end gap-3">
                  <button
                    onClick={() => setActiveFlow(null)}
                    className="h-[40px] px-6 border border-[#E2E8F0] text-[#334155] rounded-md hover:bg-[#F8FAFC]"
                  >
                    Cancel
                  </button>
                  <button
                    onClick={() => setActiveFlow(null)}
                    className="h-[40px] px-6 bg-[#0D9488] text-white rounded-md hover:bg-[#0D9488]/90 flex items-center gap-2"
                  >
                    Save & Publish
                    <Check className="w-4 h-4" />
                  </button>
                </div>
              </>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
