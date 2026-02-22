import { useState } from 'react';
import { X, AlertTriangle, Info, Save, Check, ArrowRight } from 'lucide-react';
import { Switch } from './ui/switch';

export function HotelsModuleConfig({ onClose }: { onClose: () => void }) {
  const [hasUnsavedChanges, setHasUnsavedChanges] = useState(false);
  
  // Business Rules State
  const [propertyTypes, setPropertyTypes] = useState({
    hotel: true,
    resort: true,
    apartment: false,
    villa: false,
    hostel: false
  });
  const [minStarRating, setMinStarRating] = useState(3);
  const [cancellationPolicy, setCancellationPolicy] = useState('flexible');
  const [maxRooms, setMaxRooms] = useState(5);
  const [rateCacheTTL, setRateCacheTTL] = useState(300);
  const [platformMarkup, setPlatformMarkup] = useState(4.0);
  const [geoRestrictions, setGeoRestrictions] = useState<string[]>(['India']);

  const handleChange = () => setHasUnsavedChanges(true);

  const cacheTTLWarning = rateCacheTTL < 120;

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-8">
      <div className="bg-white rounded-lg w-full max-w-5xl max-h-[90vh] overflow-hidden flex flex-col">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-[#E2E8F0]">
          <div>
            <h2 className="text-xl font-bold text-[#1E293B]">Hotels Module Configuration</h2>
            <p className="text-sm text-[#475569] mt-1">
              SBI Rewardz · Configure property filters, pricing, and caching behavior
            </p>
          </div>
          <button onClick={onClose} className="text-[#94A3B8] hover:text-[#1E293B]">
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto p-6 space-y-8">
          {/* Section 1: Vendor Routing */}
          <section>
            <h3 className="text-lg font-semibold text-[#1E293B] mb-4">Vendor Routing</h3>
            
            <div className="space-y-3">
              <div className="bg-[#F8FAFC] border border-[#E2E8F0] rounded-lg p-4">
                <div className="flex items-center gap-4">
                  <div className="w-8 h-8 rounded-full bg-[#1A56DB] text-white flex items-center justify-center font-semibold text-sm">
                    1
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <span className="text-sm font-medium text-[#1E293B]">Hotelbeds</span>
                      <span className="px-2 py-0.5 bg-[#1A56DB]/10 text-[#1A56DB] text-xs rounded border border-[#1A56DB]/20">
                        PRIMARY
                      </span>
                      <span className="px-2 py-0.5 bg-[#059669]/10 text-[#059669] text-xs rounded border border-[#059669]/20">
                        UP · 340ms
                      </span>
                    </div>
                  </div>
                  <div className="w-64">
                    <label className="text-xs text-[#475569] mb-1 block">SLA Threshold</label>
                    <div className="flex items-center gap-2">
                      <input
                        type="number"
                        defaultValue={2500}
                        className="flex-1 px-3 py-2 border border-[#E2E8F0] rounded text-sm font-mono"
                        onChange={handleChange}
                      />
                      <span className="text-xs text-[#475569]">ms</span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-[#F8FAFC] border border-[#E2E8F0] rounded-lg p-4">
                <div className="flex items-center gap-4">
                  <div className="w-8 h-8 rounded-full bg-[#D97706] text-white flex items-center justify-center font-semibold text-sm">
                    2
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <span className="text-sm font-medium text-[#1E293B]">TBO Holidays</span>
                      <span className="px-2 py-0.5 bg-[#D97706]/10 text-[#D97706] text-xs rounded border border-[#D97706]/20">
                        FALLBACK
                      </span>
                      <span className="px-2 py-0.5 bg-[#D97706]/10 text-[#D97706] text-xs rounded border border-[#D97706]/20">
                        DEGRADED · 1240ms
                      </span>
                    </div>
                  </div>
                  <div className="w-64">
                    <label className="text-xs text-[#475569] mb-1 block">SLA Threshold</label>
                    <div className="flex items-center gap-2">
                      <input
                        type="number"
                        defaultValue={3000}
                        className="flex-1 px-3 py-2 border border-[#E2E8F0] rounded text-sm font-mono"
                        onChange={handleChange}
                      />
                      <span className="text-xs text-[#475569]">ms</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Section 2: Business Rules */}
          <section>
            <h3 className="text-lg font-semibold text-[#1E293B] mb-4">Business Rules</h3>

            {/* Property Type Filters */}
            <div className="bg-[#F8FAFC] border border-[#E2E8F0] rounded-lg p-4 mb-4">
              <label className="text-sm font-medium text-[#1E293B] mb-3 block">
                Property Type Filters
              </label>
              <div className="grid grid-cols-3 gap-3">
                {Object.entries(propertyTypes).map(([key, value]) => (
                  <div key={key} className="flex items-center justify-between p-3 bg-white rounded border border-[#E2E8F0]">
                    <span className="text-sm text-[#1E293B] capitalize">{key}</span>
                    <Switch
                      checked={value}
                      onCheckedChange={(checked) => {
                        setPropertyTypes({ ...propertyTypes, [key]: checked });
                        handleChange();
                      }}
                    />
                  </div>
                ))}
              </div>
            </div>

            {/* Star Rating Minimum */}
            <div className="bg-[#F8FAFC] border border-[#E2E8F0] rounded-lg p-4 mb-4">
              <label className="text-sm font-medium text-[#1E293B] mb-3 block">
                Minimum Star Rating
              </label>
              <div className="space-y-4">
                <input
                  type="range"
                  min="0"
                  max="5"
                  value={minStarRating}
                  onChange={(e) => {
                    setMinStarRating(Number(e.target.value));
                    handleChange();
                  }}
                  className="w-full"
                />
                <div className="flex items-center justify-between text-sm">
                  <span className="text-[#94A3B8]">Any</span>
                  <span className="text-[#94A3B8]">1★</span>
                  <span className="text-[#94A3B8]">2★</span>
                  <span className="font-bold text-[#1A56DB]">{minStarRating}★</span>
                  <span className="text-[#94A3B8]">4★</span>
                  <span className="text-[#94A3B8]">5★</span>
                </div>
                <p className="text-xs text-[#475569]">
                  Only show properties with {minStarRating}+ star rating in search results
                </p>
              </div>
            </div>

            {/* Cancellation Policy Display */}
            <div className="bg-[#F8FAFC] border border-[#E2E8F0] rounded-lg p-4 mb-4">
              <label className="text-sm font-medium text-[#1E293B] mb-3 block">
                Cancellation Policy Display Selector
              </label>
              <div className="grid grid-cols-3 gap-3">
                {['flexible', 'moderate', 'strict'].map(policy => (
                  <button
                    key={policy}
                    onClick={() => {
                      setCancellationPolicy(policy);
                      handleChange();
                    }}
                    className={`
                      p-3 rounded border text-sm capitalize transition-colors
                      ${cancellationPolicy === policy
                        ? 'bg-[#1A56DB]/10 border-[#1A56DB] text-[#1A56DB]'
                        : 'bg-white border-[#E2E8F0] text-[#475569] hover:border-[#1A56DB]/50'
                      }
                    `}
                  >
                    {policy}
                  </button>
                ))}
              </div>
              <p className="text-xs text-[#94A3B8] mt-3">
                Determines which cancellation policy types are shown to users
              </p>
            </div>

            {/* Rate Cache TTL */}
            <div className="bg-[#F8FAFC] border border-[#E2E8F0] rounded-lg p-4 mb-4">
              <div className="flex items-start justify-between mb-2">
                <div className="flex-1">
                  <label className="text-sm font-medium text-[#1E293B] flex items-center gap-2">
                    Rate Cache TTL (Time to Live)
                    <div className="group relative">
                      <Info className="w-4 h-4 text-[#94A3B8] cursor-help" />
                      <div className="absolute left-0 top-6 w-64 bg-[#1E293B] text-white text-xs p-3 rounded shadow-lg opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none z-10">
                        <div className="font-semibold mb-1">Cost vs Freshness Trade-off:</div>
                        <div className="space-y-1">
                          <div>• Higher TTL = Lower API costs but potentially stale prices</div>
                          <div>• Lower TTL = Fresh prices but higher API costs</div>
                          <div>• Recommended: 120-300 seconds for good balance</div>
                        </div>
                      </div>
                    </div>
                  </label>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <div className="flex items-center gap-2 flex-1">
                  <input
                    type="number"
                    value={rateCacheTTL}
                    onChange={(e) => {
                      setRateCacheTTL(Number(e.target.value));
                      handleChange();
                    }}
                    className="w-32 px-3 py-2 border border-[#E2E8F0] rounded text-sm font-mono"
                    min="0"
                  />
                  <span className="text-sm text-[#475569]">seconds</span>
                </div>
                {cacheTTLWarning && (
                  <div className="flex items-center gap-2 text-[#D97706] text-sm">
                    <AlertTriangle className="w-4 h-4" />
                    <span>TTL below safe limit (120s)</span>
                  </div>
                )}
              </div>
              {cacheTTLWarning && (
                <div className="mt-3 p-3 bg-[#D97706]/10 border border-[#D97706]/20 rounded">
                  <div className="text-xs text-[#475569]">
                    Very low TTL values may cause excessive API calls and increased costs. Consider using at least 120 seconds.
                  </div>
                </div>
              )}
            </div>

            <div className="grid grid-cols-2 gap-4">
              {/* Max Rooms */}
              <div className="bg-[#F8FAFC] border border-[#E2E8F0] rounded-lg p-4">
                <label className="text-sm font-medium text-[#1E293B] mb-2 block">
                  Maximum Rooms per Booking
                </label>
                <input
                  type="number"
                  value={maxRooms}
                  onChange={(e) => {
                    setMaxRooms(Number(e.target.value));
                    handleChange();
                  }}
                  className="w-full px-3 py-2 border border-[#E2E8F0] rounded text-sm font-mono"
                  min="1"
                  max="10"
                />
              </div>

              {/* Platform Markup */}
              <div className="bg-[#F8FAFC] border border-[#E2E8F0] rounded-lg p-4">
                <label className="text-sm font-medium text-[#1E293B] mb-2 block">
                  Platform Markup
                </label>
                <div className="flex items-center gap-2">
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
                <div className="mt-2 text-xs text-[#94A3B8]">
                  ← Inherited: 3.0%
                </div>
              </div>
            </div>

            {/* Geo Restrictions */}
            <div className="bg-[#F8FAFC] border border-[#E2E8F0] rounded-lg p-4 mt-4">
              <label className="text-sm font-medium text-[#1E293B] mb-3 block">
                Geographic Restrictions
              </label>
              <div className="flex flex-wrap gap-2">
                {['India', 'UAE', 'Thailand', 'Singapore', 'Malaysia'].map(country => (
                  <label
                    key={country}
                    className={`
                      flex items-center gap-2 px-3 py-2 rounded border cursor-pointer transition-colors
                      ${geoRestrictions.includes(country)
                        ? 'bg-[#1A56DB]/10 border-[#1A56DB] text-[#1A56DB]'
                        : 'bg-white border-[#E2E8F0] text-[#475569] hover:border-[#1A56DB]/50'
                      }
                    `}
                  >
                    <input
                      type="checkbox"
                      checked={geoRestrictions.includes(country)}
                      onChange={(e) => {
                        const newRestrictions = e.target.checked
                          ? [...geoRestrictions, country]
                          : geoRestrictions.filter(c => c !== country);
                        setGeoRestrictions(newRestrictions);
                        handleChange();
                      }}
                      className="w-4 h-4"
                    />
                    <span className="text-sm">{country}</span>
                  </label>
                ))}
              </div>
              <p className="text-xs text-[#94A3B8] mt-2">
                Only show hotels in selected countries
              </p>
            </div>
          </section>

          {/* Section 3: Failure Handling */}
          <section>
            <h3 className="text-lg font-semibold text-[#1E293B] mb-4">Failure Handling</h3>

            <div className="bg-[#F8FAFC] border border-[#E2E8F0] rounded-lg p-6">
              <div className="space-y-4">
                {/* Rate Revalidation Flow */}
                <div>
                  <div className="text-sm font-semibold text-[#1E293B] mb-3">
                    Rate Revalidation Behavior
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="flex-1 bg-white border border-[#1A56DB] rounded p-3 text-center">
                      <div className="text-xs font-medium text-[#1A56DB]">User Searches</div>
                      <div className="text-xs text-[#94A3B8] mt-1">Initial rate fetch</div>
                    </div>
                    <ArrowRight className="w-5 h-5 text-[#94A3B8]" />
                    <div className="flex-1 bg-white border border-[#059669] rounded p-3 text-center">
                      <div className="text-xs font-medium text-[#059669]">Rate Cached</div>
                      <div className="text-xs text-[#94A3B8] mt-1">TTL: {rateCacheTTL}s</div>
                    </div>
                    <ArrowRight className="w-5 h-5 text-[#94A3B8]" />
                    <div className="flex-1 bg-white border border-[#D97706] rounded p-3 text-center">
                      <div className="text-xs font-medium text-[#D97706]">TTL Expires</div>
                      <div className="text-xs text-[#94A3B8] mt-1">Before payment</div>
                    </div>
                    <ArrowRight className="w-5 h-5 text-[#94A3B8]" />
                    <div className="flex-1 bg-white border border-[#1A56DB] rounded p-3 text-center">
                      <div className="text-xs font-medium text-[#1A56DB]">Revalidate</div>
                      <div className="text-xs text-[#94A3B8] mt-1">Fresh rate check</div>
                    </div>
                  </div>
                </div>

                <div className="p-3 bg-white rounded border border-[#E2E8F0]">
                  <div className="text-xs text-[#475569]">
                    <div className="font-medium text-[#1E293B] mb-2">What Happens:</div>
                    <ul className="space-y-1 ml-4 list-disc">
                      <li>If rate increases: User is notified and can choose to proceed or cancel</li>
                      <li>If rate decreases: User gets better price automatically</li>
                      <li>If hotel unavailable: User shown alternative options</li>
                      <li>Revalidation failures trigger fallback vendor</li>
                    </ul>
                  </div>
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
                className="px-4 py-2 text-[#475569] hover:text-[#1E293B]"
              >
                Discard
              </button>
              <button
                className="px-4 py-2 bg-[#1A56DB] text-white rounded hover:bg-[#1A56DB]/90 flex items-center gap-2"
              >
                <Save className="w-4 h-4" />
                Review & Publish
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
