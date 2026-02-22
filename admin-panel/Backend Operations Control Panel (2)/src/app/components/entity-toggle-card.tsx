import { useState } from 'react';
import { Power, AlertTriangle, CheckCircle, XCircle, Clock, Lock, ChevronDown } from 'lucide-react';

type ToggleState = 'active' | 'inactive' | 'pending-approval' | 'disabled-restricted';

interface EntityToggleCardProps {
  entityName: string;
  moduleName: string;
  moduleIcon: string;
  state: ToggleState;
  role: 'super-admin' | 'admin' | 'ops';
  vendorMapped: boolean;
  configComplete: boolean;
  liveBookings?: number;
  onToggle: () => void;
}

export function EntityToggleCard({
  entityName,
  moduleName,
  moduleIcon,
  state,
  role,
  vendorMapped,
  configComplete,
  liveBookings = 0,
  onToggle
}: EntityToggleCardProps) {
  const [showValidation, setShowValidation] = useState(false);
  const [showConfirmation, setShowConfirmation] = useState(false);
  const [comment, setComment] = useState('');

  const getStateConfig = (state: ToggleState) => {
    switch (state) {
      case 'active':
        return {
          label: 'Active',
          color: 'bg-[#059669]',
          textColor: 'text-[#059669]',
          bgLight: 'bg-[#D1FAE5]',
          icon: CheckCircle
        };
      case 'inactive':
        return {
          label: 'Inactive',
          color: 'bg-[#94A3B8]',
          textColor: 'text-[#64748B]',
          bgLight: 'bg-[#F1F5F9]',
          icon: XCircle
        };
      case 'pending-approval':
        return {
          label: 'Pending Approval',
          color: 'bg-[#D97706]',
          textColor: 'text-[#D97706]',
          bgLight: 'bg-[#FEF3C7]',
          icon: Clock
        };
      case 'disabled-restricted':
        return {
          label: 'System Restricted',
          color: 'bg-[#DC2626]',
          textColor: 'text-[#DC2626]',
          bgLight: 'bg-[#FEE2E2]',
          icon: Lock
        };
    }
  };

  const config = getStateConfig(state);
  const StateIcon = config.icon;
  const isToggleable = state !== 'disabled-restricted' && state !== 'pending-approval';
  const isOn = state === 'active';

  const handleToggleClick = () => {
    if (!isToggleable) return;

    // Step 2: System Validation
    if (!vendorMapped || !configComplete) {
      setShowValidation(true);
      return;
    }

    // If validation passes, show confirmation
    setShowConfirmation(true);
  };

  const handleConfirm = () => {
    setShowConfirmation(false);
    setComment('');
    onToggle();
  };

  return (
    <>
      <div className="bg-white rounded-lg border border-[#E2E8F0] p-6 hover:border-[#1A56DB]/30 transition-all" style={{ boxShadow: '0 1px 3px rgba(0,0,0,0.08)' }}>
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-3">
            <div className="text-[24px]">{moduleIcon}</div>
            <div>
              <h3 className="text-[16px] font-semibold text-[#334155]">{entityName}</h3>
              <p className="text-[13px] text-[#64748B]">{moduleName} Module</p>
            </div>
          </div>

          {/* Toggle Switch */}
          <div className="flex items-center gap-3">
            {/* State Badge */}
            <div className={`${config.bgLight} ${config.textColor} px-3 py-1.5 rounded-full flex items-center gap-2 text-[11px] font-bold uppercase`}>
              <StateIcon className="w-3 h-3" />
              {config.label}
            </div>

            {/* Toggle */}
            <button
              onClick={handleToggleClick}
              disabled={!isToggleable}
              className={`
                relative w-14 h-7 rounded-full transition-all
                ${isToggleable ? 'cursor-pointer' : 'cursor-not-allowed opacity-50'}
                ${isOn ? config.color : 'bg-[#E2E8F0]'}
              `}
            >
              <div className={`
                absolute top-1 w-5 h-5 rounded-full bg-white shadow-md transition-transform
                ${isOn ? 'translate-x-8' : 'translate-x-1'}
              `} />
            </button>
          </div>
        </div>

        {/* Status Details */}
        <div className="grid grid-cols-3 gap-4 text-[13px]">
          <div>
            <span className="text-[#64748B]">Vendor:</span>
            <span className={`ml-2 font-medium ${vendorMapped ? 'text-[#059669]' : 'text-[#DC2626]'}`}>
              {vendorMapped ? '✓ Mapped' : '✗ Not Mapped'}
            </span>
          </div>
          <div>
            <span className="text-[#64748B]">Config:</span>
            <span className={`ml-2 font-medium ${configComplete ? 'text-[#059669]' : 'text-[#D97706]'}`}>
              {configComplete ? '✓ Complete' : '⚠ Incomplete'}
            </span>
          </div>
          <div>
            <span className="text-[#64748B]">Live Bookings:</span>
            <span className="ml-2 font-medium text-[#334155]">{liveBookings}</span>
          </div>
        </div>
      </div>

      {/* Validation Error Modal */}
      {showValidation && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-8" onClick={() => setShowValidation(false)}>
          <div className="bg-white rounded-lg w-full max-w-lg" onClick={(e) => e.stopPropagation()}>
            <div className="border-b border-[#E2E8F0] p-6">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-[#DC2626]/10 flex items-center justify-center">
                  <AlertTriangle className="w-5 h-5 text-[#DC2626]" />
                </div>
                <div>
                  <h2 className="text-[18px] font-bold text-[#0F172A]">Validation Failed</h2>
                  <p className="text-[14px] text-[#64748B]">Cannot toggle module state</p>
                </div>
              </div>
            </div>

            <div className="p-6 space-y-4">
              <div className="bg-[#FEE2E2] border border-[#DC2626]/20 rounded-lg p-4">
                <div className="text-[14px] font-semibold text-[#0F172A] mb-3">Issues Detected:</div>
                <ul className="space-y-2">
                  {!vendorMapped && (
                    <li className="flex items-start gap-2 text-[13px] text-[#334155]">
                      <XCircle className="w-4 h-4 text-[#DC2626] flex-shrink-0 mt-0.5" />
                      <span>No vendor mapped. Please configure a primary vendor first.</span>
                    </li>
                  )}
                  {!configComplete && (
                    <li className="flex items-start gap-2 text-[13px] text-[#334155]">
                      <XCircle className="w-4 h-4 text-[#DC2626] flex-shrink-0 mt-0.5" />
                      <span>Entity configuration incomplete. Complete all required fields.</span>
                    </li>
                  )}
                </ul>
              </div>

              <div className="bg-[#EFF6FF] border border-[#1A56DB]/20 rounded-lg p-4">
                <div className="text-[14px] font-semibold text-[#0F172A] mb-2">Next Steps:</div>
                <ol className="space-y-2 list-decimal list-inside text-[13px] text-[#334155]">
                  {!vendorMapped && <li>Go to Module Settings → Map a primary vendor</li>}
                  {!configComplete && <li>Complete Entity Configuration wizard</li>}
                  <li>Return here to enable the module</li>
                </ol>
              </div>
            </div>

            <div className="border-t border-[#E2E8F0] p-6 flex justify-end">
              <button
                onClick={() => setShowValidation(false)}
                className="h-[40px] px-6 bg-[#1A56DB] text-white rounded-md hover:bg-[#2563EB] font-medium"
              >
                Got It
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Confirmation Modal */}
      {showConfirmation && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-8" onClick={() => setShowConfirmation(false)}>
          <div className="bg-white rounded-lg w-full max-w-2xl" onClick={(e) => e.stopPropagation()}>
            <div className="border-b border-[#E2E8F0] p-6">
              <div className="flex items-center gap-3">
                <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
                  isOn ? 'bg-[#DC2626]/10' : 'bg-[#059669]/10'
                }`}>
                  <Power className={`w-5 h-5 ${isOn ? 'text-[#DC2626]' : 'text-[#059669]'}`} />
                </div>
                <div>
                  <h2 className="text-[18px] font-bold text-[#0F172A]">
                    {isOn ? 'Disable' : 'Enable'} {moduleName} Module
                  </h2>
                  <p className="text-[14px] text-[#64748B]">{entityName}</p>
                </div>
              </div>
            </div>

            <div className="p-6 space-y-4">
              {/* State Transition */}
              <div className="flex items-center justify-center gap-6 py-4">
                <div className="flex flex-col items-center">
                  <div className={`w-20 h-20 rounded-lg ${isOn ? 'bg-[#059669]' : 'bg-[#E2E8F0]'} flex items-center justify-center mb-2`}>
                    <span className={`text-[18px] font-bold ${isOn ? 'text-white' : 'text-[#94A3B8]'}`}>
                      {isOn ? 'ON' : 'OFF'}
                    </span>
                  </div>
                  <span className="text-[12px] font-medium text-[#64748B]">Current</span>
                </div>

                <div className="flex items-center gap-2">
                  <div className="h-1 w-16 bg-[#E2E8F0]" />
                  {role !== 'super-admin' && (
                    <>
                      <div className="px-3 py-1.5 bg-[#FEF3C7] text-[#D97706] rounded-full text-[11px] font-bold">
                        APPROVAL
                      </div>
                      <div className="h-1 w-16 bg-[#E2E8F0]" />
                    </>
                  )}
                  {role === 'super-admin' && <div className="h-1 w-32 bg-[#E2E8F0]" />}
                </div>

                <div className="flex flex-col items-center">
                  <div className={`w-20 h-20 rounded-lg ${!isOn ? 'bg-[#059669]' : 'bg-[#E2E8F0]'} flex items-center justify-center mb-2`}>
                    <span className={`text-[18px] font-bold ${!isOn ? 'text-white' : 'text-[#94A3B8]'}`}>
                      {!isOn ? 'ON' : 'OFF'}
                    </span>
                  </div>
                  <span className="text-[12px] font-medium text-[#64748B]">After {role === 'super-admin' ? 'Confirm' : 'Approval'}</span>
                </div>
              </div>

              {/* Impact Summary */}
              <div className={`border-2 rounded-lg p-4 ${
                isOn ? 'border-[#DC2626]/20 bg-[#FEE2E2]/50' : 'border-[#059669]/20 bg-[#D1FAE5]/50'
              }`}>
                <div className="flex items-start gap-3">
                  <AlertTriangle className={`w-5 h-5 flex-shrink-0 mt-0.5 ${isOn ? 'text-[#DC2626]' : 'text-[#059669]'}`} />
                  <div className="text-[13px] text-[#334155]">
                    <div className="font-bold mb-2">Impact Summary:</div>
                    {isOn ? (
                      <div>
                        This will <span className="font-bold">disable bookings</span> for {entityName} – {moduleName}.
                        {liveBookings > 0 && (
                          <div className="mt-2 text-[#DC2626] font-semibold">
                            ⚠️ {liveBookings} live bookings will be affected
                          </div>
                        )}
                      </div>
                    ) : (
                      <div>
                        This will <span className="font-bold">enable bookings</span> for {entityName} – {moduleName}.
                        All configurations are validated and ready.
                      </div>
                    )}
                  </div>
                </div>
              </div>

              {/* Comment Field (Mandatory for disable) */}
              <div>
                <label className="block text-[14px] font-medium text-[#334155] mb-2">
                  Comment {isOn && <span className="text-[#DC2626]">*</span>}
                </label>
                <textarea
                  value={comment}
                  onChange={(e) => setComment(e.target.value)}
                  placeholder={`Explain why ${moduleName} should be ${isOn ? 'disabled' : 'enabled'}...`}
                  rows={3}
                  className="w-full px-4 py-3 border border-[#E2E8F0] rounded-md text-[14px]"
                />
              </div>

              {/* Role-based message */}
              {role !== 'super-admin' && (
                <div className="bg-[#FEF3C7] border border-[#D97706]/20 rounded-lg p-4 flex items-start gap-3">
                  <Clock className="w-5 h-5 text-[#D97706] flex-shrink-0 mt-0.5" />
                  <div className="text-[13px] text-[#334155]">
                    <div className="font-semibold mb-1">Approval Required</div>
                    This request will be submitted to {role === 'admin' ? 'Super Admin' : 'Admin/Super Admin'} for approval.
                  </div>
                </div>
              )}
            </div>

            <div className="border-t border-[#E2E8F0] p-6 flex items-center justify-end gap-3">
              <button
                onClick={() => setShowConfirmation(false)}
                className="h-[40px] px-6 border border-[#E2E8F0] text-[#334155] rounded-md hover:bg-[#F8FAFC] font-medium"
              >
                Cancel
              </button>
              <button
                onClick={handleConfirm}
                disabled={(isOn && !comment.trim())}
                className={`h-[40px] px-6 rounded-md font-medium flex items-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed
                  ${role === 'super-admin' 
                    ? isOn ? 'bg-[#DC2626] hover:bg-[#DC2626]/90 text-white' : 'bg-[#059669] hover:bg-[#059669]/90 text-white'
                    : 'bg-[#D97706] hover:bg-[#D97706]/90 text-white'
                  }
                `}
              >
                {role === 'super-admin' ? (
                  isOn ? 'Disable Module' : 'Enable Module'
                ) : (
                  'Submit for Approval'
                )}
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
