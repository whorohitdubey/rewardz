import { useState } from 'react';
import { Gift, Plus, Database, ChevronRight, X, Check, Search, Eye, EyeOff } from 'lucide-react';

type FlowType = 'add-vendor' | 'product-library' | null;

export function EGVModuleDetail() {
  const [activeFlow, setActiveFlow] = useState<FlowType>(null);
  const [flowStep, setFlowStep] = useState(1);
  const [searchQuery, setSearchQuery] = useState('');

  return (
    <div className="flex-1 overflow-auto">
      {/* Page Header */}
      <div className="bg-white border-b border-[#E2E8F0] px-8 py-6">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-[#7C3AED]/10 rounded-lg flex items-center justify-center">
              <Gift className="w-5 h-5 text-[#7C3AED]" />
            </div>
            <div>
              <h1 className="text-[24px] font-bold text-[#0F172A]">🎁 EGV Module</h1>
              <p className="text-[14px] text-[#64748B] mt-0.5">Manage e-gift vouchers across vendors and entities</p>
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
              onClick={() => setActiveFlow('product-library')}
              className="h-[40px] px-4 bg-[#7C3AED] text-white rounded-md hover:bg-[#7C3AED]/90 transition-colors flex items-center gap-2"
            >
              <Database className="w-4 h-4" />
              View Product Library
            </button>
          </div>
        </div>
      </div>

      <div className="p-8 max-w-[1600px] mx-auto">
        {/* Stats Bar */}
        <div className="grid grid-cols-4 gap-6 mb-8">
          {[
            { label: 'Active Products', value: '847', trend: '23 added this week' },
            { label: 'Vendors Online', value: '3 / 4', trend: 'All UP' },
            { label: 'Redemptions Today', value: '3,241', trend: '↑ 15% vs yesterday' },
            { label: 'Avg Margin', value: '11.4%', trend: '↑ 0.3% vs last week' }
          ].map((stat, idx) => (
            <div key={idx} className="bg-white rounded-lg border border-[#E2E8F0] p-6" style={{ boxShadow: '0 1px 3px rgba(0,0,0,0.08)' }}>
              <div className="text-[12px] font-semibold text-[#64748B] uppercase tracking-wide mb-2">{stat.label}</div>
              <div className="text-[32px] font-[800] text-[#0F172A] mb-1">{stat.value}</div>
              <div className="text-[13px] text-[#059669]">{stat.trend}</div>
            </div>
          ))}
        </div>

        {/* Vendor Sync Status Cards */}
        <div className="mb-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-[18px] font-semibold text-[#334155]">Vendor Sync Status</h2>
          </div>

          <div className="grid grid-cols-4 gap-6">
            {[
              { vendor: 'Woohoo', products: 312, lastSync: '4h ago', status: 'UP' },
              { vendor: 'QwikCilver', products: 285, lastSync: '2h ago', status: 'UP' },
              { vendor: 'Xoxoday', products: 196, lastSync: '1h ago', status: 'UP' },
              { vendor: 'GiftBig', products: 54, lastSync: '8h ago', status: 'DOWN' }
            ].map((item, idx) => (
              <div key={idx} className="bg-white rounded-lg border border-[#E2E8F0] p-6" style={{ boxShadow: '0 1px 3px rgba(0,0,0,0.08)' }}>
                <div className="flex items-center justify-between mb-4">
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
                    item.status === 'UP' ? 'bg-[#059669]/10' : 'bg-[#DC2626]/10'
                  }`}>
                    <div className={`w-3 h-3 rounded-full ${
                      item.status === 'UP' ? 'bg-[#059669] animate-pulse' : 'bg-[#DC2626]'
                    }`} />
                  </div>
                  <span className={`text-[11px] font-semibold ${
                    item.status === 'UP' ? 'text-[#059669]' : 'text-[#DC2626]'
                  }`}>
                    {item.status}
                  </span>
                </div>
                <div className="font-semibold text-[15px] text-[#334155] mb-3">{item.vendor}</div>
                <div className="space-y-2 text-[13px]">
                  <div className="flex justify-between">
                    <span className="text-[#64748B]">Products</span>
                    <span className="font-semibold text-[#334155]">{item.products}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-[#64748B]">Last sync</span>
                    <span className="font-semibold text-[#334155]">{item.lastSync}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* FLOW MODALS */}
      {activeFlow && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-8" onClick={() => setActiveFlow(null)}>
          <div className="bg-white rounded-lg w-full max-w-6xl max-h-[90vh] overflow-hidden flex flex-col" onClick={(e) => e.stopPropagation()}>
            
            {/* Add Vendor Flow */}
            {activeFlow === 'add-vendor' && (
              <>
                <div className="border-b border-[#E2E8F0] p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <h2 className="text-[20px] font-bold text-[#0F172A]">Add EGV Vendor</h2>
                      <p className="text-[14px] text-[#64748B] mt-1">Step {flowStep} of 4</p>
                    </div>
                    <button onClick={() => setActiveFlow(null)} className="text-[#64748B] hover:text-[#334155]">
                      <X className="w-5 h-5" />
                    </button>
                  </div>

                  <div className="flex items-center gap-2 mt-6">
                    {['Details', 'Commercial', 'Category Mapping', 'Approval'].map((label, idx) => (
                      <div key={idx} className="flex items-center flex-1">
                        <div className="flex flex-col items-center flex-1">
                          <div className={`
                            w-8 h-8 rounded-full flex items-center justify-center text-[13px] font-semibold
                            ${flowStep > idx + 1 ? 'bg-[#059669] text-white' : flowStep === idx + 1 ? 'bg-[#7C3AED] text-white' : 'bg-[#E2E8F0] text-[#94A3B8]'}
                          `}>
                            {flowStep > idx + 1 ? <Check className="w-4 h-4" /> : idx + 1}
                          </div>
                          <div className={`text-[11px] mt-1 ${flowStep === idx + 1 ? 'text-[#7C3AED] font-medium' : 'text-[#64748B]'}`}>
                            {label}
                          </div>
                        </div>
                        {idx < 3 && (
                          <div className={`h-0.5 flex-1 ${flowStep > idx + 1 ? 'bg-[#059669]' : 'bg-[#E2E8F0]'}`} />
                        )}
                      </div>
                    ))}
                  </div>
                </div>

                <div className="flex-1 overflow-y-auto p-6">
                  {flowStep === 1 && (
                    <div className="space-y-4">
                      <div>
                        <label className="block text-[14px] font-medium text-[#334155] mb-2">Vendor Name *</label>
                        <input
                          type="text"
                          placeholder="e.g., Woohoo by TA Group"
                          className="w-full h-[40px] px-4 border border-[#E2E8F0] rounded-md text-[14px]"
                        />
                      </div>
                      <div>
                        <label className="block text-[14px] font-medium text-[#334155] mb-2">API Base URL *</label>
                        <input
                          type="url"
                          placeholder="https://api.woohoo.in/v2/"
                          className="w-full h-[40px] px-4 border border-[#E2E8F0] rounded-md text-[14px] font-mono"
                        />
                      </div>
                      <div className="grid grid-cols-2 gap-4">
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
                      </div>
                    </div>
                  )}

                  {flowStep === 2 && (
                    <div className="space-y-4">
                      <div className="bg-[#EDE9FE] border border-[#7C3AED]/20 rounded-lg p-4">
                        <div className="text-[14px] font-semibold text-[#334155] mb-1">Commercial Terms</div>
                        <div className="text-[13px] text-[#64748B]">Configure pricing and margin rules for this vendor</div>
                      </div>
                      <div>
                        <label className="block text-[14px] font-medium text-[#334155] mb-2">Platform Margin Floor (%)</label>
                        <input
                          type="number"
                          step="0.1"
                          defaultValue={6.0}
                          className="w-full h-[40px] px-4 border border-[#E2E8F0] rounded-md text-[14px] font-mono"
                        />
                      </div>
                      <div>
                        <label className="block text-[14px] font-medium text-[#334155] mb-2">Default Markup (%)</label>
                        <input
                          type="number"
                          step="0.1"
                          defaultValue={8.0}
                          className="w-full h-[40px] px-4 border border-[#E2E8F0] rounded-md text-[14px] font-mono"
                        />
                      </div>
                      <div>
                        <label className="block text-[14px] font-medium text-[#334155] mb-2">Payment Terms</label>
                        <select className="w-full h-[40px] px-4 border border-[#E2E8F0] rounded-md text-[14px]">
                          <option>Net 30</option>
                          <option>Net 60</option>
                          <option>Net 90</option>
                          <option>Prepaid</option>
                        </select>
                      </div>
                    </div>
                  )}

                  {flowStep === 3 && (
                    <div className="space-y-4">
                      <div className="bg-[#FEF3C7] border border-[#D97706]/20 rounded-lg p-4">
                        <div className="text-[13px] text-[#334155]">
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

                  {flowStep === 4 && (
                    <div className="space-y-4">
                      <div className="bg-[#D1FAE5] border border-[#059669]/20 rounded-lg p-4">
                        <div className="text-[14px] font-semibold text-[#059669] mb-2">Ready for Activation</div>
                        <div className="text-[13px] text-[#334155]">All configurations complete. Vendor will be available immediately after approval.</div>
                      </div>
                      <div className="bg-[#F8FAFC] border border-[#E2E8F0] rounded-lg p-4">
                        <div className="text-[14px] font-semibold text-[#334155] mb-3">Summary</div>
                        <div className="space-y-2 text-[13px]">
                          <div className="flex justify-between">
                            <span className="text-[#64748B]">Vendor:</span>
                            <span className="font-medium">Woohoo by TA Group</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-[#64748B]">Module:</span>
                            <span className="font-medium">🎁 EGV</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-[#64748B]">Margin Floor:</span>
                            <span className="font-medium">6.0%</span>
                          </div>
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
                      if (flowStep < 4) {
                        setFlowStep(flowStep + 1);
                      } else {
                        setActiveFlow(null);
                        setFlowStep(1);
                      }
                    }}
                    className="h-[40px] px-6 bg-[#7C3AED] text-white rounded-md hover:bg-[#7C3AED]/90 flex items-center gap-2"
                  >
                    {flowStep === 4 ? 'Activate Vendor' : 'Continue'}
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              </>
            )}

            {/* Product Library Flow */}
            {activeFlow === 'product-library' && (
              <>
                <div className="border-b border-[#E2E8F0] p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <h2 className="text-[20px] font-bold text-[#0F172A]">EGV Product Library</h2>
                      <p className="text-[14px] text-[#64748B] mt-1">Search, filter, and manage product visibility</p>
                    </div>
                    <button onClick={() => setActiveFlow(null)} className="text-[#64748B] hover:text-[#334155]">
                      <X className="w-5 h-5" />
                    </button>
                  </div>

                  {/* Search and Filters */}
                  <div className="flex items-center gap-3 mt-4">
                    <div className="relative flex-1">
                      <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#94A3B8]" />
                      <input
                        type="text"
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        placeholder="Search by product name, brand, category..."
                        className="w-full h-[40px] pl-10 pr-4 border border-[#E2E8F0] rounded-md text-[14px]"
                      />
                    </div>
                    <select className="h-[40px] px-4 border border-[#E2E8F0] rounded-md text-[14px]">
                      <option>All Categories</option>
                      <option>Shopping</option>
                      <option>Food & Dining</option>
                      <option>Travel</option>
                      <option>Entertainment</option>
                    </select>
                    <select className="h-[40px] px-4 border border-[#E2E8F0] rounded-md text-[14px]">
                      <option>All Vendors</option>
                      <option>Woohoo</option>
                      <option>QwikCilver</option>
                      <option>Xoxoday</option>
                    </select>
                  </div>
                </div>

                <div className="flex-1 overflow-y-auto">
                  <table className="w-full">
                    <thead className="sticky top-0 bg-[#F8FAFC] border-b border-[#E2E8F0]">
                      <tr>
                        <th className="text-left p-4 text-[12px] font-semibold text-[#64748B] uppercase tracking-wide">Product</th>
                        <th className="text-left p-4 text-[12px] font-semibold text-[#64748B] uppercase tracking-wide">Category</th>
                        <th className="text-left p-4 text-[12px] font-semibold text-[#64748B] uppercase tracking-wide">Vendor</th>
                        <th className="text-right p-4 text-[12px] font-semibold text-[#64748B] uppercase tracking-wide">Margin %</th>
                        <th className="text-left p-4 text-[12px] font-semibold text-[#64748B] uppercase tracking-wide">Status</th>
                        <th className="text-center p-4 text-[12px] font-semibold text-[#64748B] uppercase tracking-wide">Visibility</th>
                      </tr>
                    </thead>
                    <tbody>
                      {[
                        { name: 'Amazon Gift Card', brand: 'Amazon', category: 'Shopping', vendor: 'Woohoo', margin: 8.5, visible: true },
                        { name: 'Flipkart Gift Voucher', brand: 'Flipkart', category: 'Shopping', vendor: 'QwikCilver', margin: 9.0, visible: true },
                        { name: 'Zomato Gift Card', brand: 'Zomato', category: 'Food', vendor: 'Xoxoday', margin: 12.0, visible: true },
                        { name: 'BookMyShow Voucher', brand: 'BookMyShow', category: 'Entertainment', vendor: 'Woohoo', margin: 10.5, visible: false },
                        { name: 'Myntra E-Gift Card', brand: 'Myntra', category: 'Fashion', vendor: 'QwikCilver', margin: 11.0, visible: true }
                      ].map((product, idx) => (
                        <tr key={idx} className="border-b border-[#E2E8F0] hover:bg-[#F8FAFC]">
                          <td className="p-4">
                            <div className="font-medium text-[14px] text-[#334155]">{product.name}</div>
                            <div className="text-[12px] text-[#64748B]">{product.brand}</div>
                          </td>
                          <td className="p-4">
                            <span className="px-2 py-1 bg-[#EDE9FE] text-[#7C3AED] text-[11px] rounded">{product.category}</span>
                          </td>
                          <td className="p-4 text-[14px] text-[#334155]">{product.vendor}</td>
                          <td className="p-4 text-right text-[14px] font-mono text-[#334155]">{product.margin}%</td>
                          <td className="p-4">
                            <span className="px-2 py-1 bg-[#D1FAE5] text-[#059669] text-[11px] rounded font-semibold">ACTIVE</span>
                          </td>
                          <td className="p-4 text-center">
                            <button className={`p-2 rounded ${product.visible ? 'text-[#059669] hover:bg-[#D1FAE5]' : 'text-[#94A3B8] hover:bg-[#F1F5F9]'}`}>
                              {product.visible ? <Eye className="w-4 h-4" /> : <EyeOff className="w-4 h-4" />}
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                <div className="border-t border-[#E2E8F0] p-4 flex items-center justify-between">
                  <div className="text-[14px] text-[#64748B]">
                    Showing <span className="font-semibold text-[#334155]">5</span> of <span className="font-semibold text-[#334155]">847</span> products
                  </div>
                  <div className="flex items-center gap-2">
                    <button className="h-[32px] px-3 border border-[#E2E8F0] rounded text-[14px] text-[#334155] hover:bg-[#F8FAFC]">
                      Previous
                    </button>
                    <button className="h-[32px] w-[32px] bg-[#7C3AED] text-white rounded">1</button>
                    <button className="h-[32px] w-[32px] border border-[#E2E8F0] rounded text-[14px] hover:bg-[#F8FAFC]">2</button>
                    <button className="h-[32px] px-3 border border-[#E2E8F0] rounded text-[14px] text-[#334155] hover:bg-[#F8FAFC]">
                      Next
                    </button>
                  </div>
                </div>
              </>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
