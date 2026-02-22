import { useState } from 'react';
import { Check, ChevronRight, Building, Settings, Link, Tags, FileCheck, Zap, AlertCircle, ArrowLeft } from 'lucide-react';

export function VendorOnboardingFlow() {
  const [currentStep, setCurrentStep] = useState(1);
  const [formData, setFormData] = useState({
    vendorName: '',
    module: '',
    apiUrl: '',
    authType: 'api-key',
    testPassed: false,
    categoriesMapped: false,
    approvalStatus: 'pending'
  });

  const steps = [
    { id: 1, name: 'Vendor Details', icon: Building, status: currentStep > 1 ? 'complete' : currentStep === 1 ? 'current' : 'upcoming' },
    { id: 2, name: 'API Configuration', icon: Settings, status: currentStep > 2 ? 'complete' : currentStep === 2 ? 'current' : 'upcoming' },
    { id: 3, name: 'Connection Test', icon: Link, status: currentStep > 3 ? 'complete' : currentStep === 3 ? 'current' : 'upcoming' },
    { id: 4, name: 'Module Mapping', icon: Tags, status: currentStep > 4 ? 'complete' : currentStep === 4 ? 'current' : 'upcoming' },
    { id: 5, name: 'Category Mapping', icon: FileCheck, status: currentStep > 5 ? 'complete' : currentStep === 5 ? 'current' : 'upcoming' },
    { id: 6, name: 'Approval', icon: Check, status: currentStep > 6 ? 'complete' : currentStep === 6 ? 'current' : 'upcoming' },
    { id: 7, name: 'Activation', icon: Zap, status: currentStep === 7 ? 'current' : 'upcoming' },
  ];

  return (
    <div className="flex-1 overflow-auto bg-[#F8FAFC]">
      {/* Page Header */}
      <div className="bg-white border-b border-[#E2E8F0] px-8 py-6">
        <div className="flex items-center gap-4">
          <button className="text-[#64748B] hover:text-[#334155]">
            <ArrowLeft className="w-5 h-5" />
          </button>
          <div>
            <h1 className="text-[24px] font-bold text-[#0F172A]">Add New Vendor</h1>
            <p className="text-[14px] text-[#64748B] mt-1">Complete vendor onboarding workflow</p>
          </div>
        </div>
      </div>

      <div className="p-8 max-w-5xl mx-auto">
        {/* Progress Stepper */}
        <div className="bg-white rounded-lg border border-[#E2E8F0] p-8 mb-6" style={{ boxShadow: '0 1px 3px rgba(0,0,0,0.08)' }}>
          <div className="flex items-center justify-between">
            {steps.map((step, idx) => (
              <div key={step.id} className="flex items-center flex-1">
                <div className="flex flex-col items-center flex-shrink-0">
                  <div className={`
                    w-12 h-12 rounded-full flex items-center justify-center transition-all
                    ${step.status === 'complete' ? 'bg-[#059669] text-white' : ''}
                    ${step.status === 'current' ? 'bg-[#1A56DB] text-white ring-4 ring-[#1A56DB]/20' : ''}
                    ${step.status === 'upcoming' ? 'bg-[#E2E8F0] text-[#94A3B8]' : ''}
                  `}>
                    {step.status === 'complete' ? (
                      <Check className="w-6 h-6" />
                    ) : (
                      <step.icon className="w-6 h-6" />
                    )}
                  </div>
                  <div className={`
                    mt-2 text-[13px] font-medium text-center whitespace-nowrap
                    ${step.status === 'current' ? 'text-[#1A56DB]' : 'text-[#64748B]'}
                  `}>
                    {step.name}
                  </div>
                </div>
                {idx < steps.length - 1 && (
                  <div className={`
                    flex-1 h-0.5 mx-2 transition-all
                    ${step.status === 'complete' ? 'bg-[#059669]' : 'bg-[#E2E8F0]'}
                  `} />
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Step Content */}
        <div className="bg-white rounded-lg border border-[#E2E8F0] p-8" style={{ boxShadow: '0 1px 3px rgba(0,0,0,0.08)' }}>
          {/* Step 1: Vendor Details */}
          {currentStep === 1 && (
            <div className="space-y-6">
              <div>
                <h2 className="text-[18px] font-semibold text-[#334155] mb-2">Vendor Details</h2>
                <p className="text-[14px] text-[#64748B]">Enter basic information about the vendor</p>
              </div>

              <div className="space-y-4">
                <div>
                  <label className="block text-[14px] font-medium text-[#334155] mb-2">Vendor Name *</label>
                  <input
                    type="text"
                    value={formData.vendorName}
                    onChange={(e) => setFormData({ ...formData, vendorName: e.target.value })}
                    placeholder="e.g., Woohoo by TA Group"
                    className="w-full h-[40px] px-4 border border-[#E2E8F0] rounded-md text-[14px]"
                  />
                </div>

                <div>
                  <label className="block text-[14px] font-medium text-[#334155] mb-2">Module *</label>
                  <div className="grid grid-cols-2 gap-3">
                    {[
                      { id: 'flights', name: 'Flights', icon: '✈️', color: '#1A56DB' },
                      { id: 'hotels', name: 'Hotels', icon: '🏨', color: '#0D9488' },
                      { id: 'egv', name: 'EGV', icon: '🎁', color: '#7C3AED' },
                      { id: 'merchandise', name: 'Merchandise', icon: '🛍️', color: '#EA580C' },
                    ].map((module) => (
                      <button
                        key={module.id}
                        onClick={() => setFormData({ ...formData, module: module.id })}
                        className={`
                          h-[56px] border-2 rounded-lg transition-all flex items-center gap-3 px-4
                          ${formData.module === module.id 
                            ? 'border-[#1A56DB] bg-[#EFF6FF]' 
                            : 'border-[#E2E8F0] hover:border-[#1A56DB]/50'}
                        `}
                      >
                        <span className="text-2xl">{module.icon}</span>
                        <span className="text-[14px] font-medium text-[#334155]">{module.name}</span>
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="block text-[14px] font-medium text-[#334155] mb-2">Short Code *</label>
                  <input
                    type="text"
                    placeholder="e.g., WOOHOO (used in logs)"
                    className="w-full h-[40px] px-4 border border-[#E2E8F0] rounded-md text-[14px] font-mono"
                  />
                </div>

                <div>
                  <label className="block text-[14px] font-medium text-[#334155] mb-2">Description</label>
                  <textarea
                    placeholder="Optional notes about this vendor"
                    rows={3}
                    className="w-full px-4 py-2 border border-[#E2E8F0] rounded-md text-[14px]"
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[14px] font-medium text-[#334155] mb-2">Support Contact</label>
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
            </div>
          )}

          {/* Step 2: API Configuration */}
          {currentStep === 2 && (
            <div className="space-y-6">
              <div>
                <h2 className="text-[18px] font-semibold text-[#334155] mb-2">API Configuration</h2>
                <p className="text-[14px] text-[#64748B]">Configure connection settings for {formData.vendorName}</p>
              </div>

              <div className="space-y-4">
                <div>
                  <label className="block text-[14px] font-medium text-[#334155] mb-2">API Base URL *</label>
                  <input
                    type="url"
                    value={formData.apiUrl}
                    onChange={(e) => setFormData({ ...formData, apiUrl: e.target.value })}
                    placeholder="https://api.vendor.com/v2/"
                    className="w-full h-[40px] px-4 border border-[#E2E8F0] rounded-md text-[14px] font-mono"
                  />
                </div>

                <div>
                  <label className="block text-[14px] font-medium text-[#334155] mb-2">Authentication Type *</label>
                  <div className="grid grid-cols-3 gap-3">
                    {['API Key', 'OAuth 2.0', 'Basic Auth'].map((auth) => (
                      <button
                        key={auth}
                        onClick={() => setFormData({ ...formData, authType: auth.toLowerCase().replace(' ', '-') })}
                        className={`
                          h-[40px] border-2 rounded-lg transition-all
                          ${formData.authType === auth.toLowerCase().replace(' ', '-')
                            ? 'border-[#1A56DB] bg-[#EFF6FF] text-[#1A56DB]'
                            : 'border-[#E2E8F0] text-[#334155] hover:border-[#1A56DB]/50'}
                        `}
                      >
                        {auth}
                      </button>
                    ))}
                  </div>
                </div>

                {formData.authType === 'api-key' && (
                  <div className="bg-[#F8FAFC] border border-[#E2E8F0] rounded-lg p-4">
                    <div className="mb-3">
                      <label className="block text-[14px] font-medium text-[#334155] mb-2">Header Name</label>
                      <input
                        type="text"
                        placeholder="X-API-KEY"
                        className="w-full h-[40px] px-4 border border-[#E2E8F0] rounded-md text-[14px] font-mono bg-white"
                      />
                    </div>
                    <div>
                      <label className="block text-[14px] font-medium text-[#334155] mb-2">API Key</label>
                      <input
                        type="password"
                        placeholder="••••••••••••••••••••••••••••"
                        className="w-full h-[40px] px-4 border border-[#E2E8F0] rounded-md text-[14px] font-mono bg-white"
                      />
                    </div>
                  </div>
                )}

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[14px] font-medium text-[#334155] mb-2">Response Timeout (ms)</label>
                    <input
                      type="number"
                      defaultValue={5000}
                      className="w-full h-[40px] px-4 border border-[#E2E8F0] rounded-md text-[14px] font-mono"
                    />
                  </div>
                  <div>
                    <label className="block text-[14px] font-medium text-[#334155] mb-2">Max Retries</label>
                    <input
                      type="number"
                      defaultValue={3}
                      className="w-full h-[40px] px-4 border border-[#E2E8F0] rounded-md text-[14px] font-mono"
                    />
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Step 3: Connection Test */}
          {currentStep === 3 && (
            <div className="space-y-6">
              <div>
                <h2 className="text-[18px] font-semibold text-[#334155] mb-2">Test Connection</h2>
                <p className="text-[14px] text-[#64748B]">Verify API connectivity before proceeding</p>
              </div>

              <div className="bg-[#F8FAFC] rounded-lg border border-[#E2E8F0] p-8">
                <div className="text-center mb-6">
                  <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-[#059669]/10 mb-4">
                    <Check className="w-10 h-10 text-[#059669]" />
                  </div>
                  <h3 className="text-[16px] font-semibold text-[#059669] mb-2">All Checks Passed</h3>
                  <p className="text-[14px] text-[#64748B]">Vendor is ready for module mapping</p>
                </div>

                <div className="space-y-2">
                  {[
                    { step: 'DNS resolution', time: '12ms', status: 'pass' },
                    { step: 'TCP connection', time: '45ms', status: 'pass' },
                    { step: 'TLS handshake', time: '89ms', status: 'pass' },
                    { step: 'Authentication', time: '234ms', status: 'pass' },
                    { step: 'Catalog endpoint', time: '512ms', status: 'pass' },
                    { step: 'Sample product fetch', time: '678ms', status: 'pass' },
                  ].map((test, idx) => (
                    <div key={idx} className="flex items-center justify-between bg-white rounded px-4 py-3 border border-[#E2E8F0]">
                      <div className="flex items-center gap-3">
                        <Check className="w-5 h-5 text-[#059669]" />
                        <span className="text-[14px] text-[#334155]">{test.step}</span>
                      </div>
                      <span className="text-[14px] text-[#64748B] font-mono">{test.time}</span>
                    </div>
                  ))}
                </div>

                <div className="mt-6 text-center text-[14px] text-[#64748B]">
                  Total test time: <span className="font-semibold text-[#334155]">678ms</span>
                </div>
              </div>
            </div>
          )}

          {/* Step 4: Module Mapping */}
          {currentStep === 4 && (
            <div className="space-y-6">
              <div>
                <h2 className="text-[18px] font-semibold text-[#334155] mb-2">Module-Specific Configuration</h2>
                <p className="text-[14px] text-[#64748B]">Configure endpoints for {formData.module === 'egv' ? 'EGV' : formData.module}</p>
              </div>

              {formData.module === 'egv' && (
                <div className="space-y-4">
                  <div>
                    <label className="block text-[14px] font-medium text-[#334155] mb-2">Catalog Endpoint</label>
                    <input
                      type="text"
                      placeholder="/catalog/products"
                      className="w-full h-[40px] px-4 border border-[#E2E8F0] rounded-md text-[14px] font-mono"
                    />
                  </div>
                  <div>
                    <label className="block text-[14px] font-medium text-[#334155] mb-2">Redemption Endpoint</label>
                    <input
                      type="text"
                      placeholder="/vouchers/issue"
                      className="w-full h-[40px] px-4 border border-[#E2E8F0] rounded-md text-[14px] font-mono"
                    />
                  </div>
                  <div>
                    <label className="block text-[14px] font-medium text-[#334155] mb-2">Balance Check Endpoint</label>
                    <input
                      type="text"
                      placeholder="/vouchers/balance"
                      className="w-full h-[40px] px-4 border border-[#E2E8F0] rounded-md text-[14px] font-mono"
                    />
                  </div>

                  <div className="bg-[#EFF6FF] border border-[#1A56DB]/20 rounded-lg p-4">
                    <div className="text-[14px] font-medium text-[#334155] mb-2">Webhook URL (Platform → Vendor)</div>
                    <div className="flex items-center gap-2">
                      <input
                        type="text"
                        value="https://api.rewardops.com/webhooks/egv/woohoo"
                        readOnly
                        className="flex-1 h-[36px] px-3 border border-[#E2E8F0] rounded text-[13px] font-mono bg-white"
                      />
                      <button className="h-[36px] px-3 bg-[#1A56DB] text-white rounded text-[13px] hover:bg-[#2563EB]">
                        Copy
                      </button>
                    </div>
                  </div>

                  <div>
                    <label className="block text-[14px] font-medium text-[#334155] mb-2">Catalog Sync Frequency</label>
                    <div className="grid grid-cols-4 gap-3">
                      {['Every 6h', 'Every 12h', 'Every 24h', 'Manual'].map((freq) => (
                        <button
                          key={freq}
                          className="h-[40px] border-2 border-[#E2E8F0] rounded-lg text-[14px] text-[#334155] hover:border-[#1A56DB]/50"
                        >
                          {freq}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              )}
            </div>
          )}

          {/* Step 5: Category Mapping */}
          {currentStep === 5 && (
            <div className="space-y-6">
              <div>
                <h2 className="text-[18px] font-semibold text-[#334155] mb-2">Category Mapping</h2>
                <p className="text-[14px] text-[#64748B]">Map vendor categories to platform taxonomy</p>
              </div>

              <div className="bg-[#FEF3C7] border border-[#D97706]/20 rounded-lg p-4 flex items-start gap-3">
                <AlertCircle className="w-5 h-5 text-[#D97706] flex-shrink-0 mt-0.5" />
                <div className="text-[14px] text-[#334155]">
                  Category mapping can be completed after vendor activation. You can skip this step and map categories later from the Catalog section.
                </div>
              </div>

              <div className="border border-[#E2E8F0] rounded-lg divide-y divide-[#E2E8F0]">
                <div className="p-4 bg-[#F8FAFC]">
                  <div className="text-[14px] font-semibold text-[#334155]">Vendor Categories Detected: 8</div>
                </div>
                <div className="p-4">
                  <div className="text-[13px] text-[#64748B]">Map these later from: Catalog → Category Mapping</div>
                </div>
              </div>
            </div>
          )}

          {/* Step 6: Approval */}
          {currentStep === 6 && (
            <div className="space-y-6">
              <div>
                <h2 className="text-[18px] font-semibold text-[#334155] mb-2">Review & Approval</h2>
                <p className="text-[14px] text-[#64748B]">Summary of vendor configuration</p>
              </div>

              <div className="bg-[#F8FAFC] rounded-lg border border-[#E2E8F0] p-6 space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <div className="text-[12px] text-[#64748B] mb-1">Vendor Name</div>
                    <div className="text-[14px] font-semibold text-[#334155]">{formData.vendorName || 'Woohoo'}</div>
                  </div>
                  <div>
                    <div className="text-[12px] text-[#64748B] mb-1">Module</div>
                    <div className="text-[14px] font-semibold text-[#334155]">🎁 EGV</div>
                  </div>
                  <div>
                    <div className="text-[12px] text-[#64748B] mb-1">API URL</div>
                    <div className="text-[14px] font-mono text-[#334155]">https://api.woohoo.com/v2/</div>
                  </div>
                  <div>
                    <div className="text-[12px] text-[#64748B] mb-1">Auth Type</div>
                    <div className="text-[14px] text-[#334155]">API Key</div>
                  </div>
                </div>

                <div className="border-t border-[#E2E8F0] pt-4">
                  <div className="text-[12px] text-[#64748B] mb-2">Test Results</div>
                  <div className="flex items-center gap-2 text-[14px] text-[#059669]">
                    <Check className="w-5 h-5" />
                    <span className="font-semibold">All checks passed (678ms)</span>
                  </div>
                </div>
              </div>

              <div className="bg-[#EFF6FF] border border-[#1A56DB]/20 rounded-lg p-4">
                <div className="flex items-start gap-2">
                  <input type="checkbox" className="mt-1" />
                  <label className="text-[14px] text-[#334155]">
                    I confirm these credentials are correct and authorized for production use
                  </label>
                </div>
              </div>
            </div>
          )}

          {/* Step 7: Activation */}
          {currentStep === 7 && (
            <div className="space-y-6">
              <div className="text-center py-8">
                <div className="inline-flex items-center justify-center w-24 h-24 rounded-full bg-[#059669]/10 mb-4">
                  <Zap className="w-12 h-12 text-[#059669]" />
                </div>
                <h2 className="text-[24px] font-bold text-[#059669] mb-2">Vendor Activated Successfully!</h2>
                <p className="text-[14px] text-[#64748B] mb-6">Woohoo is now ready to use</p>

                <div className="max-w-md mx-auto space-y-3">
                  <button className="w-full h-[48px] bg-[#1A56DB] text-white rounded-lg hover:bg-[#2563EB] font-medium">
                    Assign to Entities
                  </button>
                  <button className="w-full h-[48px] border-2 border-[#E2E8F0] text-[#334155] rounded-lg hover:bg-[#F8FAFC] font-medium">
                    Go to Vendor Registry
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* Navigation Buttons */}
          {currentStep < 7 && (
            <div className="border-t border-[#E2E8F0] pt-6 mt-8 flex items-center justify-between">
              <button
                onClick={() => setCurrentStep(Math.max(1, currentStep - 1))}
                disabled={currentStep === 1}
                className="h-[40px] px-6 border border-[#E2E8F0] text-[#334155] rounded-md hover:bg-[#F8FAFC] disabled:opacity-50 disabled:cursor-not-allowed"
              >
                Back
              </button>
              <button
                onClick={() => setCurrentStep(Math.min(7, currentStep + 1))}
                className="h-[40px] px-6 bg-[#1A56DB] text-white rounded-md hover:bg-[#2563EB] flex items-center gap-2"
              >
                {currentStep === 6 ? 'Activate Vendor' : 'Continue'}
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
