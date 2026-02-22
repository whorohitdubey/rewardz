import { useState } from 'react';
import { X, AlertTriangle, Info, Save, ChevronDown } from 'lucide-react';
import { vendors, type ModuleType } from '../data/mock-data';
import { Switch } from './ui/switch';

interface AdvancedModuleSettingsProps {
  moduleType: ModuleType;
  moduleName: string;
  onClose: () => void;
}

export function AdvancedModuleSettings({ moduleType, moduleName, onClose }: AdvancedModuleSettingsProps) {
  const [hasUnsavedChanges, setHasUnsavedChanges] = useState(false);
  const [showPublishModal, setShowPublishModal] = useState(false);

  // Flights/Hotels specific settings
  const [fallbackThreshold, setFallbackThreshold] = useState(3000);
  const [maxRetries, setMaxRetries] = useState(3);
  const [cacheEnabled, setCacheEnabled] = useState(true);
  const [cacheTTL, setCacheTTL] = useState(300);
  const [slaTarget, setSlaTarget] = useState(2000);
  const [domesticMarkup, setDomesticMarkup] = useState(3.5);
  const [internationalMarkup, setInternationalMarkup] = useState(4.0);

  const handleChange = () => {
    setHasUnsavedChanges(true);
  };

  const getWarningLevel = (value: number, threshold: number, type: 'above' | 'below') => {
    if (type === 'above' && value > threshold) return 'warning';
    if (type === 'below' && value < threshold) return 'warning';
    return 'ok';
  };

  const moduleVendors = vendors.filter(v => v.modules.includes(moduleType));

  return (
    <>
      <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-8">
        <div className="bg-white rounded-lg w-full max-w-4xl max-h-[90vh] overflow-hidden flex flex-col">
          {/* Header */}
          <div className="flex items-center justify-between p-6 border-b border-[#E2E8F0]">
            <div>
              <h2 className="text-xl font-bold text-[#1E293B]">
                Advanced Settings: {moduleName}
              </h2>
              <p className="text-sm text-[#475569] mt-1">
                SBI Rewardz · Configure routing, fallback, and performance parameters
              </p>
            </div>
            <button 
              onClick={onClose}
              className="text-[#94A3B8] hover:text-[#1E293B] transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Unsaved Changes Banner */}
          {hasUnsavedChanges && (
            <div className="bg-[#D97706]/10 border-b border-[#D97706]/20 px-6 py-3 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <AlertTriangle className="w-4 h-4 text-[#D97706]" />
                <span className="text-sm font-medium text-[#D97706]">
                  You have unsaved changes
                </span>
              </div>
              <div className="flex items-center gap-2">
                <button 
                  onClick={() => setHasUnsavedChanges(false)}
                  className="text-sm text-[#475569] hover:text-[#1E293B] px-3 py-1"
                >
                  Discard
                </button>
                <button 
                  onClick={() => setShowPublishModal(true)}
                  className="bg-[#1A56DB] text-white px-4 py-1.5 rounded text-sm hover:bg-[#1A56DB]/90 transition-colors flex items-center gap-2"
                >
                  <Save className="w-4 h-4" />
                  Review & Publish
                </button>
              </div>
            </div>
          )}

          {/* Content */}
          <div className="flex-1 overflow-y-auto p-6 space-y-6">
            {/* Vendor Priority & Fallback */}
            <section>
              <h3 className="text-lg font-semibold text-[#1E293B] mb-4">Vendor Priority & Fallback</h3>
              
              <div className="space-y-4">
                {/* Vendor Priority Order */}
                <div className="bg-[#F8FAFC] rounded-lg p-4 border border-[#E2E8F0]">
                  <label className="text-sm font-medium text-[#1E293B] mb-3 block">
                    Vendor Priority Order
                  </label>
                  <div className="space-y-2">
                    {moduleVendors.map((vendor, idx) => (
                      <div key={vendor.id} className="flex items-center gap-3 bg-white p-3 rounded border border-[#E2E8F0]">
                        <div className="flex items-center justify-center w-8 h-8 rounded bg-[#1A56DB] text-white font-semibold text-sm">
                          {idx + 1}
                        </div>
                        <div className="flex-1">
                          <div className="text-sm font-medium text-[#1E293B]">{vendor.name}</div>
                          <div className="text-xs text-[#94A3B8]">
                            {vendor.latency}ms avg · {vendor.uptime}% uptime
                          </div>
                        </div>
                        <button className="text-sm text-[#475569] hover:text-[#1A56DB]">
                          ↑↓ Reorder
                        </button>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Fallback Trigger Threshold */}
                <div className="bg-[#F8FAFC] rounded-lg p-4 border border-[#E2E8F0]">
                  <label className="text-sm font-medium text-[#1E293B] mb-2 block">
                    Fallback Trigger Threshold
                  </label>
                  <div className="flex items-center gap-4">
                    <input
                      type="number"
                      value={fallbackThreshold}
                      onChange={(e) => {
                        setFallbackThreshold(Number(e.target.value));
                        handleChange();
                      }}
                      className="px-3 py-2 border border-[#E2E8F0] rounded text-sm w-32 font-mono"
                    />
                    <span className="text-sm text-[#475569]">milliseconds</span>
                    <div className="flex-1" />
                    {getWarningLevel(fallbackThreshold, 5000, 'above') === 'warning' && (
                      <div className="flex items-center gap-2 text-[#D97706] text-sm">
                        <AlertTriangle className="w-4 h-4" />
                        <span>Threshold above recommended 5000ms</span>
                      </div>
                    )}
                  </div>
                  <p className="text-xs text-[#94A3B8] mt-2">
                    Switch to next vendor if primary vendor response time exceeds this threshold
                  </p>
                </div>

                {/* Max Retry Attempts */}
                <div className="bg-[#F8FAFC] rounded-lg p-4 border border-[#E2E8F0]">
                  <label className="text-sm font-medium text-[#1E293B] mb-2 block">
                    Max Retry Attempts
                  </label>
                  <div className="flex items-center gap-4">
                    <input
                      type="number"
                      value={maxRetries}
                      onChange={(e) => {
                        setMaxRetries(Number(e.target.value));
                        handleChange();
                      }}
                      className="px-3 py-2 border border-[#E2E8F0] rounded text-sm w-32 font-mono"
                      min="0"
                      max="5"
                    />
                    <span className="text-sm text-[#475569]">retries per vendor</span>
                  </div>
                  <p className="text-xs text-[#94A3B8] mt-2">
                    Number of retry attempts before switching to fallback vendor
                  </p>
                </div>
              </div>
            </section>

            {/* Routing Rules */}
            <section>
              <h3 className="text-lg font-semibold text-[#1E293B] mb-4">Routing Rules</h3>
              
              <div className="space-y-4">
                {/* Domestic vs International */}
                <div className="bg-[#F8FAFC] rounded-lg p-4 border border-[#E2E8F0]">
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="text-sm font-medium text-[#1E293B] mb-2 block">
                        Domestic Markup
                      </label>
                      <div className="flex items-center gap-2">
                        <input
                          type="number"
                          value={domesticMarkup}
                          onChange={(e) => {
                            setDomesticMarkup(Number(e.target.value));
                            handleChange();
                          }}
                          step="0.1"
                          className="px-3 py-2 border border-[#E2E8F0] rounded text-sm w-24 font-mono"
                        />
                        <span className="text-sm text-[#475569]">%</span>
                      </div>
                    </div>
                    <div>
                      <label className="text-sm font-medium text-[#1E293B] mb-2 block">
                        International Markup
                      </label>
                      <div className="flex items-center gap-2">
                        <input
                          type="number"
                          value={internationalMarkup}
                          onChange={(e) => {
                            setInternationalMarkup(Number(e.target.value));
                            handleChange();
                          }}
                          step="0.1"
                          className="px-3 py-2 border border-[#E2E8F0] rounded text-sm w-24 font-mono"
                        />
                        <span className="text-sm text-[#475569]">%</span>
                      </div>
                    </div>
                  </div>
                  <p className="text-xs text-[#94A3B8] mt-3">
                    Different markup percentages for domestic and international bookings
                  </p>
                </div>

                {/* Route by Destination */}
                <div className="bg-[#F8FAFC] rounded-lg p-4 border border-[#E2E8F0]">
                  <div className="flex items-center justify-between mb-3">
                    <label className="text-sm font-medium text-[#1E293B]">
                      Route by Destination
                    </label>
                    <Switch defaultChecked />
                  </div>
                  <div className="space-y-2">
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-[#475569]">India domestic</span>
                      <select className="px-2 py-1 border border-[#E2E8F0] rounded text-sm">
                        <option>Amadeus</option>
                        <option>TBO Holidays</option>
                      </select>
                    </div>
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-[#475569]">International</span>
                      <select className="px-2 py-1 border border-[#E2E8F0] rounded text-sm">
                        <option>Amadeus</option>
                        <option>TBO Holidays</option>
                      </select>
                    </div>
                  </div>
                </div>
              </div>
            </section>

            {/* Performance & Caching */}
            <section>
              <h3 className="text-lg font-semibold text-[#1E293B] mb-4">Performance & Caching</h3>
              
              <div className="space-y-4">
                {/* Cache Settings */}
                <div className="bg-[#F8FAFC] rounded-lg p-4 border border-[#E2E8F0]">
                  <div className="flex items-center justify-between mb-3">
                    <div>
                      <label className="text-sm font-medium text-[#1E293B] block">
                        Enable Response Caching
                      </label>
                      <p className="text-xs text-[#94A3B8] mt-1">
                        Cache vendor responses to improve performance
                      </p>
                    </div>
                    <Switch 
                      checked={cacheEnabled}
                      onCheckedChange={(checked) => {
                        setCacheEnabled(checked);
                        handleChange();
                      }}
                    />
                  </div>
                  {cacheEnabled && (
                    <div className="mt-3 pt-3 border-t border-[#E2E8F0]">
                      <label className="text-sm font-medium text-[#1E293B] mb-2 block">
                        Cache TTL (Time to Live)
                      </label>
                      <div className="flex items-center gap-4">
                        <input
                          type="number"
                          value={cacheTTL}
                          onChange={(e) => {
                            setCacheTTL(Number(e.target.value));
                            handleChange();
                          }}
                          className="px-3 py-2 border border-[#E2E8F0] rounded text-sm w-32 font-mono"
                        />
                        <span className="text-sm text-[#475569]">seconds</span>
                        {getWarningLevel(cacheTTL, 600, 'above') === 'warning' && (
                          <div className="flex items-center gap-2 text-[#D97706] text-sm">
                            <AlertTriangle className="w-4 h-4" />
                            <span>High cache TTL may show stale prices</span>
                          </div>
                        )}
                      </div>
                    </div>
                  )}
                </div>

                {/* SLA Target */}
                <div className="bg-[#F8FAFC] rounded-lg p-4 border border-[#E2E8F0]">
                  <label className="text-sm font-medium text-[#1E293B] mb-2 block">
                    SLA Response Target
                  </label>
                  <div className="flex items-center gap-4">
                    <input
                      type="number"
                      value={slaTarget}
                      onChange={(e) => {
                        setSlaTarget(Number(e.target.value));
                        handleChange();
                      }}
                      className="px-3 py-2 border border-[#E2E8F0] rounded text-sm w-32 font-mono"
                    />
                    <span className="text-sm text-[#475569]">milliseconds</span>
                  </div>
                  <p className="text-xs text-[#94A3B8] mt-2">
                    Target response time for monitoring and alerting
                  </p>
                </div>
              </div>
            </section>

            {/* Safety Information */}
            <div className="bg-[#1A56DB]/5 border border-[#1A56DB]/20 rounded-lg p-4">
              <div className="flex gap-3">
                <Info className="w-5 h-5 text-[#1A56DB] flex-shrink-0 mt-0.5" />
                <div className="text-sm text-[#1E293B]">
                  <div className="font-medium mb-1">Configuration Safety</div>
                  <ul className="list-disc list-inside space-y-1 text-[#475569]">
                    <li>Changes require T1 Admin approval before going live</li>
                    <li>Current settings will remain active until approved changes are published</li>
                    <li>48,200 active users may be affected by these configuration changes</li>
                    <li>All changes are logged and can be rolled back from the Change Log</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>

          {/* Footer */}
          <div className="border-t border-[#E2E8F0] p-6 flex items-center justify-between bg-[#F8FAFC]">
            <button
              onClick={onClose}
              className="px-4 py-2 text-[#475569] hover:text-[#1E293B] transition-colors"
            >
              Cancel
            </button>
            <div className="flex items-center gap-2">
              <button
                onClick={() => {
                  setHasUnsavedChanges(false);
                  // Save as draft logic
                }}
                className="px-4 py-2 border border-[#E2E8F0] text-[#475569] rounded hover:bg-white transition-colors"
              >
                Save as Draft
              </button>
              <button
                onClick={() => setShowPublishModal(true)}
                disabled={!hasUnsavedChanges}
                className="px-4 py-2 bg-[#1A56DB] text-white rounded hover:bg-[#1A56DB]/90 transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
              >
                Review & Publish
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Impact Preview Modal */}
      {showPublishModal && (
        <ImpactPreviewModal
          onClose={() => setShowPublishModal(false)}
          onConfirm={() => {
            setShowPublishModal(false);
            setHasUnsavedChanges(false);
            onClose();
          }}
          changes={[
            { field: 'Fallback Threshold', oldValue: '3000ms', newValue: `${fallbackThreshold}ms` },
            { field: 'Max Retries', oldValue: '3', newValue: `${maxRetries}` },
            { field: 'Cache TTL', oldValue: '300s', newValue: `${cacheTTL}s` }
          ]}
        />
      )}
    </>
  );
}

function ImpactPreviewModal({ 
  onClose, 
  onConfirm,
  changes 
}: { 
  onClose: () => void; 
  onConfirm: () => void;
  changes: { field: string; oldValue: string; newValue: string }[];
}) {
  return (
    <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-[60] p-8">
      <div className="bg-white rounded-lg w-full max-w-3xl max-h-[90vh] overflow-hidden flex flex-col">
        {/* Header */}
        <div className="p-6 border-b border-[#E2E8F0]">
          <h2 className="text-xl font-bold text-[#1E293B]">Review & Publish Changes</h2>
          <p className="text-sm text-[#475569] mt-1">
            Confirm configuration changes before they go live
          </p>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto p-6 space-y-6">
          {/* What's Changing */}
          <section>
            <h3 className="text-lg font-semibold text-[#1E293B] mb-3">What's Changing</h3>
            <div className="space-y-2">
              {changes.map((change, idx) => (
                <div key={idx} className="flex items-center gap-4 text-sm">
                  <span className="text-[#475569] min-w-[150px]">{change.field}</span>
                  <span className="text-[#DC2626] bg-[#DC2626]/5 px-2 py-1 rounded line-through">
                    {change.oldValue}
                  </span>
                  <span>→</span>
                  <span className="text-[#059669] bg-[#059669]/5 px-2 py-1 rounded font-medium">
                    {change.newValue}
                  </span>
                </div>
              ))}
            </div>
          </section>

          {/* Impact Analysis */}
          <section>
            <h3 className="text-lg font-semibold text-[#1E293B] mb-3">Impact Analysis</h3>
            <div className="bg-[#F8FAFC] rounded-lg p-4 space-y-3">
              <div className="flex items-center gap-3">
                <div className="text-3xl font-bold text-[#1E293B]">1</div>
                <div className="text-sm text-[#475569]">Entity affected</div>
              </div>
              <div className="flex items-center gap-3">
                <div className="text-3xl font-bold text-[#1E293B]">48,200</div>
                <div className="text-sm text-[#475569]">Active users in last 24h</div>
              </div>
              <div className="pt-3 border-t border-[#E2E8F0]">
                <p className="text-sm text-[#475569]">
                  <span className="font-medium text-[#1E293B]">Behavioral change:</span> Fallback 
                  trigger threshold adjusted. Users may experience different response times during 
                  vendor degradation. No downtime expected.
                </p>
              </div>
              <div className="pt-3 border-t border-[#E2E8F0]">
                <p className="text-sm text-[#475569]">
                  <span className="font-medium text-[#1E293B]">Propagation time:</span> Changes 
                  will go live within 30 seconds of publishing
                </p>
              </div>
            </div>
          </section>

          {/* Approval Required */}
          <div className="bg-[#D97706]/10 border border-[#D97706]/20 rounded-lg p-4">
            <div className="flex items-start gap-3">
              <AlertTriangle className="w-5 h-5 text-[#D97706] flex-shrink-0 mt-0.5" />
              <div className="text-sm">
                <div className="font-medium text-[#1E293B] mb-1">
                  This change requires T1 Admin approval
                </div>
                <div className="text-[#475569]">
                  Changes will be queued for review by Ops Manager. You'll be notified once approved.
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="border-t border-[#E2E8F0] p-6 flex items-center justify-between bg-[#F8FAFC]">
          <button
            onClick={onClose}
            className="px-4 py-2 text-[#475569] hover:text-[#1E293B] transition-colors"
          >
            Cancel
          </button>
          <button
            onClick={onConfirm}
            className="px-4 py-2 bg-[#1A56DB] text-white rounded hover:bg-[#1A56DB]/90 transition-colors"
          >
            Request Approval →
          </button>
        </div>
      </div>
    </div>
  );
}
