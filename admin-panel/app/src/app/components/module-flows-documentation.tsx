import { Check, AlertTriangle, Info } from 'lucide-react';

export function ModuleFlowsDocumentation() {
  return (
    <div className="p-8 max-w-6xl mx-auto">
      <h1 className="text-3xl font-bold text-[#1E293B] mb-6">
        Module Configuration Flows - Complete Reference
      </h1>
      <p className="text-[#475569] mb-8">
        This document explains the end-to-end operational flows for all modules in the RewardOps Platform.
      </p>

      {/* Common Entry Flow */}
      <section className="mb-12">
        <h2 className="text-2xl font-bold text-[#1E293B] mb-4">
          Common Entry Flow (All Modules)
        </h2>
        <div className="bg-white border border-[#E2E8F0] rounded-lg p-6 space-y-4">
          <div className="flex items-start gap-3">
            <div className="w-8 h-8 rounded-full bg-[#1A56DB] text-white flex items-center justify-center font-semibold flex-shrink-0">
              1
            </div>
            <div>
              <div className="font-medium text-[#1E293B]">Entry Point</div>
              <div className="text-sm text-[#475569]">
                Ops user opens Entity Detail Page → Navigates to Modules tab → Clicks specific module card
              </div>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <div className="w-8 h-8 rounded-full bg-[#1A56DB] text-white flex items-center justify-center font-semibold flex-shrink-0">
              2
            </div>
            <div>
              <div className="font-medium text-[#1E293B]">System Loads</div>
              <div className="text-sm text-[#475569] space-y-1">
                <div>• Current live config</div>
                <div>• Draft config (if exists)</div>
                <div>• Inherited defaults (visually marked with "← Inherited from Platform Default")</div>
              </div>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <div className="w-8 h-8 rounded-full bg-[#D97706] text-white flex items-center justify-center font-semibold flex-shrink-0">
              3
            </div>
            <div>
              <div className="font-medium text-[#1E293B]">Draft Detection</div>
              <div className="text-sm text-[#475569]">
                If draft exists → Show banner: "You have unpublished changes"
                <br />
                Actions: <span className="font-mono text-xs bg-[#F8FAFC] px-2 py-1 rounded">Continue Editing</span> | 
                <span className="font-mono text-xs bg-[#F8FAFC] px-2 py-1 rounded ml-2">Discard Draft</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Flights Module */}
      <section className="mb-12">
        <h2 className="text-2xl font-bold text-[#1E293B] mb-4">
          Flights Module - Detailed Flow
        </h2>

        {/* A. Enable/Disable Flow */}
        <div className="mb-6">
          <h3 className="text-lg font-semibold text-[#1E293B] mb-3">A. Enable / Disable Flow</h3>
          <div className="bg-white border border-[#E2E8F0] rounded-lg p-6">
            <div className="space-y-4">
              <div className="bg-[#059669]/5 border border-[#059669]/20 rounded p-4">
                <div className="font-medium text-[#1E293B] mb-2">User toggles Flights = ON</div>
                <div className="text-sm text-[#475569] space-y-2">
                  <div className="flex items-start gap-2">
                    <Check className="w-4 h-4 text-[#059669] flex-shrink-0 mt-0.5" />
                    <span>System checks: Is at least one vendor configured?</span>
                  </div>
                  <div className="ml-6 space-y-1">
                    <div className="flex items-start gap-2">
                      <AlertTriangle className="w-4 h-4 text-[#DC2626] flex-shrink-0 mt-0.5" />
                      <span>If NO vendor → Block toggle → Show inline error: "Primary vendor required"</span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-[#DC2626]/5 border border-[#DC2626]/20 rounded p-4">
                <div className="font-medium text-[#1E293B] mb-2">User toggles Flights = OFF</div>
                <div className="text-sm text-[#475569] space-y-2">
                  <div>1. Show confirmation modal</div>
                  <div>2. Display impact preview: affected users + entities</div>
                  <div>3. On confirm → module hidden from marketplace</div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* B. Vendor Routing Flow */}
        <div className="mb-6">
          <h3 className="text-lg font-semibold text-[#1E293B] mb-3">B. Vendor Routing Flow</h3>
          <div className="bg-white border border-[#E2E8F0] rounded-lg p-6">
            <ol className="space-y-3 text-sm text-[#475569]">
              <li className="flex items-start gap-3">
                <span className="font-bold text-[#1A56DB] flex-shrink-0">1.</span>
                <div>
                  <div className="font-medium text-[#1E293B]">User selects Primary Vendor</div>
                  <div className="ml-4 mt-1">System validates: Vendor health ≠ DOWN</div>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <span className="font-bold text-[#1A56DB] flex-shrink-0">2.</span>
                <div>
                  <div className="font-medium text-[#1E293B]">User selects Fallback Vendor</div>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <span className="font-bold text-[#1A56DB] flex-shrink-0">3.</span>
                <div>
                  <div className="font-medium text-[#1E293B]">User sets Fallback Trigger (ms)</div>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <span className="font-bold text-[#1A56DB] flex-shrink-0">4.</span>
                <div>
                  <div className="font-medium text-[#1E293B]">Optional: Reorder vendor priority (drag & drop)</div>
                </div>
              </li>
            </ol>
            <div className="mt-4 p-3 bg-[#1A56DB]/5 border border-[#1A56DB]/20 rounded">
              <div className="text-sm text-[#475569]">
                <div className="font-medium text-[#1E293B] mb-1">Inline Validation:</div>
                <div>• Primary ≠ Fallback</div>
                <div>• Trigger value within allowed bounds</div>
                <div>• <span className="text-[#DC2626]">Errors shown inline, save blocked if invalid</span></div>
              </div>
            </div>
          </div>
        </div>

        {/* C. Business Rules Flow */}
        <div className="mb-6">
          <h3 className="text-lg font-semibold text-[#1E293B] mb-3">C. Business Rules Flow</h3>
          <div className="bg-white border border-[#E2E8F0] rounded-lg p-6">
            <div className="space-y-3 text-sm text-[#475569]">
              <div className="font-medium text-[#1E293B]">User edits:</div>
              <ul className="ml-6 space-y-1 list-disc">
                <li>Airline whitelist</li>
                <li>Cabin classes</li>
                <li>Advance booking window</li>
                <li>Markup %</li>
              </ul>

              <div className="mt-4 p-3 bg-[#F8FAFC] rounded border border-[#E2E8F0]">
                <div className="font-medium text-[#1E293B] mb-2">Each field behavior:</div>
                <div>• Shows inherited value if not overridden</div>
                <div>• Converts to editable input on click</div>
                <div>• Real-time validation feedback</div>
              </div>

              <div className="mt-4 p-3 bg-[#DC2626]/5 border border-[#DC2626]/20 rounded">
                <div className="font-medium text-[#DC2626] mb-2">Validation Rules:</div>
                <div>• Booking window: 1-365 days</div>
                <div>• Markup: Within margin bounds (0-10%)</div>
                <div>• Violations → Inline red error → Cannot proceed to publish</div>
              </div>
            </div>
          </div>
        </div>

        {/* D. Save → Publish Flow */}
        <div className="mb-6">
          <h3 className="text-lg font-semibold text-[#1E293B] mb-3">D. Save → Publish Flow</h3>
          <div className="bg-white border border-[#E2E8F0] rounded-lg p-6">
            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <div className="w-8 h-8 rounded-full bg-[#D97706] text-white flex items-center justify-center font-semibold flex-shrink-0">
                  1
                </div>
                <div className="flex-1">
                  <div className="font-medium text-[#1E293B]">Any Edit Triggers Sticky Footer</div>
                  <div className="text-sm text-[#475569] bg-[#D97706]/10 border border-[#D97706]/20 rounded p-2 mt-2">
                    ⚠️ Unsaved changes | [Discard] [Save as Draft] [Review & Publish]
                  </div>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="w-8 h-8 rounded-full bg-[#1A56DB] text-white flex items-center justify-center font-semibold flex-shrink-0">
                  2
                </div>
                <div className="flex-1">
                  <div className="font-medium text-[#1E293B]">User Clicks "Review & Publish"</div>
                  <div className="text-sm text-[#475569] mt-2 space-y-1">
                    <div>Impact Preview opens showing:</div>
                    <div className="ml-4">• Entity affected</div>
                    <div className="ml-4">• Active users (last 24h)</div>
                    <div className="ml-4">• Behavioral summary</div>
                  </div>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="w-8 h-8 rounded-full bg-[#7C3AED] text-white flex items-center justify-center font-semibold flex-shrink-0">
                  3
                </div>
                <div className="flex-1">
                  <div className="font-medium text-[#1E293B]">Approval Logic</div>
                  <div className="text-sm text-[#475569] mt-2 space-y-1">
                    <div>• If user tier = T2 → Request Approval (T1 required)</div>
                    <div>• If user tier = T1 → Publish Now</div>
                  </div>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="w-8 h-8 rounded-full bg-[#059669] text-white flex items-center justify-center font-semibold flex-shrink-0">
                  4
                </div>
                <div className="flex-1">
                  <div className="font-medium text-[#1E293B]">On Publish</div>
                  <div className="text-sm text-[#475569] mt-2 space-y-1">
                    <div>• Config version created</div>
                    <div>• Cache invalidated</div>
                    <div>• Changes live &lt; 30 seconds</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* E. Runtime Behavior */}
        <div className="mb-6">
          <h3 className="text-lg font-semibold text-[#1E293B] mb-3">E. Runtime Behavior</h3>
          <div className="bg-white border border-[#E2E8F0] rounded-lg p-6">
            <div className="bg-[#1A56DB]/5 border border-[#1A56DB]/20 rounded p-4">
              <div className="font-medium text-[#1E293B] mb-2">Automatic Failover Logic:</div>
              <div className="text-sm text-[#475569] space-y-2">
                <div>1. Primary vendor fails → Fallback auto-invoked</div>
                <div>2. Both fail → Safe error shown to end user: "Service temporarily unavailable"</div>
                <div>3. Ops dashboard logs incident</div>
                <div>4. One-click override available from dashboard</div>
              </div>
            </div>
          </div>
        </div>

        {/* F. Rollback Flow */}
        <div className="mb-6">
          <h3 className="text-lg font-semibold text-[#1E293B] mb-3">F. Rollback Flow</h3>
          <div className="bg-white border border-[#E2E8F0] rounded-lg p-6">
            <ol className="space-y-3 text-sm text-[#475569]">
              <li className="flex items-start gap-3">
                <span className="font-bold flex-shrink-0">1.</span>
                <span>User opens Change Log from module detail</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="font-bold flex-shrink-0">2.</span>
                <span>Selects previous snapshot from version history</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="font-bold flex-shrink-0">3.</span>
                <span>Clicks "Rollback to this version"</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="font-bold flex-shrink-0">4.</span>
                <span>Impact preview shown (same as publish)</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="font-bold flex-shrink-0">5.</span>
                <span>On confirm → Previous state re-published immediately</span>
              </li>
            </ol>
          </div>
        </div>
      </section>

      {/* Common States */}
      <section className="mb-12">
        <h2 className="text-2xl font-bold text-[#1E293B] mb-4">
          Common States (All Modules)
        </h2>
        <div className="grid grid-cols-2 gap-4">
          {[
            { state: 'Loading State', icon: '⏳', color: 'bg-[#1A56DB]/10 border-[#1A56DB]/20' },
            { state: 'Empty Config State', icon: '📋', color: 'bg-[#94A3B8]/10 border-[#94A3B8]/20' },
            { state: 'Draft Exists State', icon: '📝', color: 'bg-[#D97706]/10 border-[#D97706]/20' },
            { state: 'Validation Error State', icon: '❌', color: 'bg-[#DC2626]/10 border-[#DC2626]/20' },
            { state: 'Permission Denied State', icon: '🔒', color: 'bg-[#DC2626]/10 border-[#DC2626]/20' },
            { state: 'Vendor Down State', icon: '⚠️', color: 'bg-[#DC2626]/10 border-[#DC2626]/20' },
            { state: 'Approval Pending State', icon: '⏰', color: 'bg-[#D97706]/10 border-[#D97706]/20' },
            { state: 'Rollback In Progress', icon: '↩️', color: 'bg-[#7C3AED]/10 border-[#7C3AED]/20' }
          ].map(({ state, icon, color }) => (
            <div key={state} className={`border rounded-lg p-4 ${color}`}>
              <div className="text-2xl mb-2">{icon}</div>
              <div className="text-sm font-medium text-[#1E293B]">{state}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Key Principles */}
      <section>
        <h2 className="text-2xl font-bold text-[#1E293B] mb-4">
          Design Principles
        </h2>
        <div className="bg-[#059669]/5 border border-[#059669]/20 rounded-lg p-6">
          <div className="space-y-3 text-sm text-[#475569]">
            <div className="flex items-start gap-3">
              <Check className="w-5 h-5 text-[#059669] flex-shrink-0 mt-0.5" />
              <div>
                <div className="font-medium text-[#1E293B]">Ops never need engineering</div>
                <div>All configuration accessible through UI</div>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <Check className="w-5 h-5 text-[#059669] flex-shrink-0 mt-0.5" />
              <div>
                <div className="font-medium text-[#1E293B]">No accidental blast radius</div>
                <div>Impact preview before every publish</div>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <Check className="w-5 h-5 text-[#059669] flex-shrink-0 mt-0.5" />
              <div>
                <div className="font-medium text-[#1E293B]">Every change is reversible</div>
                <div>Complete version history with one-click rollback</div>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <Check className="w-5 h-5 text-[#059669] flex-shrink-0 mt-0.5" />
              <div>
                <div className="font-medium text-[#1E293B]">Runtime behavior is predictable</div>
                <div>Visual flow diagrams explain system behavior</div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
