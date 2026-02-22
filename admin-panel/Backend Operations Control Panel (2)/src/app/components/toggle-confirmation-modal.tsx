import { useState } from 'react';
import { Power, AlertTriangle, Check, X, Users, TrendingDown, FileText } from 'lucide-react';

interface ToggleConfirmationProps {
  entityName: string;
  moduleName: string;
  currentState: boolean;
  onConfirm: () => void;
  onCancel: () => void;
}

export function ToggleConfirmationModal({ entityName, moduleName, currentState, onConfirm, onCancel }: ToggleConfirmationProps) {
  const [requiresApproval, setRequiresApproval] = useState(true);
  const [impactChecked, setImpactChecked] = useState(false);
  const [reason, setReason] = useState('');

  const action = currentState ? 'Disable' : 'Enable';
  const oppositeAction = currentState ? 'disabled' : 'enabled';

  // Simulate impact check after 1 second
  useState(() => {
    setTimeout(() => setImpactChecked(true), 1000);
  });

  return (
    <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-8">
      <div className="bg-white rounded-lg w-full max-w-3xl" onClick={(e) => e.stopPropagation()}>
        <div className="border-b border-[#E2E8F0] p-6">
          <div className="flex items-center gap-3">
            <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
              currentState ? 'bg-[#DC2626]/10' : 'bg-[#059669]/10'
            }`}>
              <Power className={`w-5 h-5 ${currentState ? 'text-[#DC2626]' : 'text-[#059669]'}`} />
            </div>
            <div>
              <h2 className="text-[20px] font-bold text-[#0F172A]">{action} {moduleName} Module</h2>
              <p className="text-[14px] text-[#64748B] mt-0.5">{entityName}</p>
            </div>
          </div>
        </div>

        <div className="p-6 space-y-6">
          {/* Toggle Flow Diagram */}
          <div className="bg-[#F8FAFC] border border-[#E2E8F0] rounded-lg p-4">
            <h3 className="text-[14px] font-semibold text-[#334155] mb-4">Toggle Workflow</h3>
            <div className="space-y-3">
              {[
                { step: 1, label: 'Toggle Action Triggered', done: true, icon: Power },
                { step: 2, label: 'Impact Validation Running', done: impactChecked, icon: AlertTriangle, loading: !impactChecked },
                { step: 3, label: 'Approval Required Check', done: impactChecked, icon: FileText },
                { step: 4, label: 'Status Update & Audit Log', done: false, icon: Check }
              ].map((item) => (
                <div key={item.step} className="flex items-center gap-3">
                  <div className={`
                    w-8 h-8 rounded-full flex items-center justify-center text-[12px] font-semibold
                    ${item.done ? 'bg-[#059669] text-white' : item.loading ? 'bg-[#D97706] text-white animate-pulse' : 'bg-[#E2E8F0] text-[#94A3B8]'}
                  `}>
                    {item.done ? <Check className="w-4 h-4" /> : item.step}
                  </div>
                  <div className="flex-1">
                    <div className={`text-[13px] ${item.done ? 'text-[#334155] font-medium' : 'text-[#64748B]'}`}>
                      {item.label}
                    </div>
                  </div>
                  {item.loading && (
                    <div className="text-[11px] text-[#D97706] font-medium">Checking...</div>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Impact Analysis */}
          {impactChecked && (
            <div className={`border-2 rounded-lg p-5 ${
              currentState ? 'border-[#DC2626]/20 bg-[#FEE2E2]/50' : 'border-[#059669]/20 bg-[#D1FAE5]/50'
            }`}>
              <div className="flex items-start gap-3 mb-4">
                <AlertTriangle className={`w-6 h-6 flex-shrink-0 mt-0.5 ${currentState ? 'text-[#DC2626]' : 'text-[#059669]'}`} />
                <div>
                  <div className="text-[15px] font-bold text-[#0F172A] mb-2">Impact Analysis</div>
                  <div className="space-y-2 text-[13px] text-[#334155]">
                    {currentState ? (
                      <>
                        <div className="flex items-center gap-2">
                          <Users className="w-4 h-4 text-[#DC2626]" />
                          <span><span className="font-bold">3,482 active users</span> will lose access to {moduleName}</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <TrendingDown className="w-4 h-4 text-[#DC2626]" />
                          <span>Estimated revenue impact: <span className="font-bold">₹4.2L/month</span></span>
                        </div>
                        <div className="flex items-center gap-2">
                          <FileText className="w-4 h-4 text-[#DC2626]" />
                          <span><span className="font-bold">23 pending bookings</span> in progress</span>
                        </div>
                      </>
                    ) : (
                      <>
                        <div className="flex items-center gap-2">
                          <Check className="w-4 h-4 text-[#059669]" />
                          <span>Module will be <span className="font-bold">immediately available</span> to all users</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <Check className="w-4 h-4 text-[#059669]" />
                          <span>Vendor: <span className="font-bold">Amadeus</span> (connected, status: UP)</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <Check className="w-4 h-4 text-[#059669]" />
                          <span>All dependencies validated</span>
                        </div>
                      </>
                    )}
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Approval Required Decision */}
          {impactChecked && currentState && (
            <div className="bg-[#FEF3C7] border border-[#D97706]/20 rounded-lg p-4">
              <div className="flex items-start gap-3">
                <AlertTriangle className="w-5 h-5 text-[#D97706] flex-shrink-0 mt-0.5" />
                <div>
                  <div className="text-[14px] font-semibold text-[#334155] mb-1">Platform Admin Approval Required</div>
                  <div className="text-[13px] text-[#64748B]">
                    Due to high impact (3,482 users affected), this action requires T1 approval. Request will be submitted to the Approvals queue.
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Reason Input */}
          <div>
            <label className="block text-[14px] font-medium text-[#334155] mb-2">
              Reason for {action} *
            </label>
            <textarea
              value={reason}
              onChange={(e) => setReason(e.target.value)}
              placeholder={`Explain why ${moduleName} should be ${oppositeAction}...`}
              rows={3}
              className="w-full px-4 py-3 border border-[#E2E8F0] rounded-md text-[14px]"
            />
          </div>

          {/* State Transition Indicator */}
          <div className="flex items-center justify-center gap-4 py-4">
            <div className="flex flex-col items-center">
              <div className="w-16 h-16 rounded-full bg-[#059669] flex items-center justify-center mb-2">
                <span className="text-white text-[20px] font-bold">ON</span>
              </div>
              <span className="text-[12px] font-medium text-[#64748B]">Current State</span>
            </div>

            <div className="flex-1 flex items-center justify-center">
              <div className="flex items-center gap-2">
                <div className="h-1 w-16 bg-[#E2E8F0]" />
                {requiresApproval ? (
                  <>
                    <div className="px-3 py-1.5 bg-[#FEF3C7] text-[#D97706] rounded-full text-[11px] font-bold">
                      APPROVAL
                    </div>
                    <div className="h-1 w-16 bg-[#E2E8F0]" />
                  </>
                ) : (
                  <div className="h-1 w-32 bg-[#E2E8F0]" />
                )}
              </div>
            </div>

            <div className="flex flex-col items-center">
              <div className={`w-16 h-16 rounded-full flex items-center justify-center mb-2 ${
                currentState ? 'bg-[#E2E8F0]' : 'bg-[#059669]'
              }`}>
                <span className={`text-[20px] font-bold ${currentState ? 'text-[#94A3B8]' : 'text-white'}`}>
                  {currentState ? 'OFF' : 'ON'}
                </span>
              </div>
              <span className="text-[12px] font-medium text-[#64748B]">After {action}</span>
            </div>
          </div>
        </div>

        <div className="border-t border-[#E2E8F0] p-6 flex items-center justify-between">
          <button
            onClick={onCancel}
            className="h-[40px] px-6 border border-[#E2E8F0] text-[#334155] rounded-md hover:bg-[#F8FAFC] font-medium"
          >
            Cancel
          </button>
          <button
            onClick={onConfirm}
            disabled={!reason.trim() || !impactChecked}
            className={`h-[40px] px-6 rounded-md font-medium flex items-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed
              ${currentState ? 'bg-[#DC2626] text-white hover:bg-[#DC2626]/90' : 'bg-[#059669] text-white hover:bg-[#059669]/90'}
            `}
          >
            {currentState ? (
              requiresApproval ? (
                <>Submit for Approval</>
              ) : (
                <>Disable Module</>
              )
            ) : (
              <>Enable Module</>
            )}
          </button>
        </div>
      </div>
    </div>
  );
}
