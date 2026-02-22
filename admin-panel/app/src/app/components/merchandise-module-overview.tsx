import { useState } from 'react';
import { Search, Filter, Plus, TrendingUp, TrendingDown, ShoppingBag, Package, Truck, AlertTriangle } from 'lucide-react';

export function MerchandiseModuleOverview() {
  return (
    <div className="flex-1 overflow-auto">
      {/* Page Header */}
      <div className="bg-white border-b border-[#E2E8F0] px-8 py-6">
        <div className="flex items-center justify-between mb-2">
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
            <button className="h-[40px] px-4 border border-[#E2E8F0] bg-white text-[#334155] rounded-md hover:bg-[#F8FAFC] transition-colors flex items-center gap-2">
              <Plus className="w-4 h-4" />
              Add Product
            </button>
            <button className="h-[40px] px-4 bg-[#EA580C] text-white rounded-md hover:bg-[#EA580C]/90 transition-colors">
              View Product Library →
            </button>
          </div>
        </div>
      </div>

      <div className="p-8">
        {/* Stats Bar */}
        <div className="grid grid-cols-4 gap-6 mb-8">
          <div className="bg-white rounded-lg border border-[#E2E8F0] p-6" style={{ boxShadow: '0 1px 3px rgba(0,0,0,0.08), 0 1px 2px rgba(0,0,0,0.04)' }}>
            <div className="text-[12px] font-semibold text-[#64748B] uppercase tracking-wide mb-2">Active Products</div>
            <div className="text-[32px] font-[800] text-[#0F172A] mb-1">1,240</div>
            <div className="flex items-center gap-1 text-[13px] text-[#059669]">
              <TrendingUp className="w-4 h-4" />
              <span>48 added this month</span>
            </div>
          </div>

          <div className="bg-white rounded-lg border border-[#E2E8F0] p-6" style={{ boxShadow: '0 1px 3px rgba(0,0,0,0.08), 0 1px 2px rgba(0,0,0,0.04)' }}>
            <div className="text-[12px] font-semibold text-[#64748B] uppercase tracking-wide mb-2">Vendors Online</div>
            <div className="text-[32px] font-[800] text-[#0F172A] mb-1">2 / 3</div>
            <div className="flex items-center gap-1 text-[13px] text-[#059669]">
              <span>All UP</span>
            </div>
          </div>

          <div className="bg-white rounded-lg border border-[#E2E8F0] p-6" style={{ boxShadow: '0 1px 3px rgba(0,0,0,0.08), 0 1px 2px rgba(0,0,0,0.04)' }}>
            <div className="text-[12px] font-semibold text-[#64748B] uppercase tracking-wide mb-2">Orders Today</div>
            <div className="text-[32px] font-[800] text-[#0F172A] mb-1">189</div>
            <div className="flex items-center gap-1 text-[13px] text-[#059669]">
              <TrendingUp className="w-4 h-4" />
              <span>↑ 5% vs yesterday</span>
            </div>
          </div>

          <div className="bg-white rounded-lg border border-[#E2E8F0] p-6" style={{ boxShadow: '0 1px 3px rgba(0,0,0,0.08), 0 1px 2px rgba(0,0,0,0.04)' }}>
            <div className="text-[12px] font-semibold text-[#64748B] uppercase tracking-wide mb-2">Avg Order Value</div>
            <div className="text-[32px] font-[800] text-[#0F172A] mb-1">4,200</div>
            <div className="flex items-center gap-1 text-[13px] text-[#64748B]">
              <span>points</span>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-[1fr_420px] gap-6">
          {/* LEFT PANEL: Product Library Preview */}
          <div className="space-y-6">
            <div className="bg-white rounded-lg border border-[#E2E8F0]" style={{ boxShadow: '0 1px 3px rgba(0,0,0,0.08), 0 1px 2px rgba(0,0,0,0.04)' }}>
              <div className="p-6 border-b border-[#E2E8F0]">
                <div className="flex items-center justify-between">
                  <h2 className="text-[18px] font-semibold text-[#334155]">Recent Products</h2>
                  <button className="text-[13px] text-[#EA580C] hover:text-[#EA580C]/80 font-medium">View All →</button>
                </div>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-[#E2E8F0] bg-[#F8FAFC]">
                      <th className="text-left p-4 text-[12px] font-semibold text-[#64748B] uppercase tracking-wide">Product</th>
                      <th className="text-left p-4 text-[12px] font-semibold text-[#64748B] uppercase tracking-wide">Variants</th>
                      <th className="text-left p-4 text-[12px] font-semibold text-[#64748B] uppercase tracking-wide">Inventory</th>
                      <th className="text-left p-4 text-[12px] font-semibold text-[#64748B] uppercase tracking-wide">Shipping</th>
                      <th className="text-right p-4 text-[12px] font-semibold text-[#64748B] uppercase tracking-wide">Points</th>
                      <th className="text-left p-4 text-[12px] font-semibold text-[#64748B] uppercase tracking-wide">Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    {[
                      { name: 'Premium Leather Wallet', brand: 'Hidesign', variants: '3 colors', inventory: 234, inventoryStatus: 'good', shipping: 'PAN India', points: 2800, status: 'PUBLISHED' },
                      { name: 'Stainless Steel Watch', brand: 'Titan', variants: '2 colors × 2 sizes', inventory: 45, inventoryStatus: 'low', shipping: 'PAN India', points: 4200, status: 'PUBLISHED' },
                      { name: 'Cotton T-Shirt Set', brand: 'Van Heusen', variants: '4 colors × 4 sizes', inventory: 8, inventoryStatus: 'critical', shipping: '12 states', points: 1800, status: 'PUBLISHED' },
                      { name: 'Bluetooth Speaker', brand: 'boAt', variants: '3 colors', inventory: 0, inventoryStatus: 'out', shipping: 'PAN India', points: 3500, status: 'OUT_OF_STOCK' },
                    ].map((row, idx) => (
                      <tr key={idx} className="border-b border-[#E2E8F0] hover:bg-[#F8FAFC] transition-colors" style={{ height: '44px' }}>
                        <td className="p-4">
                          <div>
                            <div className="font-medium text-[14px] text-[#334155]">{row.name}</div>
                            <div className="text-[12px] text-[#64748B]">{row.brand}</div>
                          </div>
                        </td>
                        <td className="p-4">
                          <span className="text-[13px] text-[#64748B]">{row.variants}</span>
                        </td>
                        <td className="p-4">
                          {row.inventoryStatus === 'good' && (
                            <div className="flex items-center gap-2">
                              <span className="text-[14px] font-semibold text-[#334155]">{row.inventory}</span>
                              <span className="px-2 py-0.5 bg-[#D1FAE5] text-[#059669] text-[11px] rounded font-semibold">In Stock</span>
                            </div>
                          )}
                          {row.inventoryStatus === 'low' && (
                            <div className="flex items-center gap-2">
                              <span className="text-[14px] font-semibold text-[#334155]">{row.inventory}</span>
                              <span className="px-2 py-0.5 bg-[#FEF3C7] text-[#D97706] text-[11px] rounded font-semibold">Low</span>
                            </div>
                          )}
                          {row.inventoryStatus === 'critical' && (
                            <div className="flex items-center gap-2">
                              <span className="text-[14px] font-semibold text-[#DC2626]">{row.inventory}</span>
                              <span className="px-2 py-0.5 bg-[#FEE2E2] text-[#DC2626] text-[11px] rounded font-semibold">Critical</span>
                            </div>
                          )}
                          {row.inventoryStatus === 'out' && (
                            <span className="px-2 py-0.5 bg-[#FEE2E2] text-[#DC2626] text-[11px] rounded font-semibold">Out of Stock</span>
                          )}
                        </td>
                        <td className="p-4">
                          <span className="text-[13px] text-[#64748B]">{row.shipping}</span>
                        </td>
                        <td className="p-4 text-right">
                          <span className="text-[14px] font-mono text-[#334155]">{row.points.toLocaleString()}</span>
                        </td>
                        <td className="p-4">
                          {row.status === 'PUBLISHED' ? (
                            <span className="px-2 py-1 bg-[#DBEAFE] text-[#1A56DB] text-[11px] rounded font-semibold">PUBLISHED</span>
                          ) : (
                            <span className="px-2 py-1 bg-[#FEE2E2] text-[#DC2626] text-[11px] rounded font-semibold">OUT OF STOCK</span>
                          )}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Inventory Alerts */}
            <div className="bg-white rounded-lg border border-[#E2E8F0] p-6" style={{ boxShadow: '0 1px 3px rgba(0,0,0,0.08), 0 1px 2px rgba(0,0,0,0.04)' }}>
              <h3 className="text-[18px] font-semibold text-[#334155] mb-4">Inventory Alerts</h3>
              
              <div className="space-y-3">
                <div className="bg-[#FEE2E2] border border-[#DC2626]/20 rounded-lg p-4">
                  <div className="flex items-start gap-3">
                    <AlertTriangle className="w-5 h-5 text-[#DC2626] flex-shrink-0 mt-0.5" />
                    <div className="flex-1">
                      <div className="text-[14px] font-semibold text-[#334155] mb-1">
                        12 products out of stock
                      </div>
                      <div className="text-[13px] text-[#64748B] mb-2">
                        Will be hidden from marketplace until restocked
                      </div>
                      <button className="text-[13px] text-[#DC2626] hover:underline font-medium">
                        View products →
                      </button>
                    </div>
                  </div>
                </div>

                <div className="bg-[#FEF3C7] border border-[#D97706]/20 rounded-lg p-4">
                  <div className="flex items-start gap-3">
                    <Package className="w-5 h-5 text-[#D97706] flex-shrink-0 mt-0.5" />
                    <div className="flex-1">
                      <div className="text-[14px] font-semibold text-[#334155] mb-1">
                        34 products below restock threshold
                      </div>
                      <div className="text-[13px] text-[#64748B] mb-2">
                        Consider reordering from vendor
                      </div>
                      <button className="text-[13px] text-[#D97706] hover:underline font-medium">
                        Review inventory →
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* RIGHT PANEL: Fulfillment Status */}
          <div className="space-y-6">
            <div className="bg-white rounded-lg border border-[#E2E8F0] p-6" style={{ boxShadow: '0 1px 3px rgba(0,0,0,0.08), 0 1px 2px rgba(0,0,0,0.04)' }}>
              <h3 className="text-[18px] font-semibold text-[#334155] mb-4">Fulfillment Pipeline</h3>
              
              {/* Funnel Visualization */}
              <div className="space-y-3 mb-6">
                <div className="relative">
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-[13px] font-medium text-[#334155]">Pending</span>
                    <span className="text-[14px] font-bold text-[#334155]">23</span>
                  </div>
                  <div className="h-3 bg-[#EFF6FF] rounded-full overflow-hidden">
                    <div className="h-full bg-[#1A56DB]" style={{ width: '100%' }} />
                  </div>
                </div>

                <div className="relative">
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-[13px] font-medium text-[#334155]">Picked</span>
                    <span className="text-[14px] font-bold text-[#334155]">18</span>
                  </div>
                  <div className="h-3 bg-[#EFF6FF] rounded-full overflow-hidden">
                    <div className="h-full bg-[#1A56DB]" style={{ width: '78%' }} />
                  </div>
                </div>

                <div className="relative">
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-[13px] font-medium text-[#334155]">Shipped</span>
                    <span className="text-[14px] font-bold text-[#334155]">56</span>
                  </div>
                  <div className="h-3 bg-[#EFF6FF] rounded-full overflow-hidden">
                    <div className="h-full bg-[#0D9488]" style={{ width: '58%' }} />
                  </div>
                </div>

                <div className="relative">
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-[13px] font-medium text-[#334155]">Delivered</span>
                    <span className="text-[14px] font-bold text-[#334155]">142</span>
                  </div>
                  <div className="h-3 bg-[#EFF6FF] rounded-full overflow-hidden">
                    <div className="h-full bg-[#059669]" style={{ width: '42%' }} />
                  </div>
                </div>
              </div>

              <div className="bg-[#F8FAFC] rounded-lg p-4">
                <div className="text-[13px] text-[#64748B] mb-1">Avg. Delivery Time</div>
                <div className="text-[24px] font-bold text-[#0F172A]">4.2 days</div>
                <div className="text-[12px] text-[#059669]">↓ 0.3 days vs last month</div>
              </div>
            </div>

            {/* Vendor Performance */}
            <div className="bg-white rounded-lg border border-[#E2E8F0] p-6" style={{ boxShadow: '0 1px 3px rgba(0,0,0,0.08), 0 1px 2px rgba(0,0,0,0.04)' }}>
              <h3 className="text-[18px] font-semibold text-[#334155] mb-4">Fulfillment Vendors</h3>
              
              <div className="space-y-4">
                {[
                  { vendor: 'WarehouseX', products: 847, status: 'UP', onTime: 97.8, avgTime: '3.8 days' },
                  { vendor: 'ShipNow Logistics', products: 393, status: 'UP', onTime: 94.2, avgTime: '4.5 days' },
                ].map((item, idx) => (
                  <div key={idx} className="border border-[#E2E8F0] rounded-lg p-4">
                    <div className="flex items-center justify-between mb-3">
                      <div className="flex items-center gap-2">
                        <div className="w-2 h-2 rounded-full bg-[#059669] animate-pulse" />
                        <span className="font-medium text-[14px] text-[#334155]">{item.vendor}</span>
                      </div>
                      <span className="text-[12px] text-[#64748B]">{item.products} products</span>
                    </div>
                    
                    <div className="grid grid-cols-2 gap-3">
                      <div>
                        <div className="text-[11px] text-[#64748B] mb-1">On-time Rate</div>
                        <div className="text-[18px] font-bold text-[#059669]">{item.onTime}%</div>
                      </div>
                      <div>
                        <div className="text-[11px] text-[#64748B] mb-1">Avg. Time</div>
                        <div className="text-[18px] font-bold text-[#334155]">{item.avgTime}</div>
                      </div>
                    </div>
                  </div>
                ))}

                <button className="w-full h-[36px] border border-[#E2E8F0] rounded-md text-[14px] text-[#334155] hover:bg-[#F8FAFC] font-medium">
                  Manage Vendors
                </button>
              </div>
            </div>

            {/* Shipping Zones */}
            <div className="bg-white rounded-lg border border-[#E2E8F0] p-6" style={{ boxShadow: '0 1px 3px rgba(0,0,0,0.08), 0 1px 2px rgba(0,0,0,0.04)' }}>
              <h3 className="text-[18px] font-semibold text-[#334155] mb-4">Shipping Coverage</h3>
              
              <div className="space-y-3">
                <div className="bg-[#D1FAE5] border border-[#059669]/20 rounded p-3">
                  <div className="flex items-center justify-between">
                    <div>
                      <div className="text-[13px] font-semibold text-[#334155]">PAN India</div>
                      <div className="text-[12px] text-[#64748B]">All pincodes</div>
                    </div>
                    <Truck className="w-5 h-5 text-[#059669]" />
                  </div>
                </div>

                <div className="text-[13px] text-[#64748B]">
                  <span className="font-semibold text-[#334155]">847 products</span> available nationwide
                </div>
                <div className="text-[13px] text-[#64748B]">
                  <span className="font-semibold text-[#334155]">393 products</span> in select zones
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
