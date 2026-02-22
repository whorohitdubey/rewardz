import { useState } from 'react';
import { ShoppingBag, Plus, Database, ChevronRight, X, Check, Search, Eye, EyeOff, Package } from 'lucide-react';

type FlowType = 'add-vendor' | 'product-library' | null;

export function MerchandiseModuleDetail() {
  const [activeFlow, setActiveFlow] = useState<FlowType>(null);
  const [flowStep, setFlowStep] = useState(1);

  return (
    <div className="flex-1 overflow-auto">
      {/* Page Header */}
      <div className="bg-white border-b border-[#E2E8F0] px-8 py-6">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-[#EA580C]/10 rounded-lg flex items-center justify-center">
              <ShoppingBag className="w-5 h-5 text-[#EA580C]" />
            </div>
            <div>
              <h1 className="text-[24px] font-bold text-[#0F172A]">🛍️ Merchandise Module</h1>
              <p className="text-[14px] text-[#64748B] mt-0.5">Manage physical goods catalog and fulfillment</p>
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
              className="h-[40px] px-4 bg-[#EA580C] text-white rounded-md hover:bg-[#EA580C]/90 transition-colors flex items-center gap-2"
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
            { label: 'Active Products', value: '1,240', trend: '48 added this month' },
            { label: 'Vendors Online', value: '2 / 3', trend: 'All UP' },
            { label: 'Orders Today', value: '189', trend: '↑ 5% vs yesterday' },
            { label: 'Avg Order Value', value: '4,200', subtext: 'points' }
          ].map((stat, idx) => (
            <div key={idx} className="bg-white rounded-lg border border-[#E2E8F0] p-6" style={{ boxShadow: '0 1px 3px rgba(0,0,0,0.08)' }}>
              <div className="text-[12px] font-semibold text-[#64748B] uppercase tracking-wide mb-2">{stat.label}</div>
              <div className="text-[32px] font-[800] text-[#0F172A] mb-1">{stat.value}</div>
              <div className="text-[13px] text-[#059669]">{stat.trend || stat.subtext}</div>
            </div>
          ))}
        </div>

        {/* Product Categories */}
        <div className="mb-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-[18px] font-semibold text-[#334155]">Product Categories</h2>
          </div>

          <div className="grid grid-cols-3 gap-6">
            {[
              { category: 'Electronics', products: 342, icon: '📱', color: '#1A56DB' },
              { category: 'Fashion', products: 521, icon: '👔', color: '#7C3AED' },
              { category: 'Home & Living', products: 187, icon: '🏠', color: '#0D9488' },
              { category: 'Sports & Fitness', products: 114, icon: '⚽', color: '#EA580C' },
              { category: 'Books & Media', products: 42, icon: '📚', color: '#D97706' },
              { category: 'Health & Beauty', products: 34, icon: '💄', color: '#DC2626' }
            ].map((item, idx) => (
              <div key={idx} className="bg-white rounded-lg border border-[#E2E8F0] p-6 hover:shadow-md transition-shadow cursor-pointer" style={{ boxShadow: '0 1px 3px rgba(0,0,0,0.08)' }}>
                <div className="flex items-center gap-3 mb-3">
                  <div className="text-3xl">{item.icon}</div>
                  <div className="flex-1">
                    <div className="font-semibold text-[16px] text-[#334155]">{item.category}</div>
                    <div className="text-[13px] text-[#64748B]">{item.products} products</div>
                  </div>
                </div>
                <button 
                  onClick={() => setActiveFlow('product-library')}
                  className="w-full h-[32px] border border-[#E2E8F0] rounded-md text-[13px] text-[#334155] hover:bg-[#F8FAFC] font-medium"
                >
                  View Products
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* Fulfillment Overview */}
        <div className="bg-white rounded-lg border border-[#E2E8F0] p-6" style={{ boxShadow: '0 1px 3px rgba(0,0,0,0.08)' }}>
          <h3 className="text-[16px] font-semibold text-[#334155] mb-4">Fulfillment Pipeline</h3>
          <div className="grid grid-cols-4 gap-4">
            {[
              { stage: 'Pending', count: 23, color: '#1A56DB' },
              { stage: 'Picked', count: 18, color: '#0D9488' },
              { stage: 'Shipped', count: 56, color: '#D97706' },
              { stage: 'Delivered', count: 142, color: '#059669' }
            ].map((item, idx) => (
              <div key={idx} className="text-center">
                <div className="text-[24px] font-bold text-[#334155] mb-1">{item.count}</div>
                <div className="text-[13px] text-[#64748B]">{item.stage}</div>
                <div className="h-2 bg-[#F8FAFC] rounded-full mt-2">
                  <div className="h-full rounded-full" style={{ backgroundColor: item.color, width: `${(item.count / 142) * 100}%` }} />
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
                      <h2 className="text-[20px] font-bold text-[#0F172A]">Add Merchandise Vendor</h2>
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
                            ${flowStep > idx + 1 ? 'bg-[#059669] text-white' : flowStep === idx + 1 ? 'bg-[#EA580C] text-white' : 'bg-[#E2E8F0] text-[#94A3B8]'}
                          `}>
                            {flowStep > idx + 1 ? <Check className="w-4 h-4" /> : idx + 1}
                          </div>
                          <div className={`text-[11px] mt-1 ${flowStep === idx + 1 ? 'text-[#EA580C] font-medium' : 'text-[#64748B]'}`}>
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
                          placeholder="e.g., WarehouseX Fulfillment"
                          className="w-full h-[40px] px-4 border border-[#E2E8F0] rounded-md text-[14px]"
                        />
                      </div>
                      <div>
                        <label className="block text-[14px] font-medium text-[#334155] mb-2">Vendor Type</label>
                        <div className="grid grid-cols-2 gap-3">
                          {['Supplier + Fulfillment', 'Fulfillment Only'].map((type) => (
                            <button key={type} className="h-[40px] border-2 border-[#E2E8F0] rounded-lg hover:border-[#EA580C]/50 text-[14px]">
                              {type}
                            </button>
                          ))}
                        </div>
                      </div>
                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <label className="block text-[14px] font-medium text-[#334155] mb-2">API Base URL</label>
                          <input
                            type="url"
                            placeholder="https://api.vendor.com/v1/"
                            className="w-full h-[40px] px-4 border border-[#E2E8F0] rounded-md text-[14px] font-mono"
                          />
                        </div>
                        <div>
                          <label className="block text-[14px] font-medium text-[#334155] mb-2">Catalog Sync Frequency</label>
                          <select className="w-full h-[40px] px-4 border border-[#E2E8F0] rounded-md text-[14px]">
                            <option>Every 6 hours</option>
                            <option>Every 12 hours</option>
                            <option>Every 24 hours</option>
                            <option>Manual</option>
                          </select>
                        </div>
                      </div>
                    </div>
                  )}

                  {flowStep === 2 && (
                    <div className="space-y-4">
                      <div className="bg-[#FEF3C7] border border-[#EA580C]/20 rounded-lg p-4">
                        <div className="text-[14px] font-semibold text-[#334155] mb-1">Commercial Terms for Physical Goods</div>
                        <div className="text-[13px] text-[#64748B]">Configure pricing, shipping, and fulfillment fees</div>
                      </div>
                      <div>
                        <label className="block text-[14px] font-medium text-[#334155] mb-2">Platform Margin (%)</label>
                        <input
                          type="number"
                          step="0.1"
                          defaultValue={15.0}
                          className="w-full h-[40px] px-4 border border-[#E2E8F0] rounded-md text-[14px] font-mono"
                        />
                      </div>
                      <div>
                        <label className="block text-[14px] font-medium text-[#334155] mb-2">Shipping Fee Structure</label>
                        <select className="w-full h-[40px] px-4 border border-[#E2E8F0] rounded-md text-[14px]">
                          <option>Free shipping on all orders</option>
                          <option>Free above ₹500</option>
                          <option>Flat ₹50 per order</option>
                          <option>Zone-based pricing</option>
                        </select>
                      </div>
                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <label className="block text-[14px] font-medium text-[#334155] mb-2">Return Window (days)</label>
                          <input
                            type="number"
                            defaultValue={7}
                            className="w-full h-[40px] px-4 border border-[#E2E8F0] rounded-md text-[14px] font-mono"
                          />
                        </div>
                        <div>
                          <label className="block text-[14px] font-medium text-[#334155] mb-2">Fulfillment SLA (days)</label>
                          <input
                            type="number"
                            defaultValue={5}
                            className="w-full h-[40px] px-4 border border-[#E2E8F0] rounded-md text-[14px] font-mono"
                          />
                        </div>
                      </div>
                    </div>
                  )}

                  {flowStep === 3 && (
                    <div className="space-y-4">
                      <div className="bg-[#F8FAFC] border border-[#E2E8F0] rounded-lg p-4">
                        <div className="text-[14px] font-semibold text-[#334155] mb-3">Map Product Categories</div>
                        <div className="space-y-2">
                          {['Electronics', 'Fashion', 'Home & Living', 'Sports & Fitness'].map((cat) => (
                            <div key={cat} className="flex items-center gap-2">
                              <input type="checkbox" defaultChecked />
                              <label className="text-[13px] text-[#334155]">{cat}</label>
                            </div>
                          ))}
                        </div>
                      </div>
                      <div className="bg-[#EFF6FF] border border-[#1A56DB]/20 rounded-lg p-4">
                        <div className="text-[13px] text-[#334155]">
                          Selected categories will be synced during the first catalog import after activation.
                        </div>
                      </div>
                    </div>
                  )}

                  {flowStep === 4 && (
                    <div className="space-y-4">
                      <div className="bg-[#D1FAE5] border border-[#059669]/20 rounded-lg p-4">
                        <div className="text-[14px] font-semibold text-[#059669] mb-2">Configuration Complete</div>
                        <div className="text-[13px] text-[#334155]">Vendor ready for activation and first catalog sync</div>
                      </div>
                      <div className="bg-[#F8FAFC] border border-[#E2E8F0] rounded-lg p-4">
                        <div className="text-[14px] font-semibold text-[#334155] mb-3">Summary</div>
                        <div className="space-y-2 text-[13px]">
                          <div className="flex justify-between">
                            <span className="text-[#64748B]">Vendor:</span>
                            <span className="font-medium">WarehouseX Fulfillment</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-[#64748B]">Type:</span>
                            <span className="font-medium">Supplier + Fulfillment</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-[#64748B]">Categories:</span>
                            <span className="font-medium">4 selected</span>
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
                    className="h-[40px] px-6 bg-[#EA580C] text-white rounded-md hover:bg-[#EA580C]/90 flex items-center gap-2"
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
                      <h2 className="text-[20px] font-bold text-[#0F172A]">Merchandise Product Library</h2>
                      <p className="text-[14px] text-[#64748B] mt-1">Manage inventory and product visibility</p>
                    </div>
                    <button onClick={() => setActiveFlow(null)} className="text-[#64748B] hover:text-[#334155]">
                      <X className="w-5 h-5" />
                    </button>
                  </div>

                  <div className="flex items-center gap-3 mt-4">
                    <div className="relative flex-1">
                      <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#94A3B8]" />
                      <input
                        type="text"
                        placeholder="Search by product name, SKU, brand..."
                        className="w-full h-[40px] pl-10 pr-4 border border-[#E2E8F0] rounded-md text-[14px]"
                      />
                    </div>
                    <select className="h-[40px] px-4 border border-[#E2E8F0] rounded-md text-[14px]">
                      <option>All Categories</option>
                      <option>Electronics</option>
                      <option>Fashion</option>
                      <option>Home & Living</option>
                    </select>
                    <select className="h-[40px] px-4 border border-[#E2E8F0] rounded-md text-[14px]">
                      <option>All Stock Levels</option>
                      <option>In Stock</option>
                      <option>Low Stock</option>
                      <option>Out of Stock</option>
                    </select>
                  </div>
                </div>

                <div className="flex-1 overflow-y-auto">
                  <table className="w-full">
                    <thead className="sticky top-0 bg-[#F8FAFC] border-b border-[#E2E8F0]">
                      <tr>
                        <th className="text-left p-4 text-[12px] font-semibold text-[#64748B] uppercase tracking-wide">Product</th>
                        <th className="text-left p-4 text-[12px] font-semibold text-[#64748B] uppercase tracking-wide">Category</th>
                        <th className="text-left p-4 text-[12px] font-semibold text-[#64748B] uppercase tracking-wide">Variants</th>
                        <th className="text-left p-4 text-[12px] font-semibold text-[#64748B] uppercase tracking-wide">Inventory</th>
                        <th className="text-right p-4 text-[12px] font-semibold text-[#64748B] uppercase tracking-wide">Points</th>
                        <th className="text-center p-4 text-[12px] font-semibold text-[#64748B] uppercase tracking-wide">Visibility</th>
                      </tr>
                    </thead>
                    <tbody>
                      {[
                        { name: 'Premium Leather Wallet', brand: 'Hidesign', category: 'Fashion', variants: '3 colors', inventory: 234, points: 2800, visible: true },
                        { name: 'Stainless Steel Watch', brand: 'Titan', category: 'Fashion', variants: '2 colors × 2 sizes', inventory: 45, points: 4200, visible: true },
                        { name: 'Bluetooth Speaker', brand: 'boAt', category: 'Electronics', variants: '3 colors', inventory: 0, points: 3500, visible: false },
                        { name: 'Yoga Mat Premium', brand: 'Boldfit', category: 'Sports', variants: '2 colors', inventory: 156, points: 1800, visible: true }
                      ].map((product, idx) => (
                        <tr key={idx} className="border-b border-[#E2E8F0] hover:bg-[#F8FAFC]">
                          <td className="p-4">
                            <div className="font-medium text-[14px] text-[#334155]">{product.name}</div>
                            <div className="text-[12px] text-[#64748B]">{product.brand}</div>
                          </td>
                          <td className="p-4">
                            <span className="px-2 py-1 bg-[#FEF3C7] text-[#EA580C] text-[11px] rounded">{product.category}</span>
                          </td>
                          <td className="p-4 text-[13px] text-[#64748B]">{product.variants}</td>
                          <td className="p-4">
                            {product.inventory > 50 ? (
                              <span className="px-2 py-1 bg-[#D1FAE5] text-[#059669] text-[11px] rounded font-semibold">In Stock ({product.inventory})</span>
                            ) : product.inventory > 0 ? (
                              <span className="px-2 py-1 bg-[#FEF3C7] text-[#D97706] text-[11px] rounded font-semibold">Low ({product.inventory})</span>
                            ) : (
                              <span className="px-2 py-1 bg-[#FEE2E2] text-[#DC2626] text-[11px] rounded font-semibold">Out of Stock</span>
                            )}
                          </td>
                          <td className="p-4 text-right text-[14px] font-mono text-[#334155]">{product.points.toLocaleString()}</td>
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
                    Showing <span className="font-semibold text-[#334155]">4</span> of <span className="font-semibold text-[#334155]">1,240</span> products
                  </div>
                  <div className="flex items-center gap-2">
                    <button className="h-[32px] px-3 border border-[#E2E8F0] rounded text-[14px] text-[#334155] hover:bg-[#F8FAFC]">
                      Previous
                    </button>
                    <button className="h-[32px] w-[32px] bg-[#EA580C] text-white rounded">1</button>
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
