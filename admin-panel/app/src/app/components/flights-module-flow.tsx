import { useState } from 'react';
import { ModuleDetailWrapper, ModuleState } from './module-detail-wrapper';
import { FlightsModuleConfig } from './flights-module-config';

export function FlightsModuleFlow({ onClose }: { onClose: () => void }) {
  // State management for the complete flow
  const [moduleState, setModuleState] = useState<ModuleState>('live');
  const [isEnabled, setIsEnabled] = useState(true);
  const [hasUnsavedChanges, setHasUnsavedChanges] = useState(false);
  const [hasDraft, setHasDraft] = useState(false);
  const [validationErrors, setValidationErrors] = useState<string[]>([]);
  
  // Configuration state
  const [primaryVendor, setPrimaryVendor] = useState('amadeus');
  const [fallbackVendor, setFallbackVendor] = useState('tbo');
  const [platformMarkup, setPlatformMarkup] = useState(3.5);

  // Simulate different states for demo
  const canEnable = primaryVendor !== '';
  const enableBlockReason = !canEnable ? 'Primary vendor required before enabling module' : undefined;

  // Validation logic
  const validateConfig = () => {
    const errors: string[] = [];
    
    if (!primaryVendor) {
      errors.push('Primary vendor is required');
    }
    
    if (primaryVendor === fallbackVendor) {
      errors.push('Primary and fallback vendors must be different');
    }
    
    if (platformMarkup > 10) {
      errors.push('Platform markup cannot exceed 10%');
    }
    
    if (platformMarkup < 0) {
      errors.push('Platform markup cannot be negative');
    }
    
    setValidationErrors(errors);
    return errors.length === 0;
  };

  const handleToggleModule = (enabled: boolean) => {
    setIsEnabled(enabled);
    setHasUnsavedChanges(true);
  };

  const handleContinueDraft = () => {
    setModuleState('live');
    setHasDraft(false);
  };

  const handleDiscardDraft = () => {
    setModuleState('live');
    setHasDraft(false);
    setHasUnsavedChanges(false);
  };

  const handleSaveChanges = () => {
    setHasDraft(true);
    setHasUnsavedChanges(false);
    alert('Draft saved successfully');
  };

  const handlePublish = () => {
    if (validateConfig()) {
      setModuleState('live');
      setHasUnsavedChanges(false);
      setHasDraft(false);
      alert('Configuration published successfully!');
      onClose();
    }
  };

  const handleRequestApproval = () => {
    if (validateConfig()) {
      setModuleState('approval-pending');
      alert('Approval request submitted to T1 Admin');
    }
  };

  const handleRollback = () => {
    setModuleState('rollback-in-progress');
    setTimeout(() => {
      setModuleState('live');
      setHasUnsavedChanges(false);
      alert('Configuration rolled back successfully');
    }, 2000);
  };

  const handleConfigChange = () => {
    setHasUnsavedChanges(true);
    validateConfig();
  };

  return (
    <ModuleDetailWrapper
      moduleName="Flights"
      entityName="SBI Rewardz"
      state={moduleState}
      hasUnsavedChanges={hasUnsavedChanges}
      hasDraft={hasDraft}
      validationErrors={validationErrors}
      isEnabled={isEnabled}
      canEnable={canEnable}
      enableBlockReason={enableBlockReason}
      onClose={onClose}
      onToggleModule={handleToggleModule}
      onContinueDraft={handleContinueDraft}
      onDiscardDraft={handleDiscardDraft}
      onSaveChanges={handleSaveChanges}
      onPublish={handlePublish}
      onRequestApproval={handleRequestApproval}
      onRollback={handleRollback}
      userTier="T2"
      activeUsers24h={48200}
    >
      <div className="p-6 space-y-6">
        {/* Configuration Content */}
        <section>
          <h3 className="text-lg font-semibold text-[#1E293B] mb-4">Vendor Routing</h3>
          <div className="space-y-3">
            <div className="bg-[#F8FAFC] border border-[#E2E8F0] rounded-lg p-4">
              <label className="text-sm font-medium text-[#1E293B] mb-2 block">
                Primary Vendor
              </label>
              <select
                value={primaryVendor}
                onChange={(e) => {
                  setPrimaryVendor(e.target.value);
                  handleConfigChange();
                }}
                className="w-full px-3 py-2 border border-[#E2E8F0] rounded"
              >
                <option value="">Select vendor...</option>
                <option value="amadeus">Amadeus</option>
                <option value="tbo">TBO Holidays</option>
                <option value="goibibo">Goibibo</option>
              </select>
            </div>

            <div className="bg-[#F8FAFC] border border-[#E2E8F0] rounded-lg p-4">
              <label className="text-sm font-medium text-[#1E293B] mb-2 block">
                Fallback Vendor
              </label>
              <select
                value={fallbackVendor}
                onChange={(e) => {
                  setFallbackVendor(e.target.value);
                  handleConfigChange();
                }}
                className="w-full px-3 py-2 border border-[#E2E8F0] rounded"
              >
                <option value="">Select vendor...</option>
                <option value="amadeus">Amadeus</option>
                <option value="tbo">TBO Holidays</option>
                <option value="goibibo">Goibibo</option>
              </select>
            </div>
          </div>
        </section>

        <section>
          <h3 className="text-lg font-semibold text-[#1E293B] mb-4">Business Rules</h3>
          <div className="bg-[#F8FAFC] border border-[#E2E8F0] rounded-lg p-4">
            <label className="text-sm font-medium text-[#1E293B] mb-2 block">
              Platform Markup (%)
            </label>
            <div className="flex items-center gap-4">
              <input
                type="number"
                value={platformMarkup}
                onChange={(e) => {
                  setPlatformMarkup(Number(e.target.value));
                  handleConfigChange();
                }}
                step="0.1"
                className="w-32 px-3 py-2 border border-[#E2E8F0] rounded font-mono"
              />
              <span className="text-sm text-[#475569]">%</span>
            </div>
            <div className="mt-2 text-xs text-[#94A3B8]">
              ← Inherited from Platform Default: 3.0%
            </div>
          </div>
        </section>

        {/* Runtime Behavior Explanation */}
        <section>
          <h3 className="text-lg font-semibold text-[#1E293B] mb-4">Runtime Behavior</h3>
          <div className="bg-[#1A56DB]/5 border border-[#1A56DB]/20 rounded-lg p-4">
            <div className="text-sm text-[#475569] space-y-2">
              <div className="font-medium text-[#1E293B]">Automatic Failover:</div>
              <ul className="ml-4 space-y-1 list-disc">
                <li>Primary vendor ({primaryVendor || 'not selected'}) is always tried first</li>
                <li>If primary fails or times out → fallback vendor ({fallbackVendor || 'not selected'}) is invoked automatically</li>
                <li>If both fail → user sees graceful error: "Service temporarily unavailable"</li>
                <li>All failures are logged to Ops Dashboard for incident analysis</li>
              </ul>
            </div>
          </div>
        </section>
      </div>
    </ModuleDetailWrapper>
  );
}
