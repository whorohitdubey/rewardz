import { useState } from 'react';
import { Search, Filter, Settings, Plus, TrendingUp, Plane, ChevronRight, X, Check, AlertCircle, Building2 } from 'lucide-react';

type FlowType = 'add-vendor' | 'module-settings' | 'entity-config' | null;

export function FlightsModuleDetail() {
  const [activeFlow, setActiveFlow] = useState<FlowType>(null);
  const [flowStep, setFlowStep] = useState(1);

  return (
    <div className="flex-1 overflow-auto">
      {/* Page Header */}
      <div className="bg-white border-b border-[#E2E8F0] px-8 py-6">
        <div className="flex items-center justify-between">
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
            <button 
              onClick={() => setActiveFlow('add-vendor')}
              className="h-[40px] px-4 border border-[#E2E8F0] bg-white text-[#334155] rounded-md hover:bg-[#F8FAFC] transition-colors flex items-center gap-2"
            >
              <Plus className="w-4 h-4" />
              Add Vendor
            </button>
            <button 
              onClick={() => setActiveFlow('module-settings')}
              className="h-[40px] px-4 bg-[#1A56DB] text-white rounded-md hover:bg-[#2563EB] transition-colors flex items-center gap-2"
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
          <div className="bg-white rounded-lg border border-[#E2E8F0] p-6" style={{ boxShadow: '0 1px 3px rgba(0,0,0,0.08)' }}>
            <div className="text-[12px] font-semibold text-[#64748B] uppercase tracking-wide mb-2">Active Entities</div>
            <div className="text-[32px] font-[800] text-[#0F172A] mb-1">12</div>
            <div className="flex items-center gap-1 text-[13px] text-[#059669]">
              <TrendingUp className="w-4 h-4" />
              <span>2 this month</span>
            </div>
          </div>

          <div className="bg-white rounded-lg border border-[#E2E8F0] p-6" style={{ boxShadow: '0 1px 3px rgba(0,0,0,0.08)' }}>
            <div className="text-[12px] font-semibold text-[#64748B] uppercase tracking-wide mb-2">Vendors Online</div>
            <div className="text-[32px] font-[800] text-[#0F172A] mb-1">3 / 3</div>
            <div className="flex items-center gap-1 text-[13px] text-[#059669]">
              <span>All UP</span>
            </div>
          </div>

          <div className="bg-white rounded-lg border border-[#E2E8F0] p-6" style={{ boxShadow: '0 1px 3px rgba(0,0,0,0.08)' }}>
            <div className="text-[12px] font-semibold text-[#64748B] uppercase tracking-wide mb-2">Bookings Today</div>
            <div className="text-[32px] font-[800] text-[#0F172A] mb-1">1,842</div>
            <div className="flex items-center gap-1 text-[13px] text-[#059669]">
              <TrendingUp className="w-4 h-4" />
              <span>↑ 12% vs yesterday</span>
            </div>
          </div>

          <div className="bg-white rounded-lg border border-[#E2E8F0] p-6" style={{ boxShadow: '0 1px 3px rgba(0,0,0,0.08)' }}>
            <div className="text-[12px] font-semibold text-[#64748B] uppercase tracking-wide mb-2">Avg Response</div>
            <div className="text-[32px] font-[800] text-[#0F172A] mb-1">487ms</div>
            <div className="flex items-center gap-1 text-[13px] text-[#059669]">
              <span>Excellent</span>
            </div>
          </div>
        </div>

        {/* Entity Configuration Cards */}
        <div className="mb-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-[18px] font-semibold text-[#334155]">Entity Configurations</h2>
            <button 
              onClick={() => setActiveFlow('entity-config')}
              className="text-[14px] text-[#1A56DB] hover:text-[#2563EB] font-medium flex items-center gap-1"
            >
              Configure Entity
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>

          <div className="grid grid-cols-2 gap-6">
            {[
              { entity: 'SBI Rewardz', code: 'SBI', status: true, primary: 'Amadeus', markup: 3.5, airlines: 'All' },
              { entity: 'HDFC SmartBuy', code: 'HDFC', status: true, primary: 'Amadeus', markup: 4.0, airlines: '3 selected' },
              { entity: 'Axis Rewards', code: 'AXIS', status: true, primary: 'TBO Holidays', markup: 3.2, airlines: 'All' },
              { entity: 'ICICI iMobile', code: 'ICICI', status: false, primary: 'Amadeus', markup: 3.8, airlines: 'All' },
            ].map((row, idx) => (
              <div key={idx} className="bg-white rounded-lg border border-[#E2E8F0] p-6 hover:shadow-md transition-shadow" style={{ boxShadow: '0 1px 3px rgba(0,0,0,0.08)' }}>
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <div className="flex items-center gap-2 mb-1">
                      <div className="font-semibold text-[16px] text-[#334155]">{row.entity}</div>
                      <span className="px-2 py-0.5 bg-[#F1F5F9] text-[#64748B] text-[11px] rounded font-mono">{row.code}</span>
                    </div>
                    {!row.status && <span className="px-2 py-0.5 bg-[#FEE2E2] text-[#DC2626] text-[11px] rounded font-semibold">Disabled</span>}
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
                    <span className="text-[13px] text-[#64748B]">Markup</span>
                    <span className="text-[14px] font-mono text-[#334155]">{row.markup}%</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-[13px] text-[#64748B]">Airlines</span>
                    <span className={`text-[13px] ${row.airlines === 'All' ? 'text-[#64748B]' : 'text-[#1A56DB] font-medium'}`}>{row.airlines}</span>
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

      {/* FLOW MODALS */}
      {activeFlow && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-8" onClick={() => setActiveFlow(null)}>
          <div className="bg-white rounded-lg w-full max-w-4xl max-h-[90vh] overflow-hidden flex flex-col" onClick={(e) => e.stopPropagation()}>
            {/* Add Vendor Flow */}
            {activeFlow === 'add-vendor' && (
              <>
                {/* Header */}
                <div className="border-b border-[#E2E8F0] p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <h2 className="text-[20px] font-bold text-[#0F172A]">Add Vendor to Flights Module</h2>
                      <p className="text-[14px] text-[#64748B] mt-1">Step {flowStep} of 4</p>
                    </div>
                    <button onClick={() => setActiveFlow(null)} className="text-[#64748B] hover:text-[#334155]">
                      <X className="w-5 h-5" />
                    </button>
                  </div>

                  {/* Progress Steps */}
                  <div className="flex items-center gap-2 mt-6">
                    {[
                      { step: 1, label: 'Vendor Details' },
                      { step: 2, label: 'API Config' },
                      { step: 3, label: 'Module Mapping' },
                      { step: 4, label: 'Approval' }
                    ].map((s, idx) => (
                      <div key={s.step} className="flex items-center flex-1">
                        <div className="flex flex-col items-center flex-1">
                          <div className={`
                            w-8 h-8 rounded-full flex items-center justify-center text-[13px] font-semibold
                            ${flowStep > s.step ? 'bg-[#059669] text-white' : flowStep === s.step ? 'bg-[#1A56DB] text-white' : 'bg-[#E2E8F0] text-[#94A3B8]'}
                          `}>
                            {flowStep > s.step ? <Check className="w-4 h-4" /> : s.step}
                          </div>
                          <div className={`text-[11px] mt-1 ${flowStep === s.step ? 'text-[#1A56DB] font-medium' : 'text-[#64748B]'}`}>
                            {s.label}
                          </div>
                        </div>
                        {idx < 3 && (
                          <div className={`h-0.5 flex-1 ${flowStep > s.step ? 'bg-[#059669]' : 'bg-[#E2E8F0]'}`} />
                        )}
                      </div>
                    ))}
                  </div>
                </div>

                {/* Content */}
                <div className="flex-1 overflow-y-auto p-6">
                  {flowStep === 1 && (
                    <div className="space-y-4">
                      <div>
                        <label className="block text-[14px] font-medium text-[#334155] mb-2">Vendor Name *</label>
                        <input
                          type="text"
                          placeholder="e.g., MakeMyTrip Flights API"
                          className="w-full h-[40px] px-4 border border-[#E2E8F0] rounded-md text-[14px]"
                        />
                      </div>
                      <div>
                        <label className="block text-[14px] font-medium text-[#334155] mb-2">Vendor Code *</label>
                        <input
                          type="text"
                          placeholder="e.g., MMT_FLT"
                          className="w-full h-[40px] px-4 border border-[#E2E8F0] rounded-md text-[14px] font-mono"
                        />
                      </div>
                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <label className="block text-[14px] font-medium text-[#334155] mb-2">Support Email</label>
                          <input
                            type="email"
                            placeholder="support@vendor.com"
                            className="w-full h-[40px] px-4 border border-[#E2E8F0] rounded-md text-[14px]"
                          />
                        </div>
                        <div>
                          <label className="block text-[14px] font-medium text-[#334155] mb-2">Contract Expiry</label>
                          <input
                            type="date"
                            className="w-full h-[40px] px-4 border border-[#E2E8F0] rounded-md text-[14px]"
                          />
                        </div>
                      </div>
                    </div>
                  )}

                  {flowStep === 2 && (
                    <div className="space-y-4">
                      <div>
                        <label className="block text-[14px] font-medium text-[#334155] mb-2">API Base URL *</label>
                        <input
                          type="url"
                          placeholder="https://api.vendor.com/flights/v1/"
                          className="w-full h-[40px] px-4 border border-[#E2E8F0] rounded-md text-[14px] font-mono"
                        />
                      </div>
                      <div>
                        <label className="block text-[14px] font-medium text-[#334155] mb-2">Authentication Type *</label>
                        <div className="grid grid-cols-3 gap-3">
                          {['API Key', 'OAuth 2.0', 'Basic Auth'].map((auth) => (
                            <button
                              key={auth}
                              className="h-[40px] border-2 border-[#E2E8F0] rounded-lg hover:border-[#1A56DB]/50 text-[14px]"
                            >
                              {auth}
                            </button>
                          ))}
                        </div>
                      </div>
                      <div className="bg-[#F8FAFC] border border-[#E2E8F0] rounded-lg p-4">
                        <div className="mb-3">
                          <label className="block text-[14px] font-medium text-[#334155] mb-2">API Key</label>
                          <input
                            type="password"
                            placeholder="••••••••••••••••••••"
                            className="w-full h-[40px] px-4 border border-[#E2E8F0] rounded-md text-[14px] font-mono bg-white"
                          />
                        </div>
                        <div className="grid grid-cols-2 gap-3">
                          <div>
                            <label className="block text-[13px] font-medium text-[#334155] mb-2">Timeout (ms)</label>
                            <input
                              type="number"
                              defaultValue={5000}
                              className="w-full h-[36px] px-3 border border-[#E2E8F0] rounded-md text-[13px] font-mono bg-white"
                            />
                          </div>
                          <div>
                            <label className="block text-[13px] font-medium text-[#334155] mb-2">Max Retries</label>
                            <input
                              type="number"
                              defaultValue={3}
                              className="w-full h-[36px] px-3 border border-[#E2E8F0] rounded-md text-[13px] font-mono bg-white"
                            />
                          </div>
                        </div>
                      </div>
                    </div>
                  )}

                  {flowStep === 3 && (
                    <div className="space-y-4">
                      <div className="bg-[#EFF6FF] border border-[#1A56DB]/20 rounded-lg p-4">
                        <div className="text-[14px] font-semibold text-[#334155] mb-2">Flight-Specific Configuration</div>
                        <div className="text-[13px] text-[#64748B]">Configure endpoints and parameters for flight search and booking</div>
                      </div>

                      <div>
                        <label className="block text-[14px] font-medium text-[#334155] mb-2">Search Endpoint</label>
                        <input
                          type="text"
                          placeholder="/search"
                          className="w-full h-[40px] px-4 border border-[#E2E8F0] rounded-md text-[14px] font-mono"
                        />
                      </div>
                      <div>
                        <label className="block text-[14px] font-medium text-[#334155] mb-2">Booking Endpoint</label>
                        <input
                          type="text"
                          placeholder="/book"
                          className="w-full h-[40px] px-4 border border-[#E2E8F0] rounded-md text-[14px] font-mono"
                        />
                      </div>
                      <div>
                        <label className="block text-[14px] font-medium text-[#334155] mb-2">Airline Coverage</label>
                        <div className="flex flex-wrap gap-2">
                          {['IndiGo', 'Air India', 'SpiceJet', 'Vistara', 'All Airlines'].map((airline) => (
                            <button key={airline} className="px-3 py-2 border border-[#E2E8F0] rounded-md text-[13px] hover:border-[#1A56DB]/50">
                              {airline}
                            </button>
                          ))}
                        </div>
                      </div>
                    </div>
                  )}

                  {flowStep === 4 && (
                    <div className="space-y-4">
                      <div className="bg-[#D1FAE5] border border-[#059669]/20 rounded-lg p-4 flex items-start gap-3">
                        <Check className="w-5 h-5 text-[#059669] flex-shrink-0 mt-0.5" />
                        <div>
                          <div className="text-[14px] font-semibold text-[#059669] mb-1">Configuration Complete</div>
                          <div className="text-[13px] text-[#334155]">Ready for approval and activation</div>
                        </div>
                      </div>

                      <div className="bg-[#F8FAFC] border border-[#E2E8F0] rounded-lg p-4">
                        <div className="text-[14px] font-semibold text-[#334155] mb-3">Summary</div>
                        <div className="space-y-2 text-[13px]">
                          <div className="flex justify-between">
                            <span className="text-[#64748B]">Vendor Name:</span>
                            <span className="font-medium text-[#334155]">MakeMyTrip Flights API</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-[#64748B]">Module:</span>
                            <span className="font-medium text-[#334155]">✈️ Flights</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-[#64748B]">API Status:</span>
                            <span className="text-[#059669] font-medium">Connected</span>
                          </div>
                        </div>
                      </div>

                      <div className="bg-[#EFF6FF] border border-[#1A56DB]/20 rounded-lg p-4">
                        <div className="flex items-start gap-2">
                          <input type="checkbox" className="mt-1" />
                          <label className="text-[13px] text-[#334155]">
                            I confirm these credentials are correct and authorized for production use
                          </label>
                        </div>
                      </div>
                    </div>
                  )}
                </div>

                {/* Footer */}
                <div className="border-t border-[#E2E8F0] p-6 flex items-center justify-between">
                  <button
                    onClick={() => setFlowStep(Math.max(1, flowStep - 1))}
                    disabled={flowStep === 1}
                    className="h-[40px] px-6 border border-[#E2E8F0] text-[#334155] rounded-md hover:bg-[#F8FAFC] disabled:opacity-50"
                  >
                    Back
                  </button>
                  <button
                    onClick={() => {
                      if (flowStep < 4) {
                        setFlowStep(flowStep + 1);
                      } else {
                        setActiveFlow(null);
                        setFlowStep(1);
                      }
                    }}
                    className="h-[40px] px-6 bg-[#1A56DB] text-white rounded-md hover:bg-[#2563EB] flex items-center gap-2"
                  >
                    {flowStep === 4 ? 'Activate Vendor' : 'Continue'}
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              </>
            )}

            {/* Module Settings Flow */}
            {activeFlow === 'module-settings' && (
              <>
                <div className="border-b border-[#E2E8F0] p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <h2 className="text-[20px] font-bold text-[#0F172A]">Flights Module Settings</h2>
                      <p className="text-[14px] text-[#64748B] mt-1">Configure operational rules and features</p>
                    </div>
                    <button onClick={() => setActiveFlow(null)} className="text-[#64748B] hover:text-[#334155]">
                      <X className="w-5 h-5" />
                    </button>
                  </div>
                </div>

                <div className="flex-1 overflow-y-auto p-6 space-y-6">
                  {/* Search Settings */}
                  <div className="bg-white border border-[#E2E8F0] rounded-lg p-6">
                    <h3 className="text-[16px] font-semibold text-[#334155] mb-4">Search Settings</h3>
                    <div className="space-y-4">
                      <div className="flex items-center justify-between">
                        <div>
                          <div className="text-[14px] font-medium text-[#334155]">Enable Multi-City Search</div>
                          <div className="text-[13px] text-[#64748B]">Allow users to search for multi-city itineraries</div>
                        </div>
                        <button className="relative w-12 h-6 rounded-full bg-[#059669]">
                          <div className="absolute top-1 w-4 h-4 rounded-full bg-white translate-x-7" />
                        </button>
                      </div>
                      <div className="flex items-center justify-between">
                        <div>
                          <div className="text-[14px] font-medium text-[#334155]">Enable Flexible Dates</div>
                          <div className="text-[13px] text-[#64748B]">Show ±3 days price comparison</div>
                        </div>
                        <button className="relative w-12 h-6 rounded-full bg-[#059669]">
                          <div className="absolute top-1 w-4 h-4 rounded-full bg-white translate-x-7" />
                        </button>
                      </div>
                      <div>
                        <label className="block text-[14px] font-medium text-[#334155] mb-2">Max Search Results</label>
                        <input
                          type="number"
                          defaultValue={50}
                          className="w-full h-[40px] px-4 border border-[#E2E8F0] rounded-md text-[14px] font-mono"
                        />
                      </div>
                    </div>
                  </div>

                  {/* Booking Rules */}
                  <div className="bg-white border border-[#E2E8F0] rounded-lg p-6">
                    <h3 className="text-[16px] font-semibold text-[#334155] mb-4">Booking Rules</h3>
                    <div className="space-y-4">
                      <div>
                        <label className="block text-[14px] font-medium text-[#334155] mb-2">Advance Booking Window (days)</label>
                        <input
                          type="number"
                          defaultValue={90}
                          className="w-full h-[40px] px-4 border border-[#E2E8F0] rounded-md text-[14px] font-mono"
                        />
                      </div>
                      <div>
                        <label className="block text-[14px] font-medium text-[#334155] mb-2">Cancellation Policy</label>
                        <select className="w-full h-[40px] px-4 border border-[#E2E8F0] rounded-md text-[14px]">
                          <option>Airline Policy</option>
                          <option>Custom Platform Policy</option>
                        </select>
                      </div>
                    </div>
                  </div>

                  {/* Markup Configuration */}
                  <div className="bg-white border border-[#E2E8F0] rounded-lg p-6">
                    <h3 className="text-[16px] font-semibold text-[#334155] mb-4">Default Markup</h3>
                    <div className="space-y-4">
                      <div>
                        <label className="block text-[14px] font-medium text-[#334155] mb-2">Domestic Flights (%)</label>
                        <input
                          type="number"
                          step="0.1"
                          defaultValue={3.5}
                          className="w-full h-[40px] px-4 border border-[#E2E8F0] rounded-md text-[14px] font-mono"
                        />
                      </div>
                      <div>
                        <label className="block text-[14px] font-medium text-[#334155] mb-2">International Flights (%)</label>
                        <input
                          type="number"
                          step="0.1"
                          defaultValue={4.0}
                          className="w-full h-[40px] px-4 border border-[#E2E8F0] rounded-md text-[14px] font-mono"
                        />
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
                    className="h-[40px] px-6 bg-[#1A56DB] text-white rounded-md hover:bg-[#2563EB] flex items-center gap-2"
                  >
                    Save & Publish
                    <Check className="w-4 h-4" />
                  </button>
                </div>
              </>
            )}

            {/* Entity Configuration Flow */}
            {activeFlow === 'entity-config' && (
              <>
                <div className="border-b border-[#E2E8F0] p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <h2 className="text-[20px] font-bold text-[#0F172A]">Configure Entity for Flights</h2>
                      <p className="text-[14px] text-[#64748B] mt-1">Step {flowStep} of 3</p>
                    </div>
                    <button onClick={() => setActiveFlow(null)} className="text-[#64748B] hover:text-[#334155]">
                      <X className="w-5 h-5" />
                    </button>
                  </div>
                </div>

                <div className="flex-1 overflow-y-auto p-6">
                  {flowStep === 1 && (
                    <div className="space-y-4">
                      <div>
                        <label className="block text-[14px] font-medium text-[#334155] mb-2">Select Entity *</label>
                        <select className="w-full h-[40px] px-4 border border-[#E2E8F0] rounded-md text-[14px]">
                          <option>SBI Rewardz</option>
                          <option>HDFC SmartBuy</option>
                          <option>Axis Rewards</option>
                          <option>ICICI iMobile</option>
                        </select>
                      </div>
                      <div className="bg-[#F8FAFC] border border-[#E2E8F0] rounded-lg p-4">
                        <div className="text-[13px] text-[#334155]">
                          <div className="font-semibold mb-2">Entity Details:</div>
                          <div className="space-y-1 text-[#64748B]">
                            <div>Type: Bank</div>
                            <div>Code: SBI</div>
                            <div>Status: Active</div>
                          </div>
                        </div>
                      </div>
                    </div>
                  )}

                  {flowStep === 2 && (
                    <div className="space-y-4">
                      <div>
                        <label className="block text-[14px] font-medium text-[#334155] mb-2">Primary Vendor *</label>
                        <select className="w-full h-[40px] px-4 border border-[#E2E8F0] rounded-md text-[14px]">
                          <option>Amadeus</option>
                          <option>TBO Holidays</option>
                          <option>Fareify</option>
                        </select>
                      </div>
                      <div>
                        <label className="block text-[14px] font-medium text-[#334155] mb-2">Fallback Vendor</label>
                        <select className="w-full h-[40px] px-4 border border-[#E2E8F0] rounded-md text-[14px]">
                          <option>None</option>
                          <option>TBO Holidays</option>
                          <option>Fareify</option>
                        </select>
                      </div>
                      <div>
                        <label className="block text-[14px] font-medium text-[#334155] mb-2">Markup (%)</label>
                        <input
                          type="number"
                          step="0.1"
                          defaultValue={3.5}
                          className="w-full h-[40px] px-4 border border-[#E2E8F0] rounded-md text-[14px] font-mono"
                        />
                      </div>
                      <div>
                        <label className="block text-[14px] font-medium text-[#334155] mb-2">Airline Selection</label>
                        <div className="space-y-2">
                          <button className="w-full h-[40px] border-2 border-[#1A56DB] bg-[#EFF6FF] rounded-md text-[14px] font-medium text-[#1A56DB]">
                            All Airlines
                          </button>
                          <button className="w-full h-[40px] border-2 border-[#E2E8F0] rounded-md text-[14px] text-[#334155]">
                            Select Specific Airlines
                          </button>
                        </div>
                      </div>
                    </div>
                  )}

                  {flowStep === 3 && (
                    <div className="space-y-4">
                      <div className="bg-[#D1FAE5] border border-[#059669]/20 rounded-lg p-4">
                        <div className="text-[14px] font-semibold text-[#059669] mb-2">Configuration Summary</div>
                        <div className="space-y-1 text-[13px] text-[#334155]">
                          <div>Entity: SBI Rewardz</div>
                          <div>Primary Vendor: Amadeus</div>
                          <div>Fallback: TBO Holidays</div>
                          <div>Markup: 3.5%</div>
                          <div>Airlines: All</div>
                        </div>
                      </div>
                      <div className="bg-[#FEF3C7] border border-[#D97706]/20 rounded-lg p-4 flex items-start gap-3">
                        <AlertCircle className="w-5 h-5 text-[#D97706] flex-shrink-0 mt-0.5" />
                        <div className="text-[13px] text-[#334155]">
                          Changes will be published immediately after approval. Ensure all configurations are correct.
                        </div>
                      </div>
                    </div>
                  )}
                </div>

                <div className="border-t border-[#E2E8F0] p-6 flex items-center justify-between">
                  <button
                    onClick={() => setFlowStep(Math.max(1, flowStep - 1))}
                    disabled={flowStep === 1}
                    className="h-[40px] px-6 border border-[#E2E8F0] text-[#334155] rounded-md hover:bg-[#F8FAFC] disabled:opacity-50"
                  >
                    Back
                  </button>
                  <button
                    onClick={() => {
                      if (flowStep < 3) {
                        setFlowStep(flowStep + 1);
                      } else {
                        setActiveFlow(null);
                        setFlowStep(1);
                      }
                    }}
                    className="h-[40px] px-6 bg-[#1A56DB] text-white rounded-md hover:bg-[#2563EB] flex items-center gap-2"
                  >
                    {flowStep === 3 ? 'Save Configuration' : 'Continue'}
                    <ChevronRight className="w-4 h-4" />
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
