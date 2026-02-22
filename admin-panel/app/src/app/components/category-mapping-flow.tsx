import { useState } from 'react';
import { ChevronRight, Plus, Check, X, Clock, FolderTree, Tag, Package, ArrowRight, AlertCircle } from 'lucide-react';

export function CategoryMappingFlow() {
  const [currentStep, setCurrentStep] = useState<number | null>(null);

  return (
    <div className="flex-1 overflow-auto bg-[#F8FAFC]">
      {/* Page Header */}
      <div className="bg-white border-b border-[#E2E8F0] px-8 py-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-[24px] font-bold text-[#0F172A]">Category Mapping Flow</h1>
            <p className="text-[14px] text-[#64748B] mt-1">Visual workflow for category creation, mapping, and publishing</p>
          </div>
          <button className="h-[40px] px-4 bg-[#1A56DB] text-white rounded-md hover:bg-[#2563EB] transition-colors flex items-center gap-2">
            <Plus className="w-4 h-4" />
            Start New Category
          </button>
        </div>
      </div>

      <div className="p-8">
        {/* Flow Diagram */}
        <div className="bg-white rounded-lg border border-[#E2E8F0] p-8 mb-6" style={{ boxShadow: '0 1px 3px rgba(0,0,0,0.08)' }}>
          <h2 className="text-[18px] font-semibold text-[#334155] mb-6">Category Mapping Workflow</h2>
          
          {/* Swimlanes */}
          <div className="space-y-6">
            {/* Swimlane Header */}
            <div className="grid grid-cols-[180px_1fr] gap-4">
              <div className="text-[12px] font-semibold text-[#64748B] uppercase tracking-wide">Actor</div>
              <div className="text-[12px] font-semibold text-[#64748B] uppercase tracking-wide">Process Flow</div>
            </div>

            {/* Swimlane 1: Ops Manager */}
            <div className="grid grid-cols-[180px_1fr] gap-4 border-t border-[#E2E8F0] pt-6">
              <div className="flex items-start gap-2">
                <div className="w-10 h-10 rounded-full bg-[#1A56DB]/10 flex items-center justify-center text-[#1A56DB] font-semibold">
                  OM
                </div>
                <div>
                  <div className="font-semibold text-[14px] text-[#334155]">Ops Manager</div>
                  <div className="text-[12px] text-[#64748B]">T2 / T3</div>
                </div>
              </div>
              
              <div className="flex items-center gap-3">
                {/* Step 1: Create Category */}
                <div 
                  className="flex-shrink-0 w-40 cursor-pointer"
                  onClick={() => setCurrentStep(1)}
                >
                  <div className={`
                    border-2 rounded-lg p-4 transition-all
                    ${currentStep === 1 ? 'border-[#1A56DB] bg-[#EFF6FF]' : 'border-[#E2E8F0] bg-white hover:border-[#1A56DB]/50'}
                  `}>
                    <div className="flex items-center gap-2 mb-2">
                      <FolderTree className="w-4 h-4 text-[#1A56DB]" />
                      <div className="text-[10px] font-semibold text-[#64748B] uppercase">Step 1</div>
                    </div>
                    <div className="text-[13px] font-semibold text-[#334155] mb-1">Create Category</div>
                    <div className="text-[11px] text-[#64748B]">Define name, icon, display order</div>
                  </div>
                </div>

                <ArrowRight className="w-5 h-5 text-[#94A3B8] flex-shrink-0" />

                {/* Step 2: Map Sub-categories */}
                <div 
                  className="flex-shrink-0 w-40 cursor-pointer"
                  onClick={() => setCurrentStep(2)}
                >
                  <div className={`
                    border-2 rounded-lg p-4 transition-all
                    ${currentStep === 2 ? 'border-[#1A56DB] bg-[#EFF6FF]' : 'border-[#E2E8F0] bg-white hover:border-[#1A56DB]/50'}
                  `}>
                    <div className="flex items-center gap-2 mb-2">
                      <Tag className="w-4 h-4 text-[#1A56DB]" />
                      <div className="text-[10px] font-semibold text-[#64748B] uppercase">Step 2</div>
                    </div>
                    <div className="text-[13px] font-semibold text-[#334155] mb-1">Map Sub-categories</div>
                    <div className="text-[11px] text-[#64748B]">Add vendor categories</div>
                  </div>
                </div>

                <ArrowRight className="w-5 h-5 text-[#94A3B8] flex-shrink-0" />

                {/* Step 3: Map Products/Modules */}
                <div 
                  className="flex-shrink-0 w-40 cursor-pointer"
                  onClick={() => setCurrentStep(3)}
                >
                  <div className={`
                    border-2 rounded-lg p-4 transition-all
                    ${currentStep === 3 ? 'border-[#1A56DB] bg-[#EFF6FF]' : 'border-[#E2E8F0] bg-white hover:border-[#1A56DB]/50'}
                  `}>
                    <div className="flex items-center gap-2 mb-2">
                      <Package className="w-4 h-4 text-[#1A56DB]" />
                      <div className="text-[10px] font-semibold text-[#64748B] uppercase">Step 3</div>
                    </div>
                    <div className="text-[13px] font-semibold text-[#334155] mb-1">Assign Products</div>
                    <div className="text-[11px] text-[#64748B]">Map to modules</div>
                  </div>
                </div>
              </div>
            </div>

            {/* Swimlane 2: System Decision */}
            <div className="grid grid-cols-[180px_1fr] gap-4 border-t border-[#E2E8F0] pt-6">
              <div className="flex items-start gap-2">
                <div className="w-10 h-10 rounded-full bg-[#94A3B8]/10 flex items-center justify-center">
                  <AlertCircle className="w-5 h-5 text-[#94A3B8]" />
                </div>
                <div>
                  <div className="font-semibold text-[14px] text-[#334155]">System</div>
                  <div className="text-[12px] text-[#64748B]">Validation</div>
                </div>
              </div>
              
              <div className="flex items-center gap-3">
                <div className="flex-shrink-0 w-40">
                  <div className="border-2 border-[#D97706] bg-[#FEF3C7]/30 rounded-lg p-4 relative">
                    <div className="absolute -top-3 left-1/2 -translate-x-1/2 w-0 h-0 border-l-[8px] border-r-[8px] border-b-[8px] border-l-transparent border-r-transparent border-b-[#D97706]" />
                    <div className="flex items-center gap-2 mb-2">
                      <AlertCircle className="w-4 h-4 text-[#D97706]" />
                      <div className="text-[10px] font-semibold text-[#D97706] uppercase">Decision</div>
                    </div>
                    <div className="text-[13px] font-semibold text-[#334155] mb-1">Validation Check</div>
                    <div className="text-[11px] text-[#64748B]">Category complete?</div>
                  </div>
                </div>

                <div className="flex flex-col gap-2">
                  <div className="flex items-center gap-2">
                    <Check className="w-4 h-4 text-[#059669]" />
                    <span className="text-[12px] text-[#059669] font-medium">Pass → Continue</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <X className="w-4 h-4 text-[#DC2626]" />
                    <span className="text-[12px] text-[#DC2626] font-medium">Fail → Return to Step 1</span>
                  </div>
                </div>

                <ArrowRight className="w-5 h-5 text-[#059669] flex-shrink-0" />

                <div className="flex-shrink-0 w-40">
                  <div className="border-2 border-[#E2E8F0] bg-white rounded-lg p-4">
                    <div className="flex items-center gap-2 mb-2">
                      <Check className="w-4 h-4 text-[#059669]" />
                      <div className="text-[10px] font-semibold text-[#64748B] uppercase">Validated</div>
                    </div>
                    <div className="text-[13px] font-semibold text-[#334155] mb-1">Ready for Review</div>
                    <div className="text-[11px] text-[#64748B]">All checks passed</div>
                  </div>
                </div>
              </div>
            </div>

            {/* Swimlane 3: Platform Admin */}
            <div className="grid grid-cols-[180px_1fr] gap-4 border-t border-[#E2E8F0] pt-6">
              <div className="flex items-start gap-2">
                <div className="w-10 h-10 rounded-full bg-[#7C3AED]/10 flex items-center justify-center text-[#7C3AED] font-semibold">
                  PA
                </div>
                <div>
                  <div className="font-semibold text-[14px] text-[#334155]">Platform Admin</div>
                  <div className="text-[12px] text-[#64748B]">T1</div>
                </div>
              </div>
              
              <div className="flex items-center gap-3">
                <div 
                  className="flex-shrink-0 w-40 cursor-pointer"
                  onClick={() => setCurrentStep(4)}
                >
                  <div className={`
                    border-2 rounded-lg p-4 transition-all
                    ${currentStep === 4 ? 'border-[#7C3AED] bg-[#EDE9FE]' : 'border-[#E2E8F0] bg-white hover:border-[#7C3AED]/50'}
                  `}>
                    <div className="flex items-center gap-2 mb-2">
                      <Clock className="w-4 h-4 text-[#7C3AED]" />
                      <div className="text-[10px] font-semibold text-[#64748B] uppercase">Step 4</div>
                    </div>
                    <div className="text-[13px] font-semibold text-[#334155] mb-1">Review & Approve</div>
                    <div className="text-[11px] text-[#64748B]">T1 approval required</div>
                  </div>
                </div>

                <ArrowRight className="w-5 h-5 text-[#94A3B8] flex-shrink-0" />

                <div 
                  className="flex-shrink-0 w-40 cursor-pointer"
                  onClick={() => setCurrentStep(5)}
                >
                  <div className={`
                    border-2 rounded-lg p-4 transition-all
                    ${currentStep === 5 ? 'border-[#059669] bg-[#D1FAE5]' : 'border-[#E2E8F0] bg-white hover:border-[#059669]/50'}
                  `}>
                    <div className="flex items-center gap-2 mb-2">
                      <Check className="w-4 h-4 text-[#059669]" />
                      <div className="text-[10px] font-semibold text-[#64748B] uppercase">Step 5</div>
                    </div>
                    <div className="text-[13px] font-semibold text-[#334155] mb-1">Publish</div>
                    <div className="text-[11px] text-[#64748B]">Live in &lt;30s</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Step Details Panel */}
        {currentStep && (
          <div className="bg-white rounded-lg border border-[#E2E8F0] p-6" style={{ boxShadow: '0 1px 3px rgba(0,0,0,0.08)' }}>
            <h3 className="text-[18px] font-semibold text-[#334155] mb-4">
              Step {currentStep} Details
            </h3>
            
            {currentStep === 1 && (
              <div className="space-y-4">
                <div className="bg-[#F8FAFC] rounded-lg p-4">
                  <h4 className="text-[14px] font-semibold text-[#334155] mb-3">Create Platform Category</h4>
                  <div className="space-y-3 text-[13px] text-[#64748B]">
                    <div className="flex items-start gap-2">
                      <div className="w-5 h-5 rounded-full bg-[#1A56DB] text-white flex items-center justify-center text-[10px] font-bold flex-shrink-0 mt-0.5">1</div>
                      <div>
                        <div className="font-medium text-[#334155]">Category Name</div>
                        <div>Enter name in English, Hindi, and Tamil</div>
                      </div>
                    </div>
                    <div className="flex items-start gap-2">
                      <div className="w-5 h-5 rounded-full bg-[#1A56DB] text-white flex items-center justify-center text-[10px] font-bold flex-shrink-0 mt-0.5">2</div>
                      <div>
                        <div className="font-medium text-[#334155]">Icon Selection</div>
                        <div>Choose from emoji picker or upload custom icon</div>
                      </div>
                    </div>
                    <div className="flex items-start gap-2">
                      <div className="w-5 h-5 rounded-full bg-[#1A56DB] text-white flex items-center justify-center text-[10px] font-bold flex-shrink-0 mt-0.5">3</div>
                      <div>
                        <div className="font-medium text-[#334155]">Color Assignment</div>
                        <div>Select accent color for marketplace display</div>
                      </div>
                    </div>
                    <div className="flex items-start gap-2">
                      <div className="w-5 h-5 rounded-full bg-[#1A56DB] text-white flex items-center justify-center text-[10px] font-bold flex-shrink-0 mt-0.5">4</div>
                      <div>
                        <div className="font-medium text-[#334155]">Display Order</div>
                        <div>Set marketplace sort priority (drag-to-reorder)</div>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="bg-[#EFF6FF] border border-[#1A56DB]/20 rounded-lg p-4">
                  <div className="text-[13px] text-[#334155]">
                    <span className="font-semibold">Validation Rules:</span> Name must be unique, 3-50 characters, icon required
                  </div>
                </div>
              </div>
            )}

            {currentStep === 2 && (
              <div className="space-y-4">
                <div className="bg-[#F8FAFC] rounded-lg p-4">
                  <h4 className="text-[14px] font-semibold text-[#334155] mb-3">Map Sub-categories from Vendors</h4>
                  <div className="space-y-3 text-[13px] text-[#64748B]">
                    <div className="flex items-start gap-2">
                      <div className="w-5 h-5 rounded-full bg-[#1A56DB] text-white flex items-center justify-center text-[10px] font-bold flex-shrink-0 mt-0.5">1</div>
                      <div>
                        <div className="font-medium text-[#334155]">Vendor Category Selection</div>
                        <div>Drag vendor categories (e.g., Woohoo: "E-commerce") onto platform category</div>
                      </div>
                    </div>
                    <div className="flex items-start gap-2">
                      <div className="w-5 h-5 rounded-full bg-[#1A56DB] text-white flex items-center justify-center text-[10px] font-bold flex-shrink-0 mt-0.5">2</div>
                      <div>
                        <div className="font-medium text-[#334155]">Multi-Vendor Mapping</div>
                        <div>Map categories from Woohoo, QwikCilver, Xoxoday to single platform category</div>
                      </div>
                    </div>
                    <div className="flex items-start gap-2">
                      <div className="w-5 h-5 rounded-full bg-[#1A56DB] text-white flex items-center justify-center text-[10px] font-bold flex-shrink-0 mt-0.5">3</div>
                      <div>
                        <div className="font-medium text-[#334155]">Preview Product Count</div>
                        <div>System shows how many products will be included</div>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="bg-[#D97706]/10 border border-[#D97706]/20 rounded-lg p-4">
                  <div className="text-[13px] text-[#334155]">
                    <span className="font-semibold">Warning:</span> Unmapped vendor categories will hide products from marketplace
                  </div>
                </div>
              </div>
            )}

            {currentStep === 3 && (
              <div className="space-y-4">
                <div className="bg-[#F8FAFC] rounded-lg p-4">
                  <h4 className="text-[14px] font-semibold text-[#334155] mb-3">Assign Products/Modules</h4>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="border border-[#E2E8F0] rounded p-3">
                      <div className="text-[12px] font-semibold text-[#1A56DB] mb-2">✈️ Flights</div>
                      <div className="text-[11px] text-[#64748B]">Airline categories (Domestic, International)</div>
                    </div>
                    <div className="border border-[#E2E8F0] rounded p-3">
                      <div className="text-[12px] font-semibold text-[#0D9488] mb-2">🏨 Hotels</div>
                      <div className="text-[11px] text-[#64748B]">Property types (Hotel, Resort, Villa)</div>
                    </div>
                    <div className="border border-[#E2E8F0] rounded p-3">
                      <div className="text-[12px] font-semibold text-[#7C3AED] mb-2">🎁 EGV</div>
                      <div className="text-[11px] text-[#64748B]">Brand categories (Shopping, Food, Travel)</div>
                    </div>
                    <div className="border border-[#E2E8F0] rounded p-3">
                      <div className="text-[12px] font-semibold text-[#EA580C] mb-2">🛍️ Merchandise</div>
                      <div className="text-[11px] text-[#64748B]">Product categories (Electronics, Fashion)</div>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {currentStep === 4 && (
              <div className="space-y-4">
                <div className="bg-[#F8FAFC] rounded-lg p-4">
                  <h4 className="text-[14px] font-semibold text-[#334155] mb-3">Approval Workflow</h4>
                  <div className="space-y-3 text-[13px] text-[#64748B]">
                    <div>T1 Platform Admin reviews:</div>
                    <ul className="ml-6 space-y-1 list-disc">
                      <li>Category name and metadata</li>
                      <li>Vendor category mappings (no duplicates)</li>
                      <li>Product count and coverage</li>
                      <li>Margin floor compliance</li>
                    </ul>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <button className="flex-1 h-[40px] border-2 border-[#DC2626] text-[#DC2626] rounded-md hover:bg-[#FEE2E2] font-medium">
                    Reject with Comments
                  </button>
                  <button className="flex-1 h-[40px] bg-[#059669] text-white rounded-md hover:bg-[#059669]/90 font-medium">
                    Approve & Publish
                  </button>
                </div>
              </div>
            )}

            {currentStep === 5 && (
              <div className="space-y-4">
                <div className="bg-[#D1FAE5] border border-[#059669]/20 rounded-lg p-4">
                  <div className="flex items-center gap-3 mb-3">
                    <Check className="w-6 h-6 text-[#059669]" />
                    <div className="text-[16px] font-semibold text-[#059669]">Category Published Successfully</div>
                  </div>
                  <div className="text-[13px] text-[#334155] space-y-1">
                    <div>• Config version created</div>
                    <div>• Cache invalidated across all entities</div>
                    <div>• Category visible in marketplace &lt; 30 seconds</div>
                    <div>• Rollback available from Change Log</div>
                  </div>
                </div>

                <div className="bg-[#F8FAFC] rounded-lg p-4">
                  <div className="text-[13px] font-semibold text-[#334155] mb-2">Next Steps:</div>
                  <div className="space-y-2 text-[13px] text-[#64748B]">
                    <div>1. Products auto-assigned to this category are now visible</div>
                    <div>2. Entity admins can curate category in their marketplace</div>
                    <div>3. Analytics tracking begins immediately</div>
                  </div>
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
