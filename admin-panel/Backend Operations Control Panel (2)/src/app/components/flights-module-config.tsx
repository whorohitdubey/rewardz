import { useState } from 'react';
import { X, GripVertical, AlertTriangle, Info, Save, Check, ArrowRight } from 'lucide-react';
import { vendors } from '../data/mock-data';
import { VendorStatusChip } from './ops-status-chip';
import { Switch } from './ui/switch';

export function FlightsModuleConfig({ onClose }: { onClose: () => void }) {
  const [hasUnsavedChanges, setHasUnsavedChanges] = useState(false);
  const [showPublishModal, setShowPublishModal] = useState(false);

  // Vendor Routing State
  const [vendorPriority, setVendorPriority] = useState([
    { id: 'amadeus', name: 'Amadeus', status: 'UP' as const, latency: 245, slaThreshold: 3000, isPrimary: true },
    { id: 'tbo', name: 'TBO Holidays', status: 'DEGRADED' as const, latency: 1240, slaThreshold: 3000, isPrimary: false }
  ]);

  // Business Rules State
  const [selectedAirlines, setSelectedAirlines] = useState<string[]>(['All']);
  const [cabinClasses, setCabinClasses] = useState({ economy: true, premiumEconomy: true, business: true, first: false });
  const [advanceBookingDays, setAdvanceBookingDays] = useState(365);
  const [maxPassengers, setMaxPassengers] = useState(9);
  const [platformMarkup, setPlatformMarkup] = useState(3.5);

  const airlines = ['All', 'Air India', 'IndiGo', 'SpiceJet', 'Vistara', 'GoAir', 'AirAsia India'];

  const bothVendorsDegraded = vendorPriority.every(v => v.status === 'DEGRADED' || v.status === 'DOWN');

  const handleChange = () => {
    setHasUnsavedChanges(true);
  };

  return (
    <>
      <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-8">
        <div className="bg-white rounded-lg w-full max-w-5xl max-h-[90vh] overflow-hidden flex flex-col">
          {/* Header */}
          <div className="flex items-center justify-between p-6 border-b border-[#E2E8F0]">
            <div>
              <h2 className="text-xl font-bold text-[#1E293B]">Flights Module Configuration</h2>
              <p className="text-sm text-[#475569] mt-1">
                SBI Rewardz · Configure routing, business rules, and failure handling
              </p>
            </div>
            <button onClick={onClose} className="text-[#94A3B8] hover:text-[#1E293B] transition-colors">
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Warning Banner */}
          {bothVendorsDegraded && (
            <div className="bg-[#DC2626]/10 border-b border-[#DC2626]/20 px-6 py-3">
              <div className="flex items-start gap-3">
                <AlertTriangle className="w-5 h-5 text-[#DC2626] flex-shrink-0 mt-0.5" />
                <div className="flex-1">
                  <div className="text-sm font-semibold text-[#DC2626] mb-1">
                    Critical: All Configured Vendors Are Degraded
                  </div>
                  <div className="text-sm text-[#475569]">
                    Users may experience service disruptions. Consider adding a healthy vendor or switching to a different primary vendor.
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Content */}
          <div className="flex-1 overflow-y-auto p-6 space-y-8">
            {/* Section 1: Vendor Routing */}
            <section>
              <div className="mb-4">
                <h3 className="text-lg font-semibold text-[#1E293B] mb-1">Vendor Routing</h3>
                <p className="text-sm text-[#475569]">
                  Configure vendor priority, SLA thresholds, and failover behavior
                </p>
              </div>

              <div className="space-y-3">
                {vendorPriority.map((vendor, idx) => (
                  <div
                    key={vendor.id}
                    className="bg-[#F8FAFC] border border-[#E2E8F0] rounded-lg p-4 hover:border-[#1A56DB] transition-colors"
                  >
                    <div className="flex items-center gap-4">
                      {/* Drag Handle */}
                      <div className="cursor-move text-[#94A3B8] hover:text-[#1A56DB]">
                        <GripVertical className="w-5 h-5" />
                      </div>

                      {/* Priority Number */}
                      <div className="flex items-center justify-center w-8 h-8 rounded-full bg-[#1A56DB] text-white font-semibold text-sm">
                        {idx + 1}
                      </div>

                      {/* Vendor Info */}
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-1">
                          <span className="text-sm font-medium text-[#1E293B]">{vendor.name}</span>
                          {vendor.isPrimary && (
                            <span className="px-2 py-0.5 bg-[#1A56DB]/10 text-[#1A56DB] text-xs rounded border border-[#1A56DB]/20">
                              PRIMARY
                            </span>
                          )}
                          {!vendor.isPrimary && (
                            <span className="px-2 py-0.5 bg-[#D97706]/10 text-[#D97706] text-xs rounded border border-[#D97706]/20">
                              FALLBACK
                            </span>
                          )}
                        </div>
                        <div className="flex items-center gap-3">
                          <VendorStatusChip status={vendor.status} latency={vendor.latency} />
                        </div>
                      </div>

                      {/* SLA Threshold */}
                      <div className="w-64">
                        <label className="text-xs text-[#475569] mb-1 block">
                          SLA Breach Threshold
                        </label>
                        <div className="flex items-center gap-2">
                          <input
                            type="number"
                            value={vendor.slaThreshold}
                            onChange={(e) => {
                              const newPriority = [...vendorPriority];
                              newPriority[idx].slaThreshold = Number(e.target.value);
                              setVendorPriority(newPriority);
                              handleChange();
                            }}
                            className="flex-1 px-3 py-2 border border-[#E2E8F0] rounded text-sm font-mono"
                          />
                          <span className="text-xs text-[#475569]">ms</span>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-3 bg-[#1A56DB]/5 border border-[#1A56DB]/20 rounded-lg p-3">
                <div className="flex items-start gap-2 text-xs text-[#475569]">
                  <Info className="w-4 h-4 text-[#1A56DB] flex-shrink-0 mt-0.5" />
                  <div>
                    Drag vendors to reorder priority. The system will attempt vendors in order until a successful response is received.
                  </div>
                </div>
              </div>
            </section>

            {/* Section 2: Business Rules */}
            <section>
              <div className="mb-4">
                <h3 className="text-lg font-semibold text-[#1E293B] mb-1">Business Rules</h3>
                <p className="text-sm text-[#475569]">
                  Define search constraints, pricing, and booking limits
                </p>
              </div>

              <div className="space-y-4">
                {/* Airline Whitelist */}
                <div className="bg-[#F8FAFC] border border-[#E2E8F0] rounded-lg p-4">
                  <label className="text-sm font-medium text-[#1E293B] mb-3 block">
                    Airline Whitelist
                  </label>
                  <div className="flex flex-wrap gap-2">
                    {airlines.map(airline => (
                      <label
                        key={airline}
                        className={`
                          flex items-center gap-2 px-3 py-2 rounded border cursor-pointer transition-colors
                          ${selectedAirlines.includes(airline)
                            ? 'bg-[#1A56DB]/10 border-[#1A56DB] text-[#1A56DB]'
                            : 'bg-white border-[#E2E8F0] text-[#475569] hover:border-[#1A56DB]/50'
                          }
                        `}
                      >
                        <input
                          type="checkbox"
                          checked={selectedAirlines.includes(airline)}
                          onChange={(e) => {
                            if (airline === 'All') {
                              setSelectedAirlines(e.target.checked ? ['All'] : []);
                            } else {
                              const newSelection = e.target.checked
                                ? [...selectedAirlines.filter(a => a !== 'All'), airline]
                                : selectedAirlines.filter(a => a !== airline);
                              setSelectedAirlines(newSelection);
                            }
                            handleChange();
                          }}
                          className="w-4 h-4"
                        />
                        <span className="text-sm">{airline}</span>
                      </label>
                    ))}
                  </div>
                  <p className="text-xs text-[#94A3B8] mt-2">
                    Select "All" to include all airlines, or choose specific carriers to restrict search results
                  </p>
                </div>

                {/* Cabin Class */}
                <div className="bg-[#F8FAFC] border border-[#E2E8F0] rounded-lg p-4">
                  <label className="text-sm font-medium text-[#1E293B] mb-3 block">
                    Cabin Class Availability
                  </label>
                  <div className="grid grid-cols-2 gap-3">
                    {Object.entries(cabinClasses).map(([key, value]) => (
                      <div key={key} className="flex items-center justify-between p-3 bg-white rounded border border-[#E2E8F0]">
                        <span className="text-sm text-[#1E293B] capitalize">
                          {key.replace(/([A-Z])/g, ' $1').trim()}
                        </span>
                        <Switch
                          checked={value}
                          onCheckedChange={(checked) => {
                            setCabinClasses({ ...cabinClasses, [key]: checked });
                            handleChange();
                          }}
                        />
                      </div>
                    ))}
                  </div>
                </div>

                {/* Numeric Rules */}
                <div className="grid grid-cols-2 gap-4">
                  {/* Advance Booking Window */}
                  <div className="bg-[#F8FAFC] border border-[#E2E8F0] rounded-lg p-4">
                    <label className="text-sm font-medium text-[#1E293B] mb-2 block">
                      Advance Booking Window
                    </label>
                    <div className="flex items-center gap-2">
                      <input
                        type="number"
                        value={advanceBookingDays}
                        onChange={(e) => {
                          setAdvanceBookingDays(Number(e.target.value));
                          handleChange();
                        }}
                        className="flex-1 px-3 py-2 border border-[#E2E8F0] rounded text-sm font-mono"
                        min="1"
                        max="365"
                      />
                      <span className="text-sm text-[#475569]">days</span>
                    </div>
                    <p className="text-xs text-[#94A3B8] mt-2">
                      Maximum days in advance users can book flights
                    </p>
                  </div>

                  {/* Max Passengers */}
                  <div className="bg-[#F8FAFC] border border-[#E2E8F0] rounded-lg p-4">
                    <label className="text-sm font-medium text-[#1E293B] mb-2 block">
                      Max Passengers per Booking
                    </label>
                    <input
                      type="number"
                      value={maxPassengers}
                      onChange={(e) => {
                        setMaxPassengers(Number(e.target.value));
                        handleChange();
                      }}
                      className="w-full px-3 py-2 border border-[#E2E8F0] rounded text-sm font-mono"
                      min="1"
                      max="9"
                    />
                    <p className="text-xs text-[#94A3B8] mt-2">
                      Airline systems typically limit to 9 passengers
                    </p>
                  </div>
                </div>

                {/* Platform Markup */}
                <div className="bg-[#F8FAFC] border border-[#E2E8F0] rounded-lg p-4">
                  <label className="text-sm font-medium text-[#1E293B] mb-2 block">
                    Platform Markup
                  </label>
                  <div className="flex items-center gap-4">
                    <div className="flex items-center gap-2 flex-1">
                      <input
                        type="number"
                        value={platformMarkup}
                        onChange={(e) => {
                          setPlatformMarkup(Number(e.target.value));
                          handleChange();
                        }}
                        step="0.1"
                        className="w-32 px-3 py-2 border border-[#E2E8F0] rounded text-sm font-mono"
                      />
                      <span className="text-sm text-[#475569]">%</span>
                    </div>
                    {platformMarkup > 5 && (
                      <div className="flex items-center gap-2 text-[#D97706] text-sm">
                        <AlertTriangle className="w-4 h-4" />
                        <span>Markup above recommended 5%</span>
                      </div>
                    )}
                  </div>
                  <div className="mt-3 p-3 bg-white rounded border border-[#E2E8F0]">
                    <div className="text-xs text-[#475569] space-y-1">
                      <div>Current: <span className="font-mono font-medium">{platformMarkup}%</span></div>
                      <div className="flex items-center gap-2">
                        <span className="text-[#94A3B8]">← Inherited from Platform Default:</span>
                        <span className="font-mono">3.0%</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </section>

            {/* Section 3: Failure Handling */}
            <section>
              <div className="mb-4">
                <h3 className="text-lg font-semibold text-[#1E293B] mb-1">Failure Handling</h3>
                <p className="text-sm text-[#475569]">
                  Runtime behavior when vendors fail or timeout
                </p>
              </div>

              {/* Flow Diagram */}
              <div className="bg-[#F8FAFC] border border-[#E2E8F0] rounded-lg p-6">
                <div className="flex items-center gap-4">
                  {/* Step 1 */}
                  <div className="flex-1">
                    <div className="bg-white border-2 border-[#1A56DB] rounded-lg p-4 text-center">
                      <div className="text-sm font-semibold text-[#1E293B] mb-1">Primary Vendor</div>
                      <div className="text-xs text-[#475569]">{vendorPriority[0]?.name}</div>
                      <div className="text-xs text-[#94A3B8] mt-2">Request sent</div>
                    </div>
                  </div>

                  <ArrowRight className="w-6 h-6 text-[#94A3B8]" />

                  {/* Step 2 */}
                  <div className="flex-1">
                    <div className="bg-white border-2 border-[#DC2626] rounded-lg p-4 text-center">
                      <div className="text-sm font-semibold text-[#DC2626] mb-1">Primary Fails</div>
                      <div className="text-xs text-[#475569]">Timeout or Error</div>
                      <div className="text-xs text-[#94A3B8] mt-2">
                        After {vendorPriority[0]?.slaThreshold}ms or on error
                      </div>
                    </div>
                  </div>

                  <ArrowRight className="w-6 h-6 text-[#94A3B8]" />

                  {/* Step 3 */}
                  <div className="flex-1">
                    <div className="bg-white border-2 border-[#D97706] rounded-lg p-4 text-center">
                      <div className="text-sm font-semibold text-[#1E293B] mb-1">Fallback Vendor</div>
                      <div className="text-xs text-[#475569]">{vendorPriority[1]?.name}</div>
                      <div className="text-xs text-[#94A3B8] mt-2">Auto-invoked</div>
                    </div>
                  </div>

                  <ArrowRight className="w-6 h-6 text-[#94A3B8]" />

                  {/* Step 4 */}
                  <div className="flex-1">
                    <div className="bg-white border-2 border-[#DC2626] rounded-lg p-4 text-center">
                      <div className="text-sm font-semibold text-[#DC2626] mb-1">Both Fail</div>
                      <div className="text-xs text-[#475569]">User-Safe Error</div>
                      <div className="text-xs text-[#94A3B8] mt-2">
                        "Service temporarily unavailable"
                      </div>
                    </div>
                  </div>
                </div>

                <div className="mt-4 p-3 bg-white rounded border border-[#E2E8F0]">
                  <div className="text-xs text-[#475569]">
                    <div className="font-medium text-[#1E293B] mb-2">Automatic Failover Behavior:</div>
                    <ul className="space-y-1 ml-4 list-disc">
                      <li>Primary vendor is always tried first for every request</li>
                      <li>Fallback is invoked only if primary fails or exceeds SLA threshold</li>
                      <li>Both vendors failing results in a graceful user-facing error message</li>
                      <li>All failures are logged for incident analysis</li>
                    </ul>
                  </div>
                </div>
              </div>
            </section>
          </div>

          {/* Sticky Footer */}
          {hasUnsavedChanges && (
            <div className="border-t border-[#E2E8F0] p-4 bg-[#D97706]/10 flex items-center justify-between">
              <div className="flex items-center gap-2 text-[#D97706]">
                <AlertTriangle className="w-5 h-5" />
                <span className="text-sm font-medium">Unsaved changes</span>
              </div>
              <div className="flex items-center gap-2">
                <button
                  onClick={() => setHasUnsavedChanges(false)}
                  className="px-4 py-2 text-[#475569] hover:text-[#1E293B] transition-colors"
                >
                  Discard
                </button>
                <button
                  onClick={() => setShowPublishModal(true)}
                  className="px-4 py-2 bg-[#1A56DB] text-white rounded hover:bg-[#1A56DB]/90 transition-colors flex items-center gap-2"
                >
                  <Save className="w-4 h-4" />
                  Review & Publish
                </button>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Publish Modal */}
      {showPublishModal && (
        <PublishConfirmationModal
          onClose={() => setShowPublishModal(false)}
          onConfirm={() => {
            setShowPublishModal(false);
            setHasUnsavedChanges(false);
            onClose();
          }}
        />
      )}
    </>
  );
}

function PublishConfirmationModal({ onClose, onConfirm }: { onClose: () => void; onConfirm: () => void }) {
  return (
    <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-[60] p-8">
      <div className="bg-white rounded-lg w-full max-w-2xl">
        <div className="p-6 border-b border-[#E2E8F0]">
          <h2 className="text-xl font-bold text-[#1E293B]">Review & Publish Changes</h2>
        </div>

        <div className="p-6 space-y-4">
          <div className="bg-[#F8FAFC] rounded-lg p-4">
            <h3 className="text-sm font-semibold text-[#1E293B] mb-3">Impact Summary</h3>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-[#475569]">Entities affected:</span>
                <span className="font-bold">1 (SBI Rewardz)</span>
              </div>
              <div className="flex justify-between">
                <span className="text-[#475569]">Active users (24h):</span>
                <span className="font-bold">48,200</span>
              </div>
              <div className="flex justify-between">
                <span className="text-[#475569]">Propagation time:</span>
                <span className="font-bold">~30 seconds</span>
              </div>
            </div>
          </div>

          <div className="bg-[#1A56DB]/5 border border-[#1A56DB]/20 rounded-lg p-4">
            <div className="flex items-start gap-3">
              <Info className="w-5 h-5 text-[#1A56DB] flex-shrink-0 mt-0.5" />
              <div className="text-sm text-[#475569]">
                Changes will be applied immediately. All active flight searches will use the new configuration.
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-[#E2E8F0] p-6 flex justify-between">
          <button onClick={onClose} className="px-4 py-2 text-[#475569] hover:text-[#1E293B]">
            Cancel
          </button>
          <button
            onClick={onConfirm}
            className="px-4 py-2 bg-[#059669] text-white rounded hover:bg-[#059669]/90 flex items-center gap-2"
          >
            <Check className="w-4 h-4" />
            Publish Now
          </button>
        </div>
      </div>
    </div>
  );
}
