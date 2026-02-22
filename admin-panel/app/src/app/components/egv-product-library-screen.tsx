import { useState } from 'react';
import { Search, Upload, MoreVertical, Copy, Check } from 'lucide-react';
import { products, vendors, type Product } from '../data/mock-data';
import { StockStatusChip, StatusChip } from './ops-status-chip';

export function EGVProductLibrary() {
  const [selectedVendor, setSelectedVendor] = useState<string>('all');
  const [selectedProducts, setSelectedProducts] = useState<Set<string>>(new Set());
  const [copiedSku, setCopiedSku] = useState<string | null>(null);

  const vendorTabs = [
    { id: 'all', name: 'All', count: products.length },
    { id: 'woohoo', name: 'Woohoo', count: 2 },
    { id: 'qwikcilver', name: 'QwikCilver', count: 2 },
    { id: 'xoxoday', name: 'Xoxoday', count: 1 }
  ];

  const handleSelectAll = (checked: boolean) => {
    if (checked) {
      setSelectedProducts(new Set(products.map(p => p.id)));
    } else {
      setSelectedProducts(new Set());
    }
  };

  const handleSelectProduct = (productId: string, checked: boolean) => {
    const newSelection = new Set(selectedProducts);
    if (checked) {
      newSelection.add(productId);
    } else {
      newSelection.delete(productId);
    }
    setSelectedProducts(newSelection);
  };

  const handleCopySku = (sku: string) => {
    navigator.clipboard.writeText(sku);
    setCopiedSku(sku);
    setTimeout(() => setCopiedSku(null), 2000);
  };

  const getMarginColor = (margin: number) => {
    if (margin >= 10) return 'text-[#059669]';
    if (margin >= 5) return 'text-[#D97706]';
    return 'text-[#DC2626]';
  };

  return (
    <div className="flex-1 bg-[#F8FAFC] overflow-auto">
      <div className="p-8">
        {/* Header */}
        <div className="mb-6">
          <h1 className="text-2xl font-bold text-[#1E293B]">Vendor Product Library</h1>
          <p className="text-sm text-[#94A3B8] mt-1">Review and publish vendor products to marketplaces</p>
        </div>

        {/* Filter Bar */}
        <div className="bg-white rounded-lg p-6 shadow-sm border border-[#E2E8F0] mb-6">
          {/* Vendor Tabs */}
          <div className="flex items-center gap-2 mb-4 border-b border-[#E2E8F0]">
            {vendorTabs.map(tab => (
              <button
                key={tab.id}
                onClick={() => setSelectedVendor(tab.id)}
                className={`
                  px-4 py-2 text-sm font-medium transition-colors relative
                  ${selectedVendor === tab.id 
                    ? 'text-[#1A56DB] border-b-2 border-[#1A56DB]' 
                    : 'text-[#475569] hover:text-[#1E293B]'
                  }
                `}
              >
                {tab.name}
                <span className="ml-2 text-xs bg-[#F8FAFC] px-2 py-0.5 rounded-full">
                  {tab.count}
                </span>
              </button>
            ))}
          </div>

          {/* Search and Filters */}
          <div className="flex items-center gap-4">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-[#94A3B8]" />
              <input
                type="text"
                placeholder="Search by brand, SKU, category..."
                className="w-full pl-10 pr-4 py-2 border border-[#E2E8F0] rounded text-sm focus:outline-none focus:ring-2 focus:ring-[#1A56DB]"
              />
            </div>

            <select className="px-4 py-2 border border-[#E2E8F0] rounded text-sm focus:outline-none focus:ring-2 focus:ring-[#1A56DB]">
              <option>All Categories</option>
              <option>E-Commerce</option>
              <option>Food & Beverage</option>
              <option>Fashion</option>
            </select>

            <select className="px-4 py-2 border border-[#E2E8F0] rounded text-sm focus:outline-none focus:ring-2 focus:ring-[#1A56DB]">
              <option>All Status</option>
              <option>Published</option>
              <option>Unpublished</option>
              <option>Inactive</option>
            </select>

            <select className="px-4 py-2 border border-[#E2E8F0] rounded text-sm focus:outline-none focus:ring-2 focus:ring-[#1A56DB]">
              <option>All Stock</option>
              <option>In Stock</option>
              <option>Low Stock</option>
              <option>Out of Stock</option>
            </select>

            <select className="px-4 py-2 border border-[#E2E8F0] rounded text-sm focus:outline-none focus:ring-2 focus:ring-[#1A56DB]">
              <option>Sort by Margin % ↓</option>
              <option>Sort by Cost Price</option>
              <option>Sort by Brand Name</option>
            </select>

            <button className="px-4 py-2 border border-[#1A56DB] text-[#1A56DB] rounded text-sm hover:bg-[#1A56DB]/5 transition-colors flex items-center gap-2">
              <Upload className="w-4 h-4" />
              Upload CSV
            </button>
          </div>
        </div>

        {/* Product Table */}
        <div className="bg-white rounded-lg shadow-sm border border-[#E2E8F0]">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-[#E2E8F0] bg-[#F8FAFC]">
                  <th className="py-3 px-4 text-left">
                    <input
                      type="checkbox"
                      checked={selectedProducts.size === products.length}
                      onChange={(e) => handleSelectAll(e.target.checked)}
                      className="w-4 h-4 rounded border-[#E2E8F0]"
                    />
                  </th>
                  <th className="text-left py-3 px-4 text-xs font-semibold text-[#475569] uppercase tracking-wider">
                    Brand
                  </th>
                  <th className="text-left py-3 px-4 text-xs font-semibold text-[#475569] uppercase tracking-wider">
                    Category
                  </th>
                  <th className="text-left py-3 px-4 text-xs font-semibold text-[#475569] uppercase tracking-wider">
                    Denomination
                  </th>
                  <th className="text-right py-3 px-4 text-xs font-semibold text-[#475569] uppercase tracking-wider">
                    Cost Price
                  </th>
                  <th className="text-right py-3 px-4 text-xs font-semibold text-[#475569] uppercase tracking-wider">
                    Margin %
                  </th>
                  <th className="text-right py-3 px-4 text-xs font-semibold text-[#475569] uppercase tracking-wider">
                    Selling Price
                  </th>
                  <th className="text-left py-3 px-4 text-xs font-semibold text-[#475569] uppercase tracking-wider">
                    Vendor SKU
                  </th>
                  <th className="text-center py-3 px-4 text-xs font-semibold text-[#475569] uppercase tracking-wider">
                    Stock
                  </th>
                  <th className="text-left py-3 px-4 text-xs font-semibold text-[#475569] uppercase tracking-wider">
                    Visibility
                  </th>
                  <th className="text-center py-3 px-4 text-xs font-semibold text-[#475569] uppercase tracking-wider">
                    Status
                  </th>
                  <th className="py-3 px-4"></th>
                </tr>
              </thead>
              <tbody>
                {products.map(product => {
                  const isSelected = selectedProducts.has(product.id);
                  const rowBg = product.stock === 'OUT_OF_STOCK' ? 'bg-[#DC2626]/5' : '';
                  const leftBorder = product.status === 'UNPUBLISHED' ? 'border-l-4 border-[#D97706]' : '';

                  return (
                    <tr 
                      key={product.id} 
                      className={`border-b border-[#E2E8F0] hover:bg-[#F8FAFC] ${rowBg} ${leftBorder}`}
                    >
                      <td className="py-3 px-4">
                        <input
                          type="checkbox"
                          checked={isSelected}
                          onChange={(e) => handleSelectProduct(product.id, e.target.checked)}
                          className="w-4 h-4 rounded border-[#E2E8F0]"
                        />
                      </td>
                      <td className="py-3 px-4">
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 rounded bg-gradient-to-br from-[#1A56DB] to-[#7C3AED] flex items-center justify-center text-white text-xs font-bold">
                            {product.brand.substring(0, 2)}
                          </div>
                          <div>
                            <div className="text-sm font-medium text-[#1E293B]">{product.brand}</div>
                            {product.isNew && (
                              <span className="text-xs bg-[#059669] text-white px-2 py-0.5 rounded">NEW</span>
                            )}
                          </div>
                        </div>
                      </td>
                      <td className="py-3 px-4">
                        <StatusChip variant="teal" label={product.category} size="sm" />
                      </td>
                      <td className="py-3 px-4">
                        <span className="text-sm text-[#475569]">{product.denominations}</span>
                      </td>
                      <td className="py-3 px-4 text-right">
                        <span className="text-sm text-[#1E293B] font-mono">₹{product.costPrice}</span>
                      </td>
                      <td className="py-3 px-4 text-right">
                        <span className={`text-sm font-mono font-bold ${getMarginColor(product.margin)}`}>
                          {product.margin}%
                        </span>
                      </td>
                      <td className="py-3 px-4 text-right">
                        <span className="text-sm text-[#1E293B] font-mono">{product.sellingPrice} pts</span>
                      </td>
                      <td className="py-3 px-4">
                        <div className="flex items-center gap-2">
                          <span className="text-sm text-[#94A3B8] font-mono">{product.vendorSku}</span>
                          <button
                            onClick={() => handleCopySku(product.vendorSku)}
                            className="text-[#94A3B8] hover:text-[#1A56DB] transition-colors"
                          >
                            {copiedSku === product.vendorSku ? (
                              <Check className="w-3 h-3 text-[#059669]" />
                            ) : (
                              <Copy className="w-3 h-3" />
                            )}
                          </button>
                        </div>
                      </td>
                      <td className="py-3 px-4">
                        <div className="flex justify-center">
                          <StockStatusChip status={product.stock} />
                        </div>
                      </td>
                      <td className="py-3 px-4">
                        {product.visibility.length > 0 ? (
                          <div className="text-sm text-[#475569]">
                            {product.visibility[0]}
                            {product.visibility.length > 1 && (
                              <span className="text-[#94A3B8]"> +{product.visibility.length - 1} more</span>
                            )}
                          </div>
                        ) : (
                          <span className="text-sm text-[#DC2626]">No entities</span>
                        )}
                      </td>
                      <td className="py-3 px-4">
                        <div className="flex justify-center">
                          <StatusChip 
                            variant={
                              product.status === 'PUBLISHED' ? 'success' : 
                              product.status === 'UNPUBLISHED' ? 'warning' : 
                              'gray'
                            } 
                            label={product.status} 
                            size="sm" 
                          />
                        </div>
                      </td>
                      <td className="py-3 px-4">
                        <button className="text-[#94A3B8] hover:text-[#1A56DB] transition-colors">
                          <MoreVertical className="w-4 h-4" />
                        </button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>

          {/* Pagination */}
          <div className="px-6 py-4 border-t border-[#E2E8F0] flex items-center justify-between">
            <span className="text-sm text-[#475569]">
              Showing 1–{products.length} of 847 products
            </span>
            <div className="flex items-center gap-2">
              <button className="px-3 py-1 border border-[#E2E8F0] rounded text-sm text-[#475569] hover:bg-[#F8FAFC] transition-colors">
                Previous
              </button>
              <button className="px-3 py-1 bg-[#1A56DB] text-white rounded text-sm">
                1
              </button>
              <button className="px-3 py-1 border border-[#E2E8F0] rounded text-sm text-[#475569] hover:bg-[#F8FAFC] transition-colors">
                2
              </button>
              <button className="px-3 py-1 border border-[#E2E8F0] rounded text-sm text-[#475569] hover:bg-[#F8FAFC] transition-colors">
                3
              </button>
              <button className="px-3 py-1 border border-[#E2E8F0] rounded text-sm text-[#475569] hover:bg-[#F8FAFC] transition-colors">
                Next
              </button>
            </div>
          </div>
        </div>

        {/* Bulk Action Bar */}
        {selectedProducts.size > 0 && (
          <div className="fixed bottom-8 left-1/2 transform -translate-x-1/2 bg-[#1E293B] text-white rounded-lg shadow-2xl px-6 py-4 flex items-center gap-4 animate-in slide-in-from-bottom">
            <span className="text-sm font-medium">
              {selectedProducts.size} products selected
            </span>
            <div className="h-6 w-px bg-white/20" />
            <button className="px-4 py-2 bg-[#1A56DB] rounded text-sm hover:bg-[#1A56DB]/90 transition-colors">
              Assign to Entities
            </button>
            <button className="px-4 py-2 bg-[#059669] rounded text-sm hover:bg-[#059669]/90 transition-colors">
              Publish Selected
            </button>
            <button className="px-4 py-2 bg-[#DC2626] rounded text-sm hover:bg-[#DC2626]/90 transition-colors">
              Deactivate
            </button>
            <button 
              onClick={() => setSelectedProducts(new Set())}
              className="px-4 py-2 text-white/70 hover:text-white text-sm transition-colors"
            >
              Clear selection
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
