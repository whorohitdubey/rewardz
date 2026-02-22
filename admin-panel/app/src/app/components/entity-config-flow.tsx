import { useState } from 'react';
import { Check, ChevronRight, X, AlertCircle, Save, Send, Eye, FileText, Building2 } from 'lucide-react';

type ConfigState = 'draft' | 'pending-approval' | 'published';

interface EntityConfigFlowProps {
  entityName: string;
  moduleName: string;
  moduleColor: string;
  onClose: () => void;
}

export function EntityConfigFlow({ entityName, moduleName, moduleColor, onClose }: EntityConfigFlowProps) {
  const [step, setStep] = useState(1);
  const [configState, setConfigState] = useState<ConfigState>('draft');
  const [formData, setFormData] = useState({
    entity: entityName || '',
    primaryVendor: '',
    fallbackVendor: 'None',
    markup: 3.5,
    airlineSelection: 'all'
  });

  const handleSaveDraft = () => {
    setConfigState('draft');
    alert('Configuration saved as draft');
  };

  const handleSubmitApproval = () => {
    setConfigState('pending-approval');
    alert('Submitted for Platform Admin approval');
  };

  const steps = [
    { id: 1, name: 'Select Entity', icon: Building2 },
    { id: 2, name: 'Configure Parameters', icon: FileText },
    { id: 3, name: 'Map Vendor / Category', icon: FileText },
    { id: 4, name: 'Review & Submit', icon: Eye }
  ];

  return (
    <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-8" onClick={onClose}>
      <div className="bg-white rounded-lg w-full max-w-5xl max-h-[90vh] overflow-hidden flex flex-col" onClick={(e) => e.stopPropagation()}>
        {/* Header */}
        <div className="border-b border-[#E2E8F0] p-6">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h2 className="text-[20px] font-bold text-[#0F172A]">Entity Configuration: {moduleName}</h2>
              <p className="text-[14px] text-[#64748B] mt-1">Step {step} of 4</p>
            </div>
            <div className="flex items-center gap-3">
              {/* Config State Badge */}
              <div className={`px-3 py-1.5 rounded-full text-[12px] font-semibold ${
                configState === 'draft' ? 'bg-[#F1F5F9] text-[#64748B]' :
                configState === 'pending-approval' ? 'bg-[#FEF3C7] text-[#D97706]' :
                'bg-[#D1FAE5] text-[#059669]'
              }`}>
                {configState === 'draft' && '📝 DRAFT'}
                {configState === 'pending-approval' && '⏳ PENDING APPROVAL'}
                {configState === 'published' && '✓ PUBLISHED'}
              </div>
              <button onClick={onClose} className="text-[#64748B] hover:text-[#334155]">
                <X className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* Progress Steps */}
          <div className="flex items-center gap-2">
            {steps.map((s, idx) => (
              <div key={s.id} className="flex items-center flex-1">
                <div className="flex flex-col items-center flex-1">
                  <div className={`
                    w-10 h-10 rounded-full flex items-center justify-center text-[13px] font-semibold transition-all
                    ${step > s.id ? 'bg-[#059669] text-white' : step === s.id ? `bg-[${moduleColor}] text-white ring-4 ring-[${moduleColor}]/20` : 'bg-[#E2E8F0] text-[#94A3B8]'}
                  `}>
                    {step > s.id ? <Check className="w-5 h-5" /> : <s.icon className="w-5 h-5" />}
                  </div>
                  <div className={`text-[11px] mt-2 text-center ${step === s.id ? `text-[${moduleColor}] font-medium` : 'text-[#64748B]'}`}>
                    {s.name}
                  </div>
                </div>
                {idx < steps.length - 1 && (
                  <div className={`h-1 flex-1 mx-2 ${step > s.id ? 'bg-[#059669]' : 'bg-[#E2E8F0]'}`} />
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto p-6">
          {step === 1 && (
            <div className="space-y-4">
              <div className="bg-[#EFF6FF] border border-[#1A56DB]/20 rounded-lg p-4">
                <div className="text-[14px] font-semibold text-[#334155] mb-2">Entity Configuration Flow</div>
                <div className="text-[13px] text-[#64748B]">Configure how this entity will use the {moduleName} module. You can save as draft and continue later.</div>
              </div>

              <div>
                <label className="block text-[14px] font-medium text-[#334155] mb-2">Select Entity *</label>
                <select 
                  value={formData.entity}
                  onChange={(e) => setFormData({ ...formData, entity: e.target.value })}
                  className="w-full h-[40px] px-4 border border-[#E2E8F0] rounded-md text-[14px]"
                >
                  <option value="">Choose an entity...</option>
                  <option value="SBI Rewardz">SBI Rewardz</option>
                  <option value="HDFC SmartBuy">HDFC SmartBuy</option>
                  <option value="Axis Rewards">Axis Rewards</option>
                  <option value="ICICI iMobile">ICICI iMobile</option>
                </select>
              </div>

              {formData.entity && (
                <div className="bg-[#F8FAFC] border border-[#E2E8F0] rounded-lg p-4">
                  <div className="text-[13px] font-semibold text-[#334155] mb-3">Entity Details</div>
                  <div className="grid grid-cols-2 gap-4 text-[13px]">
                    <div>
                      <span className="text-[#64748B]">Type:</span>
                      <span className="ml-2 text-[#334155] font-medium">Bank</span>
                    </div>
                    <div>
                      <span className="text-[#64748B]">Code:</span>
                      <span className="ml-2 text-[#334155] font-mono">SBI</span>
                    </div>
                    <div>
                      <span className="text-[#64748B]">Status:</span>
                      <span className="ml-2 text-[#059669] font-semibold">Active</span>
                    </div>
                    <div>
                      <span className="text-[#64748B]">Active Users:</span>
                      <span className="ml-2 text-[#334155] font-medium">3,482</span>
                    </div>
                  </div>
                </div>
              )}
            </div>
          )}

          {step === 2 && (
            <div className="space-y-4">
              <div className="bg-[#F8FAFC] border border-[#E2E8F0] rounded-lg p-4">
                <div className="text-[14px] font-semibold text-[#334155] mb-2">Configure Operational Rules</div>
                <div className="text-[13px] text-[#64748B]">Set entity-specific parameters for {moduleName}</div>
              </div>

              <div>
                <label className="block text-[14px] font-medium text-[#334155] mb-2">Primary Vendor *</label>
                <select 
                  value={formData.primaryVendor}
                  onChange={(e) => setFormData({ ...formData, primaryVendor: e.target.value })}
                  className="w-full h-[40px] px-4 border border-[#E2E8F0] rounded-md text-[14px]"
                >
                  <option value="">Choose primary vendor...</option>
                  <option value="Amadeus">Amadeus</option>
                  <option value="TBO Holidays">TBO Holidays</option>
                  <option value="Fareify">Fareify</option>
                </select>
              </div>

              <div>
                <label className="block text-[14px] font-medium text-[#334155] mb-2">Fallback Vendor</label>
                <select 
                  value={formData.fallbackVendor}
                  onChange={(e) => setFormData({ ...formData, fallbackVendor: e.target.value })}
                  className="w-full h-[40px] px-4 border border-[#E2E8F0] rounded-md text-[14px]"
                >
                  <option value="None">None</option>
                  <option value="TBO Holidays">TBO Holidays</option>
                  <option value="Fareify">Fareify</option>
                </select>
              </div>

              <div>
                <label className="block text-[14px] font-medium text-[#334155] mb-2">Markup (%)</label>
                <input
                  type="number"
                  step="0.1"
                  value={formData.markup}
                  onChange={(e) => setFormData({ ...formData, markup: parseFloat(e.target.value) })}
                  className="w-full h-[40px] px-4 border border-[#E2E8F0] rounded-md text-[14px] font-mono"
                />
              </div>

              <div>
                <label className="block text-[14px] font-medium text-[#334155] mb-2">Advanced Settings</label>
                <div className="space-y-3 bg-[#F8FAFC] border border-[#E2E8F0] rounded-lg p-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <div className="text-[13px] font-medium text-[#334155]">Enable Flexible Dates</div>
                      <div className="text-[12px] text-[#64748B]">Show ±3 days price comparison</div>
                    </div>
                    <button className="relative w-12 h-6 rounded-full bg-[#059669]">
                      <div className="absolute top-1 w-4 h-4 rounded-full bg-white translate-x-7" />
                    </button>
                  </div>
                  <div className="flex items-center justify-between">
                    <div>
                      <div className="text-[13px] font-medium text-[#334155]">Multi-City Search</div>
                      <div className="text-[12px] text-[#64748B]">Allow complex itineraries</div>
                    </div>
                    <button className="relative w-12 h-6 rounded-full bg-[#E2E8F0]">
                      <div className="absolute top-1 w-4 h-4 rounded-full bg-white translate-x-1" />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          )}

          {step === 3 && (
            <div className="space-y-4">
              <div className="bg-[#F8FAFC] border border-[#E2E8F0] rounded-lg p-4">
                <div className="text-[14px] font-semibold text-[#334155] mb-2">Map to Vendor / Category</div>
                <div className="text-[13px] text-[#64748B]">Configure vendor and category assignments</div>
              </div>

              <div>
                <label className="block text-[14px] font-medium text-[#334155] mb-3">Airline Selection</label>
                <div className="space-y-2">
                  <button
                    onClick={() => setFormData({ ...formData, airlineSelection: 'all' })}
                    className={`w-full h-[48px] border-2 rounded-lg text-[14px] font-medium transition-all ${
                      formData.airlineSelection === 'all' ? 'border-[#1A56DB] bg-[#EFF6FF] text-[#1A56DB]' : 'border-[#E2E8F0] text-[#334155]'
                    }`}
                  >
                    All Airlines
                  </button>
                  <button
                    onClick={() => setFormData({ ...formData, airlineSelection: 'specific' })}
                    className={`w-full h-[48px] border-2 rounded-lg text-[14px] font-medium transition-all ${
                      formData.airlineSelection === 'specific' ? 'border-[#1A56DB] bg-[#EFF6FF] text-[#1A56DB]' : 'border-[#E2E8F0] text-[#334155]'
                    }`}
                  >
                    Select Specific Airlines
                  </button>
                </div>
              </div>

              {formData.airlineSelection === 'specific' && (
                <div className="bg-[#F8FAFC] border border-[#E2E8F0] rounded-lg p-4">
                  <div className="text-[13px] font-medium text-[#334155] mb-3">Available Airlines</div>
                  <div className="grid grid-cols-2 gap-2">
                    {['IndiGo', 'Air India', 'SpiceJet', 'Vistara', 'Go First', 'AirAsia India'].map((airline) => (
                      <label key={airline} className="flex items-center gap-2 p-2 hover:bg-white rounded cursor-pointer">
                        <input type="checkbox" defaultChecked />
                        <span className="text-[13px] text-[#334155]">{airline}</span>
                      </label>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}

          {step === 4 && (
            <div className="space-y-4">
              <div className="bg-[#EFF6FF] border border-[#1A56DB]/20 rounded-lg p-4">
                <div className="text-[14px] font-semibold text-[#334155] mb-2">Review Configuration</div>
                <div className="text-[13px] text-[#64748B]">Verify all settings before submitting for approval</div>
              </div>

              <div className="bg-[#F8FAFC] border border-[#E2E8F0] rounded-lg p-5">
                <div className="text-[15px] font-semibold text-[#334155] mb-4">Configuration Summary</div>
                <div className="space-y-3 text-[13px]">
                  <div className="flex justify-between">
                    <span className="text-[#64748B]">Entity:</span>
                    <span className="font-semibold text-[#334155]">{formData.entity}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-[#64748B]">Module:</span>
                    <span className="font-semibold text-[#334155]">{moduleName}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-[#64748B]">Primary Vendor:</span>
                    <span className="font-semibold text-[#334155]">{formData.primaryVendor}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-[#64748B]">Fallback Vendor:</span>
                    <span className="font-semibold text-[#334155]">{formData.fallbackVendor}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-[#64748B]">Markup:</span>
                    <span className="font-semibold text-[#334155] font-mono">{formData.markup}%</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-[#64748B]">Airlines:</span>
                    <span className="font-semibold text-[#334155]">
                      {formData.airlineSelection === 'all' ? 'All Airlines' : '6 Selected'}
                    </span>
                  </div>
                </div>
              </div>

              <div className="bg-[#FEF3C7] border border-[#D97706]/20 rounded-lg p-4 flex items-start gap-3">
                <AlertCircle className="w-5 h-5 text-[#D97706] flex-shrink-0 mt-0.5" />
                <div className="text-[13px] text-[#334155]">
                  <div className="font-semibold mb-1">Approval Required</div>
                  After submission, this configuration will be sent to Platform Admin (T1) for approval. Once approved, changes will be published immediately.
                </div>
              </div>

              {/* Draft vs Published State Indicator */}
              <div className="border-t border-[#E2E8F0] pt-4 mt-4">
                <div className="text-[13px] font-semibold text-[#334155] mb-3">State Transition</div>
                <div className="flex items-center justify-center gap-4">
                  <div className="flex flex-col items-center">
                    <div className="w-20 h-20 rounded-lg border-2 border-dashed border-[#64748B] flex items-center justify-center mb-2">
                      <span className="text-[#64748B] text-[14px] font-bold">DRAFT</span>
                    </div>
                    <span className="text-[11px] text-[#64748B]">Current</span>
                  </div>

                  <div className="flex items-center gap-2">
                    <div className="h-1 w-12 bg-[#E2E8F0]" />
                    <div className="px-2 py-1 bg-[#FEF3C7] text-[#D97706] rounded text-[10px] font-bold">APPROVAL</div>
                    <div className="h-1 w-12 bg-[#E2E8F0]" />
                  </div>

                  <div className="flex flex-col items-center">
                    <div className="w-20 h-20 rounded-lg bg-[#059669] flex items-center justify-center mb-2">
                      <span className="text-white text-[14px] font-bold">LIVE</span>
                    </div>
                    <span className="text-[11px] text-[#64748B]">After Approval</span>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="border-t border-[#E2E8F0] p-6">
          <div className="flex items-center justify-between">
            <button
              onClick={() => setStep(Math.max(1, step - 1))}
              disabled={step === 1}
              className="h-[40px] px-6 border border-[#E2E8F0] text-[#334155] rounded-md hover:bg-[#F8FAFC] disabled:opacity-50 disabled:cursor-not-allowed font-medium"
            >
              Back
            </button>

            <div className="flex items-center gap-3">
              {step < 4 && (
                <button
                  onClick={handleSaveDraft}
                  className="h-[40px] px-6 border-2 border-[#E2E8F0] text-[#334155] rounded-md hover:bg-[#F8FAFC] font-medium flex items-center gap-2"
                >
                  <Save className="w-4 h-4" />
                  Save as Draft
                </button>
              )}

              {step < 4 ? (
                <button
                  onClick={() => setStep(step + 1)}
                  className="h-[40px] px-6 bg-[#1A56DB] text-white rounded-md hover:bg-[#2563EB] font-medium flex items-center gap-2"
                >
                  Continue
                  <ChevronRight className="w-4 h-4" />
                </button>
              ) : (
                <button
                  onClick={handleSubmitApproval}
                  className="h-[40px] px-6 bg-[#059669] text-white rounded-md hover:bg-[#059669]/90 font-medium flex items-center gap-2"
                >
                  <Send className="w-4 h-4" />
                  Submit for Approval
                </button>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
