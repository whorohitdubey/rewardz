import { useState } from 'react';
import { X, Check, AlertTriangle, Search } from 'lucide-react';
import { Switch } from './ui/switch';

interface Variant {
  id: string;
  size: string;
  color: string;
  material: string;
  sku: string;
  inventory: number;
  visible: boolean;
  price: number;
}

export function MerchandiseVariantManager({ productName, onClose }: { productName: string; onClose: () => void }) {
  const [variants, setVariants] = useState<Variant[]>([
    { id: '1', size: 'S', color: 'Black', material: 'Cotton', sku: 'TSHIRT-S-BLK-COT', inventory: 45, visible: true, price: 499 },
    { id: '2', size: 'S', color: 'White', material: 'Cotton', sku: 'TSHIRT-S-WHT-COT', inventory: 32, visible: true, price: 499 },
    { id: '3', size: 'M', color: 'Black', material: 'Cotton', sku: 'TSHIRT-M-BLK-COT', inventory: 67, visible: true, price: 499 },
    { id: '4', size: 'M', color: 'White', material: 'Cotton', sku: 'TSHIRT-M-WHT-COT', inventory: 0, visible: false, price: 499 },
    { id: '5', size: 'M', color: 'Navy', material: 'Cotton', sku: 'TSHIRT-M-NAV-COT', inventory: 23, visible: true, price: 499 },
    { id: '6', size: 'L', color: 'Black', material: 'Cotton', sku: 'TSHIRT-L-BLK-COT', inventory: 89, visible: true, price: 499 },
    { id: '7', size: 'L', color: 'White', material: 'Cotton', sku: 'TSHIRT-L-WHT-COT', inventory: 12, visible: true, price: 499 },
    { id: '8', size: 'L', color: 'Navy', material: 'Cotton', sku: 'TSHIRT-L-NAV-COT', inventory: 0, visible: false, price: 499 },
    { id: '9', size: 'XL', color: 'Black', material: 'Cotton', sku: 'TSHIRT-XL-BLK-COT', inventory: 54, visible: true, price: 549 },
    { id: '10', size: 'XL', color: 'White', material: 'Cotton', sku: 'TSHIRT-XL-WHT-COT', inventory: 0, visible: false, price: 549 }
  ]);

  const [selectedVariants, setSelectedVariants] = useState<Set<string>>(new Set());

  const sizes = ['S', 'M', 'L', 'XL'];
  const colors = ['Black', 'White', 'Navy'];

  const handleToggleVisibility = (id: string) => {
    setVariants(prev => prev.map(v => 
      v.id === id ? { ...v, visible: !v.visible } : v
    ));
  };

  const handleBulkAction = (action: 'hideOutOfStock' | 'showAll' | 'hideAll') => {
    setVariants(prev => prev.map(v => {
      if (action === 'hideOutOfStock' && v.inventory === 0) {
        return { ...v, visible: false };
      }
      if (action === 'showAll') {
        return { ...v, visible: true };
      }
      if (action === 'hideAll') {
        return { ...v, visible: false };
      }
      return v;
    }));
  };

  const handleToggleSelect = (id: string) => {
    const newSelection = new Set(selectedVariants);
    if (newSelection.has(id)) {
      newSelection.delete(id);
    } else {
      newSelection.add(id);
    }
    setSelectedVariants(newSelection);
  };

  const outOfStockCount = variants.filter(v => v.inventory === 0).length;

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-8">
      <div className="bg-white rounded-lg w-full max-w-6xl max-h-[90vh] overflow-hidden flex flex-col">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-[#E2E8F0]">
          <div>
            <h2 className="text-xl font-bold text-[#1E293B]">Manage Variants</h2>
            <p className="text-sm text-[#475569] mt-1">
              {productName} · {variants.length} total variants · {outOfStockCount} out of stock
            </p>
          </div>
          <button 
            onClick={onClose}
            className="text-[#94A3B8] hover:text-[#1E293B] transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Toolbar */}
        <div className="p-4 border-b border-[#E2E8F0] bg-[#F8FAFC] flex items-center justify-between">
          <div className="flex items-center gap-2">
            <button
              onClick={() => handleBulkAction('hideOutOfStock')}
              className="px-3 py-1.5 text-sm border border-[#E2E8F0] bg-white rounded hover:bg-[#F8FAFC] transition-colors"
            >
              Hide All Out-of-Stock
            </button>
            <button
              onClick={() => handleBulkAction('showAll')}
              className="px-3 py-1.5 text-sm border border-[#E2E8F0] bg-white rounded hover:bg-[#F8FAFC] transition-colors"
            >
              Show All
            </button>
            <button
              onClick={() => handleBulkAction('hideAll')}
              className="px-3 py-1.5 text-sm border border-[#E2E8F0] bg-white rounded hover:bg-[#F8FAFC] transition-colors"
            >
              Hide All
            </button>
          </div>

          <div className="flex items-center gap-2">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-[#94A3B8]" />
              <input
                type="text"
                placeholder="Search variants..."
                className="pl-10 pr-4 py-1.5 border border-[#E2E8F0] rounded text-sm w-64"
              />
            </div>
          </div>
        </div>

        {/* Legend */}
        <div className="p-4 bg-[#F8FAFC] border-b border-[#E2E8F0] flex items-center gap-6 text-xs">
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 bg-[#1A56DB]/10 border border-[#1A56DB]"></div>
            <span className="text-[#475569]">Catalog Data (Base Product Info)</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 bg-[#7C3AED]/10 border border-[#7C3AED]"></div>
            <span className="text-[#475569]">Fulfillment Data (Inventory & SKU)</span>
          </div>
        </div>

        {/* Variant Matrix */}
        <div className="flex-1 overflow-auto">
          <table className="w-full">
            <thead className="sticky top-0 bg-white border-b border-[#E2E8F0] z-10">
              <tr>
                <th className="py-3 px-4 text-left text-xs font-semibold text-[#475569] uppercase tracking-wider bg-[#F8FAFC]">
                  <input
                    type="checkbox"
                    onChange={(e) => {
                      if (e.target.checked) {
                        setSelectedVariants(new Set(variants.map(v => v.id)));
                      } else {
                        setSelectedVariants(new Set());
                      }
                    }}
                    className="w-4 h-4"
                  />
                </th>
                <th className="py-3 px-4 text-left text-xs font-semibold text-[#475569] uppercase tracking-wider bg-[#1A56DB]/5 border-l-2 border-[#1A56DB]">
                  Size
                </th>
                <th className="py-3 px-4 text-left text-xs font-semibold text-[#475569] uppercase tracking-wider bg-[#1A56DB]/5">
                  Color
                </th>
                <th className="py-3 px-4 text-left text-xs font-semibold text-[#475569] uppercase tracking-wider bg-[#1A56DB]/5">
                  Material
                </th>
                <th className="py-3 px-4 text-right text-xs font-semibold text-[#475569] uppercase tracking-wider bg-[#1A56DB]/5">
                  Price
                </th>
                <th className="py-3 px-4 text-left text-xs font-semibold text-[#475569] uppercase tracking-wider bg-[#7C3AED]/5 border-l-2 border-[#7C3AED]">
                  Vendor SKU
                </th>
                <th className="py-3 px-4 text-right text-xs font-semibold text-[#475569] uppercase tracking-wider bg-[#7C3AED]/5">
                  Inventory
                </th>
                <th className="py-3 px-4 text-center text-xs font-semibold text-[#475569] uppercase tracking-wider bg-[#7C3AED]/5">
                  Status
                </th>
                <th className="py-3 px-4 text-center text-xs font-semibold text-[#475569] uppercase tracking-wider bg-[#F8FAFC]">
                  Visible
                </th>
              </tr>
            </thead>
            <tbody>
              {variants.map((variant) => {
                const isOutOfStock = variant.inventory === 0;
                const rowBg = isOutOfStock ? 'bg-[#DC2626]/5' : '';

                return (
                  <tr 
                    key={variant.id} 
                    className={`border-b border-[#E2E8F0] hover:bg-[#F8FAFC] ${rowBg}`}
                  >
                    <td className="py-3 px-4">
                      <input
                        type="checkbox"
                        checked={selectedVariants.has(variant.id)}
                        onChange={() => handleToggleSelect(variant.id)}
                        className="w-4 h-4"
                      />
                    </td>
                    <td className="py-3 px-4 bg-[#1A56DB]/5">
                      <span className="text-sm font-medium text-[#1E293B]">{variant.size}</span>
                    </td>
                    <td className="py-3 px-4 bg-[#1A56DB]/5">
                      <div className="flex items-center gap-2">
                        <div 
                          className="w-4 h-4 rounded border border-[#E2E8F0]"
                          style={{ 
                            backgroundColor: variant.color.toLowerCase() === 'white' ? '#FFFFFF' : 
                                           variant.color.toLowerCase() === 'black' ? '#000000' : 
                                           variant.color.toLowerCase() === 'navy' ? '#1e3a8a' : '#ccc'
                          }}
                        />
                        <span className="text-sm text-[#475569]">{variant.color}</span>
                      </div>
                    </td>
                    <td className="py-3 px-4 bg-[#1A56DB]/5">
                      <span className="text-sm text-[#475569]">{variant.material}</span>
                    </td>
                    <td className="py-3 px-4 text-right bg-[#1A56DB]/5">
                      <span className="text-sm font-mono text-[#1E293B]">₹{variant.price}</span>
                    </td>
                    <td className="py-3 px-4 bg-[#7C3AED]/5">
                      <input
                        type="text"
                        value={variant.sku}
                        onChange={(e) => {
                          setVariants(prev => prev.map(v => 
                            v.id === variant.id ? { ...v, sku: e.target.value } : v
                          ));
                        }}
                        className="w-full px-2 py-1 text-sm font-mono border border-[#E2E8F0] rounded focus:outline-none focus:ring-2 focus:ring-[#7C3AED]"
                      />
                    </td>
                    <td className="py-3 px-4 text-right bg-[#7C3AED]/5">
                      <div className="flex items-center justify-end gap-2">
                        <input
                          type="number"
                          value={variant.inventory}
                          onChange={(e) => {
                            setVariants(prev => prev.map(v => 
                              v.id === variant.id ? { ...v, inventory: Number(e.target.value) } : v
                            ));
                          }}
                          className="w-20 px-2 py-1 text-sm font-mono text-right border border-[#E2E8F0] rounded focus:outline-none focus:ring-2 focus:ring-[#7C3AED]"
                        />
                        {isOutOfStock && (
                          <AlertTriangle className="w-4 h-4 text-[#DC2626]" />
                        )}
                      </div>
                    </td>
                    <td className="py-3 px-4 text-center bg-[#7C3AED]/5">
                      {isOutOfStock ? (
                        <span className="inline-block px-2 py-1 bg-[#DC2626]/10 text-[#DC2626] text-xs rounded border border-[#DC2626]/20">
                          Out of Stock
                        </span>
                      ) : variant.inventory < 20 ? (
                        <span className="inline-block px-2 py-1 bg-[#D97706]/10 text-[#D97706] text-xs rounded border border-[#D97706]/20">
                          Low Stock
                        </span>
                      ) : (
                        <span className="inline-block px-2 py-1 bg-[#059669]/10 text-[#059669] text-xs rounded border border-[#059669]/20">
                          In Stock
                        </span>
                      )}
                    </td>
                    <td className="py-3 px-4 text-center">
                      <Switch 
                        checked={variant.visible}
                        onCheckedChange={() => handleToggleVisibility(variant.id)}
                      />
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

        {/* Footer */}
        <div className="border-t border-[#E2E8F0] p-6 flex items-center justify-between bg-[#F8FAFC]">
          <div className="text-sm text-[#475569]">
            {selectedVariants.size > 0 && (
              <span>{selectedVariants.size} variants selected</span>
            )}
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={onClose}
              className="px-4 py-2 text-[#475569] hover:text-[#1E293B] transition-colors"
            >
              Cancel
            </button>
            <button
              className="px-4 py-2 border border-[#E2E8F0] text-[#475569] bg-white rounded hover:bg-[#F8FAFC] transition-colors"
            >
              Save as Draft
            </button>
            <button
              className="px-4 py-2 bg-[#1A56DB] text-white rounded hover:bg-[#1A56DB]/90 transition-colors"
            >
              Publish Changes
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
