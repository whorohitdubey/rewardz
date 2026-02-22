import { useState } from 'react';
import { ChevronDown, ChevronRight, Power, AlertTriangle, Building2, Home } from 'lucide-react';

type ToggleLevel = 'global' | 'vendor' | 'property';

interface HotelToggleItem {
  id: string;
  name: string;
  level: ToggleLevel;
  enabled: boolean;
  parentId?: string;
  propertiesCount?: number;
}

export function HotelsHierarchicalToggle() {
  const [globalEnabled, setGlobalEnabled] = useState(true);
  const [expandedVendors, setExpandedVendors] = useState<string[]>(['vendor-1']);
  const [vendors, setVendors] = useState<HotelToggleItem[]>([
    { id: 'vendor-1', name: 'Hotelbeds', level: 'vendor', enabled: true, propertiesCount: 842 },
    { id: 'vendor-2', name: 'Expedia TAAP', level: 'vendor', enabled: true, propertiesCount: 1203 },
    { id: 'vendor-3', name: 'TBO Hotels', level: 'vendor', enabled: false, propertiesCount: 567 }
  ]);
  const [properties, setProperties] = useState<HotelToggleItem[]>([
    { id: 'prop-1', name: 'Taj Mahal Palace, Mumbai', level: 'property', enabled: true, parentId: 'vendor-1' },
    { id: 'prop-2', name: 'The Oberoi, Delhi', level: 'property', enabled: true, parentId: 'vendor-1' },
    { id: 'prop-3', name: 'ITC Grand Chola, Chennai', level: 'property', enabled: false, parentId: 'vendor-1' },
  ]);

  const handleGlobalToggle = () => {
    const newState = !globalEnabled;
    setGlobalEnabled(newState);
    
    // Cascade to all vendors
    setVendors(vendors.map(v => ({ ...v, enabled: newState })));
    
    // Cascade to all properties
    setProperties(properties.map(p => ({ ...p, enabled: newState })));
  };

  const handleVendorToggle = (vendorId: string) => {
    const vendor = vendors.find(v => v.id === vendorId);
    if (!vendor) return;

    const newState = !vendor.enabled;
    
    // Update vendor
    setVendors(vendors.map(v => 
      v.id === vendorId ? { ...v, enabled: newState } : v
    ));
    
    // Cascade to properties under this vendor
    setProperties(properties.map(p => 
      p.parentId === vendorId ? { ...p, enabled: newState } : p
    ));
  };

  const handlePropertyToggle = (propertyId: string) => {
    setProperties(properties.map(p => 
      p.id === propertyId ? { ...p, enabled: !p.enabled } : p
    ));
  };

  const toggleVendorExpansion = (vendorId: string) => {
    setExpandedVendors(prev => 
      prev.includes(vendorId) 
        ? prev.filter(id => id !== vendorId)
        : [...prev, vendorId]
    );
  };

  return (
    <div className="bg-white rounded-lg border border-[#E2E8F0] overflow-hidden" style={{ boxShadow: '0 1px 3px rgba(0,0,0,0.08)' }}>
      <div className="border-b border-[#E2E8F0] bg-[#F8FAFC] p-6">
        <h3 className="text-[16px] font-semibold text-[#334155] mb-2">Hotels Module – Hierarchical Toggle</h3>
        <p className="text-[13px] text-[#64748B]">Control module availability at Global, Vendor, or Property level</p>
      </div>

      <div className="p-6">
        {/* Toggle Hierarchy Flow Diagram */}
        <div className="bg-[#F8FAFC] border border-[#E2E8F0] rounded-lg p-6 mb-6">
          <h4 className="text-[14px] font-semibold text-[#334155] mb-4">Toggle Hierarchy</h4>
          <div className="space-y-4">
            {/* Level 1 */}
            <div className="flex items-center gap-4">
              <div className="w-32 text-[12px] font-semibold text-[#64748B]">GLOBAL</div>
              <div className="flex-1 flex items-center gap-3">
                <div className="px-4 py-2 bg-[#1A56DB] text-white rounded-lg text-[13px] font-medium">
                  Module Toggle
                </div>
                <div className="text-[12px] text-[#64748B]">
                  OFF → All vendors & properties disabled
                </div>
              </div>
            </div>

            {/* Connector */}
            <div className="flex items-center gap-4">
              <div className="w-32"></div>
              <div className="flex items-center">
                <div className="w-1 h-8 bg-[#E2E8F0] ml-8"></div>
              </div>
            </div>

            {/* Level 2 */}
            <div className="flex items-center gap-4">
              <div className="w-32 text-[12px] font-semibold text-[#64748B]">VENDOR</div>
              <div className="flex-1 flex items-center gap-3">
                <div className="px-4 py-2 bg-[#7C3AED] text-white rounded-lg text-[13px] font-medium">
                  Vendor Toggle
                </div>
                <div className="text-[12px] text-[#64748B]">
                  OFF → Only that vendor's properties disabled
                </div>
              </div>
            </div>

            {/* Connector */}
            <div className="flex items-center gap-4">
              <div className="w-32"></div>
              <div className="flex items-center">
                <div className="w-1 h-8 bg-[#E2E8F0] ml-8"></div>
              </div>
            </div>

            {/* Level 3 */}
            <div className="flex items-center gap-4">
              <div className="w-32 text-[12px] font-semibold text-[#64748B]">PROPERTY</div>
              <div className="flex-1 flex items-center gap-3">
                <div className="px-4 py-2 bg-[#059669] text-white rounded-lg text-[13px] font-medium">
                  Property Toggle
                </div>
                <div className="text-[12px] text-[#64748B]">
                  OFF → Only selected hotel inventory disabled
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Live Toggle Interface */}
        <div className="space-y-2">
          {/* Global Level */}
          <div className="bg-[#EFF6FF] border-2 border-[#1A56DB] rounded-lg p-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <Building2 className="w-5 h-5 text-[#1A56DB]" />
                <div>
                  <div className="text-[15px] font-bold text-[#0F172A]">Global Module Toggle</div>
                  <div className="text-[12px] text-[#64748B]">SBI Rewardz – Hotels</div>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <span className={`text-[12px] font-bold ${globalEnabled ? 'text-[#059669]' : 'text-[#64748B]'}`}>
                  {globalEnabled ? 'ALL ENABLED' : 'ALL DISABLED'}
                </span>
                <button
                  onClick={handleGlobalToggle}
                  className={`relative w-14 h-7 rounded-full transition-all ${
                    globalEnabled ? 'bg-[#059669]' : 'bg-[#E2E8F0]'
                  }`}
                >
                  <div className={`absolute top-1 w-5 h-5 rounded-full bg-white shadow-md transition-transform ${
                    globalEnabled ? 'translate-x-8' : 'translate-x-1'
                  }`} />
                </button>
              </div>
            </div>
          </div>

          {/* Vendor Level */}
          <div className="ml-6 space-y-2">
            {vendors.map((vendor) => (
              <div key={vendor.id}>
                <div className={`border rounded-lg p-4 ${
                  vendor.enabled ? 'border-[#E2E8F0] bg-white' : 'border-[#E2E8F0] bg-[#F8FAFC]'
                } ${!globalEnabled ? 'opacity-50' : ''}`}>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <button
                        onClick={() => toggleVendorExpansion(vendor.id)}
                        className="text-[#64748B] hover:text-[#334155]"
                      >
                        {expandedVendors.includes(vendor.id) ? (
                          <ChevronDown className="w-4 h-4" />
                        ) : (
                          <ChevronRight className="w-4 h-4" />
                        )}
                      </button>
                      <div className="w-8 h-8 rounded-lg bg-[#7C3AED]/10 flex items-center justify-center">
                        <Building2 className="w-4 h-4 text-[#7C3AED]" />
                      </div>
                      <div>
                        <div className="text-[14px] font-semibold text-[#334155]">{vendor.name}</div>
                        <div className="text-[12px] text-[#64748B]">{vendor.propertiesCount} properties</div>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <span className={`text-[11px] font-bold uppercase ${
                        vendor.enabled ? 'text-[#059669]' : 'text-[#64748B]'
                      }`}>
                        {vendor.enabled ? 'Enabled' : 'Disabled'}
                      </span>
                      <button
                        onClick={() => handleVendorToggle(vendor.id)}
                        disabled={!globalEnabled}
                        className={`relative w-12 h-6 rounded-full transition-all ${
                          vendor.enabled ? 'bg-[#059669]' : 'bg-[#E2E8F0]'
                        } disabled:opacity-50 disabled:cursor-not-allowed`}
                      >
                        <div className={`absolute top-1 w-4 h-4 rounded-full bg-white shadow-md transition-transform ${
                          vendor.enabled ? 'translate-x-7' : 'translate-x-1'
                        }`} />
                      </button>
                    </div>
                  </div>
                </div>

                {/* Property Level */}
                {expandedVendors.includes(vendor.id) && (
                  <div className="ml-6 mt-2 space-y-2">
                    {properties
                      .filter(p => p.parentId === vendor.id)
                      .map((property) => (
                        <div
                          key={property.id}
                          className={`border rounded-lg p-3 ${
                            property.enabled ? 'border-[#E2E8F0] bg-white' : 'border-[#E2E8F0] bg-[#F8FAFC]'
                          } ${(!globalEnabled || !vendor.enabled) ? 'opacity-50' : ''}`}
                        >
                          <div className="flex items-center justify-between">
                            <div className="flex items-center gap-3">
                              <div className="w-7 h-7 rounded bg-[#059669]/10 flex items-center justify-center">
                                <Home className="w-3.5 h-3.5 text-[#059669]" />
                              </div>
                              <div className="text-[13px] font-medium text-[#334155]">{property.name}</div>
                            </div>
                            <div className="flex items-center gap-3">
                              <span className={`text-[10px] font-bold uppercase ${
                                property.enabled ? 'text-[#059669]' : 'text-[#64748B]'
                              }`}>
                                {property.enabled ? 'Live' : 'Off'}
                              </span>
                              <button
                                onClick={() => handlePropertyToggle(property.id)}
                                disabled={!globalEnabled || !vendor.enabled}
                                className={`relative w-10 h-5 rounded-full transition-all ${
                                  property.enabled ? 'bg-[#059669]' : 'bg-[#E2E8F0]'
                                } disabled:opacity-50 disabled:cursor-not-allowed`}
                              >
                                <div className={`absolute top-0.5 w-4 h-4 rounded-full bg-white shadow-md transition-transform ${
                                  property.enabled ? 'translate-x-5' : 'translate-x-0.5'
                                }`} />
                              </button>
                            </div>
                          </div>
                        </div>
                      ))}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Cascade Logic Indicator */}
        <div className="mt-6 bg-[#FEF3C7] border border-[#D97706]/20 rounded-lg p-4 flex items-start gap-3">
          <AlertTriangle className="w-5 h-5 text-[#D97706] flex-shrink-0 mt-0.5" />
          <div className="text-[13px] text-[#334155]">
            <div className="font-semibold mb-1">Cascade Logic Active</div>
            <ul className="space-y-1">
              <li>• Disabling Global → Disables all vendors and properties</li>
              <li>• Disabling Vendor → Disables all properties under that vendor</li>
              <li>• Property toggles work independently when vendor is enabled</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
