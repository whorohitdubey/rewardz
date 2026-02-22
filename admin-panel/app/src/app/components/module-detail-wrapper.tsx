import { useState, ReactNode } from 'react';
import { X, AlertTriangle, Clock, CheckCircle, XCircle, Lock, ArrowLeft, Save, RotateCcw } from 'lucide-react';

export type ModuleState = 
  | 'loading' 
  | 'empty' 
  | 'draft-exists' 
  | 'live' 
  | 'validation-error' 
  | 'permission-denied' 
  | 'vendor-down' 
  | 'approval-pending' 
  | 'rollback-in-progress';

interface ModuleDetailWrapperProps {
  moduleName: string;
  entityName: string;
  state: ModuleState;
  hasUnsavedChanges: boolean;
  hasDraft: boolean;
  validationErrors: string[];
  isEnabled: boolean;
  canEnable: boolean;
  enableBlockReason?: string;
  children: ReactNode;
  onClose: () => void;
  onToggleModule: (enabled: boolean) => void;
  onContinueDraft: () => void;
  onDiscardDraft: () => void;
  onSaveChanges: () => void;
  onPublish: () => void;
  onRequestApproval: () => void;
  onRollback?: () => void;
  userTier: 'T1' | 'T2' | 'T3' | 'T4' | 'T5';
  activeUsers24h: number;
}

export function ModuleDetailWrapper({
  moduleName,
  entityName,
  state,
  hasUnsavedChanges,
  hasDraft,
  validationErrors,
  isEnabled,
  canEnable,
  enableBlockReason,
  children,
  onClose,
  onToggleModule,
  onContinueDraft,
  onDiscardDraft,
  onSaveChanges,
  onPublish,
  onRequestApproval,
  onRollback,
  userTier,
  activeUsers24h
}: ModuleDetailWrapperProps) {
  const [showDisableModal, setShowDisableModal] = useState(false);
  const [showPublishModal, setShowPublishModal] = useState(false);
  const [showRollbackModal, setShowRollbackModal] = useState(false);

  // Loading State
  if (state === 'loading') {
    return (
      <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
        <div className="bg-white rounded-lg p-12 text-center">
          <div className="w-16 h-16 border-4 border-[#1A56DB] border-t-transparent rounded-full animate-spin mx-auto mb-4" />
          <div className="text-lg font-semibold text-[#1E293B]">Loading {moduleName} Configuration...</div>
        </div>
      </div>
    );
  }

  // Permission Denied State
  if (state === 'permission-denied') {
    return (
      <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-8">
        <div className="bg-white rounded-lg w-full max-w-2xl p-12 text-center">
          <Lock className="w-16 h-16 text-[#DC2626] mx-auto mb-4" />
          <h2 className="text-2xl font-bold text-[#1E293B] mb-2">Access Denied</h2>
          <p className="text-[#475569] mb-6">
            You don't have permission to configure this module. Required tier: T2 or above.
          </p>
          <button onClick={onClose} className="px-6 py-2 bg-[#1A56DB] text-white rounded hover:bg-[#1A56DB]/90">
            Back to Entity
          </button>
        </div>
      </div>
    );
  }

  // Approval Pending State
  if (state === 'approval-pending') {
    return (
      <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-8">
        <div className="bg-white rounded-lg w-full max-w-2xl p-12 text-center">
          <Clock className="w-16 h-16 text-[#D97706] mx-auto mb-4" />
          <h2 className="text-2xl font-bold text-[#1E293B] mb-2">Approval Pending</h2>
          <p className="text-[#475569] mb-6">
            Changes to {moduleName} are awaiting T1 Admin approval. You'll be notified once approved.
          </p>
          <div className="bg-[#F8FAFC] rounded-lg p-4 mb-6 text-left">
            <div className="text-sm text-[#475569] space-y-2">
              <div className="flex justify-between">
                <span>Requested by:</span>
                <span className="font-medium text-[#1E293B]">You</span>
              </div>
              <div className="flex justify-between">
                <span>Submitted:</span>
                <span className="font-medium text-[#1E293B]">15 minutes ago</span>
              </div>
              <div className="flex justify-between">
                <span>Approver:</span>
                <span className="font-medium text-[#1E293B]">Ops Manager (T1)</span>
              </div>
            </div>
          </div>
          <button onClick={onClose} className="px-6 py-2 bg-[#1A56DB] text-white rounded hover:bg-[#1A56DB]/90">
            Back to Entity
          </button>
        </div>
      </div>
    );
  }

  // Rollback In Progress State
  if (state === 'rollback-in-progress') {
    return (
      <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
        <div className="bg-white rounded-lg p-12 text-center">
          <RotateCcw className="w-16 h-16 text-[#1A56DB] animate-spin mx-auto mb-4" />
          <div className="text-lg font-semibold text-[#1E293B] mb-2">Rolling Back Configuration...</div>
          <div className="text-sm text-[#475569]">Restoring previous state</div>
        </div>
      </div>
    );
  }

  // Vendor Down State
  if (state === 'vendor-down') {
    return (
      <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-8">
        <div className="bg-white rounded-lg w-full max-w-2xl p-12 text-center">
          <XCircle className="w-16 h-16 text-[#DC2626] mx-auto mb-4" />
          <h2 className="text-2xl font-bold text-[#1E293B] mb-2">All Vendors Down</h2>
          <p className="text-[#475569] mb-6">
            All configured vendors for {moduleName} are currently down. Module configuration is temporarily unavailable.
          </p>
          <div className="bg-[#DC2626]/10 border border-[#DC2626]/20 rounded-lg p-4 mb-6">
            <div className="text-sm text-[#475569] text-left">
              This module is currently disabled for end users. Configure a healthy vendor to restore service.
            </div>
          </div>
          <button onClick={onClose} className="px-6 py-2 bg-[#1A56DB] text-white rounded hover:bg-[#1A56DB]/90">
            Back to Entity
          </button>
        </div>
      </div>
    );
  }

  // Empty Config State
  if (state === 'empty') {
    return (
      <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-8">
        <div className="bg-white rounded-lg w-full max-w-3xl">
          <div className="p-6 border-b border-[#E2E8F0] flex items-center justify-between">
            <h2 className="text-xl font-bold text-[#1E293B]">{moduleName} Module Setup</h2>
            <button onClick={onClose} className="text-[#94A3B8] hover:text-[#1E293B]">
              <X className="w-5 h-5" />
            </button>
          </div>
          <div className="p-12 text-center">
            <div className="w-16 h-16 bg-[#1A56DB]/10 rounded-full flex items-center justify-center mx-auto mb-4">
              <AlertTriangle className="w-8 h-8 text-[#1A56DB]" />
            </div>
            <h3 className="text-lg font-semibold text-[#1E293B] mb-2">
              {moduleName} Not Configured
            </h3>
            <p className="text-[#475569] mb-6">
              Configure {moduleName} module for {entityName} to enable it for users
            </p>
            <div className="bg-[#F8FAFC] rounded-lg p-4 mb-6 text-left">
              <div className="text-sm text-[#475569]">
                <div className="font-medium text-[#1E293B] mb-2">Required Steps:</div>
                <ul className="space-y-1 ml-4 list-disc">
                  <li>Configure at least one primary vendor</li>
                  <li>Set business rules and constraints</li>
                  <li>Review and publish configuration</li>
                </ul>
              </div>
            </div>
            <button className="px-6 py-2 bg-[#1A56DB] text-white rounded hover:bg-[#1A56DB]/90">
              Start Configuration
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <>
      <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-8">
        <div className="bg-white rounded-lg w-full max-w-6xl max-h-[90vh] overflow-hidden flex flex-col">
          {/* Header */}
          <div className="p-6 border-b border-[#E2E8F0]">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-3">
                <button onClick={onClose} className="text-[#94A3B8] hover:text-[#1E293B]">
                  <ArrowLeft className="w-5 h-5" />
                </button>
                <div>
                  <h2 className="text-xl font-bold text-[#1E293B]">{moduleName} Module</h2>
                  <p className="text-sm text-[#475569] mt-1">{entityName}</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                {/* Module Toggle */}
                <div className="flex items-center gap-2">
                  <span className="text-sm text-[#475569]">
                    {isEnabled ? 'Enabled' : 'Disabled'}
                  </span>
                  <button
                    onClick={() => {
                      if (isEnabled) {
                        setShowDisableModal(true);
                      } else {
                        if (canEnable) {
                          onToggleModule(true);
                        }
                      }
                    }}
                    disabled={!isEnabled && !canEnable}
                    className={`
                      relative w-12 h-6 rounded-full transition-colors
                      ${isEnabled ? 'bg-[#059669]' : canEnable ? 'bg-[#E2E8F0]' : 'bg-[#E2E8F0] opacity-50 cursor-not-allowed'}
                    `}
                  >
                    <div className={`
                      absolute top-1 w-4 h-4 rounded-full bg-white transition-transform
                      ${isEnabled ? 'translate-x-7' : 'translate-x-1'}
                    `} />
                  </button>
                </div>
                <button onClick={onClose} className="text-[#94A3B8] hover:text-[#1E293B]">
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>

            {/* Enable Block Reason */}
            {!canEnable && !isEnabled && enableBlockReason && (
              <div className="bg-[#DC2626]/10 border border-[#DC2626]/20 rounded-lg p-3 flex items-start gap-2">
                <AlertTriangle className="w-5 h-5 text-[#DC2626] flex-shrink-0 mt-0.5" />
                <div className="text-sm text-[#475569]">
                  <span className="font-medium text-[#DC2626]">Cannot enable:</span> {enableBlockReason}
                </div>
              </div>
            )}

            {/* Draft Exists Banner */}
            {hasDraft && state === 'draft-exists' && (
              <div className="bg-[#D97706]/10 border border-[#D97706]/20 rounded-lg p-3 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <AlertTriangle className="w-5 h-5 text-[#D97706]" />
                  <span className="text-sm font-medium text-[#D97706]">
                    You have unpublished changes for this module
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    onClick={onDiscardDraft}
                    className="px-3 py-1 text-sm text-[#475569] hover:text-[#1E293B]"
                  >
                    Discard Draft
                  </button>
                  <button
                    onClick={onContinueDraft}
                    className="px-3 py-1 text-sm bg-[#D97706] text-white rounded hover:bg-[#D97706]/90"
                  >
                    Continue Editing
                  </button>
                </div>
              </div>
            )}

            {/* Validation Errors Banner */}
            {validationErrors.length > 0 && (
              <div className="bg-[#DC2626]/10 border border-[#DC2626]/20 rounded-lg p-3 mt-3">
                <div className="flex items-start gap-2">
                  <XCircle className="w-5 h-5 text-[#DC2626] flex-shrink-0 mt-0.5" />
                  <div className="flex-1">
                    <div className="text-sm font-medium text-[#DC2626] mb-2">
                      {validationErrors.length} validation {validationErrors.length === 1 ? 'error' : 'errors'} preventing publish
                    </div>
                    <ul className="text-sm text-[#475569] space-y-1">
                      {validationErrors.map((error, idx) => (
                        <li key={idx}>• {error}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Content */}
          <div className="flex-1 overflow-y-auto">
            {children}
          </div>

          {/* Sticky Footer - Unsaved Changes */}
          {hasUnsavedChanges && validationErrors.length === 0 && (
            <div className="border-t border-[#E2E8F0] p-4 bg-[#D97706]/10 flex items-center justify-between">
              <div className="flex items-center gap-2 text-[#D97706]">
                <AlertTriangle className="w-5 h-5" />
                <span className="text-sm font-medium">Unsaved changes</span>
              </div>
              <div className="flex items-center gap-2">
                <button
                  onClick={onSaveChanges}
                  className="px-4 py-2 text-[#475569] hover:text-[#1E293B] transition-colors"
                >
                  Save as Draft
                </button>
                <button
                  onClick={() => setShowPublishModal(true)}
                  className="px-4 py-2 bg-[#1A56DB] text-white rounded hover:bg-[#1A56DB]/90 transition-colors flex items-center gap-2"
                >
                  <Save className="w-4 h-4" />
                  Review & Publish
                </button>
              </div>
            </div>
          )}

          {/* Sticky Footer - Validation Errors */}
          {hasUnsavedChanges && validationErrors.length > 0 && (
            <div className="border-t border-[#DC2626] p-4 bg-[#DC2626]/10 flex items-center justify-between">
              <div className="flex items-center gap-2 text-[#DC2626]">
                <XCircle className="w-5 h-5" />
                <span className="text-sm font-medium">
                  Cannot publish: {validationErrors.length} validation {validationErrors.length === 1 ? 'error' : 'errors'}
                </span>
              </div>
              <button
                onClick={onSaveChanges}
                className="px-4 py-2 border border-[#E2E8F0] text-[#475569] bg-white rounded hover:bg-[#F8FAFC] transition-colors"
              >
                Save as Draft
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Disable Confirmation Modal */}
      {showDisableModal && (
        <DisableModuleModal
          moduleName={moduleName}
          entityName={entityName}
          activeUsers24h={activeUsers24h}
          onClose={() => setShowDisableModal(false)}
          onConfirm={() => {
            onToggleModule(false);
            setShowDisableModal(false);
          }}
        />
      )}

      {/* Publish Confirmation Modal */}
      {showPublishModal && (
        <PublishModal
          moduleName={moduleName}
          entityName={entityName}
          activeUsers24h={activeUsers24h}
          userTier={userTier}
          onClose={() => setShowPublishModal(false)}
          onPublish={() => {
            setShowPublishModal(false);
            onPublish();
          }}
          onRequestApproval={() => {
            setShowPublishModal(false);
            onRequestApproval();
          }}
        />
      )}

      {/* Rollback Modal */}
      {showRollbackModal && onRollback && (
        <RollbackModal
          moduleName={moduleName}
          onClose={() => setShowRollbackModal(false)}
          onConfirm={() => {
            setShowRollbackModal(false);
            onRollback();
          }}
        />
      )}
    </>
  );
}

function DisableModuleModal({ 
  moduleName, 
  entityName, 
  activeUsers24h, 
  onClose, 
  onConfirm 
}: { 
  moduleName: string; 
  entityName: string; 
  activeUsers24h: number; 
  onClose: () => void; 
  onConfirm: () => void; 
}) {
  return (
    <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-[60] p-8">
      <div className="bg-white rounded-lg w-full max-w-2xl">
        <div className="p-6 border-b border-[#E2E8F0]">
          <div className="flex items-center gap-3 mb-2">
            <AlertTriangle className="w-6 h-6 text-[#DC2626]" />
            <h2 className="text-xl font-bold text-[#1E293B]">Disable {moduleName} Module</h2>
          </div>
        </div>

        <div className="p-6 space-y-4">
          <div className="bg-[#DC2626]/5 border border-[#DC2626]/20 rounded-lg p-4">
            <h3 className="text-sm font-semibold text-[#1E293B] mb-3">Impact Preview</h3>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-[#475569]">Entity affected:</span>
                <span className="font-bold text-[#DC2626]">{entityName}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-[#475569]">Active users (24h):</span>
                <span className="font-bold text-[#DC2626]">{activeUsers24h.toLocaleString()}</span>
              </div>
            </div>
          </div>

          <div className="bg-[#F8FAFC] rounded-lg p-4">
            <h3 className="text-sm font-semibold text-[#1E293B] mb-2">What happens:</h3>
            <ul className="space-y-1 text-sm text-[#475569]">
              <li>• {moduleName} will be hidden from the marketplace</li>
              <li>• Users will not be able to access {moduleName} features</li>
              <li>• Configuration will be preserved and can be re-enabled</li>
              <li>• Change will be effective immediately</li>
            </ul>
          </div>
        </div>

        <div className="border-t border-[#E2E8F0] p-6 flex justify-between">
          <button onClick={onClose} className="px-4 py-2 text-[#475569] hover:text-[#1E293B]">
            Cancel
          </button>
          <button
            onClick={onConfirm}
            className="px-4 py-2 bg-[#DC2626] text-white rounded hover:bg-[#DC2626]/90"
          >
            Disable Module
          </button>
        </div>
      </div>
    </div>
  );
}

function PublishModal({
  moduleName,
  entityName,
  activeUsers24h,
  userTier,
  onClose,
  onPublish,
  onRequestApproval
}: {
  moduleName: string;
  entityName: string;
  activeUsers24h: number;
  userTier: 'T1' | 'T2' | 'T3' | 'T4' | 'T5';
  onClose: () => void;
  onPublish: () => void;
  onRequestApproval: () => void;
}) {
  const needsApproval = userTier !== 'T1';

  return (
    <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-[60] p-8">
      <div className="bg-white rounded-lg w-full max-w-3xl">
        <div className="p-6 border-b border-[#E2E8F0]">
          <h2 className="text-xl font-bold text-[#1E293B]">Review & Publish Changes</h2>
        </div>

        <div className="p-6 space-y-4">
          <div className="bg-[#F8FAFC] rounded-lg p-4">
            <h3 className="text-sm font-semibold text-[#1E293B] mb-3">Impact Summary</h3>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-[#475569]">Module:</span>
                <span className="font-bold">{moduleName}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-[#475569]">Entity:</span>
                <span className="font-bold">{entityName}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-[#475569]">Active users (24h):</span>
                <span className="font-bold">{activeUsers24h.toLocaleString()}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-[#475569]">Propagation time:</span>
                <span className="font-bold">~30 seconds</span>
              </div>
            </div>
          </div>

          {needsApproval && (
            <div className="bg-[#D97706]/10 border border-[#D97706]/20 rounded-lg p-4">
              <div className="flex items-start gap-3">
                <Clock className="w-5 h-5 text-[#D97706] flex-shrink-0 mt-0.5" />
                <div className="text-sm">
                  <div className="font-medium text-[#1E293B] mb-1">
                    T1 Admin Approval Required
                  </div>
                  <div className="text-[#475569]">
                    Your tier ({userTier}) requires approval from Ops Manager before changes go live. 
                    You'll be notified once approved.
                  </div>
                </div>
              </div>
            </div>
          )}

          <div className="bg-[#1A56DB]/5 border border-[#1A56DB]/20 rounded-lg p-4">
            <div className="flex items-start gap-3">
              <CheckCircle className="w-5 h-5 text-[#1A56DB] flex-shrink-0 mt-0.5" />
              <div className="text-sm text-[#475569]">
                Changes will apply immediately to all active searches and bookings. 
                Configuration can be rolled back from Change Log if needed.
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-[#E2E8F0] p-6 flex justify-between">
          <button onClick={onClose} className="px-4 py-2 text-[#475569] hover:text-[#1E293B]">
            Cancel
          </button>
          {needsApproval ? (
            <button
              onClick={onRequestApproval}
              className="px-4 py-2 bg-[#D97706] text-white rounded hover:bg-[#D97706]/90 flex items-center gap-2"
            >
              <Clock className="w-4 h-4" />
              Request Approval
            </button>
          ) : (
            <button
              onClick={onPublish}
              className="px-4 py-2 bg-[#059669] text-white rounded hover:bg-[#059669]/90 flex items-center gap-2"
            >
              <CheckCircle className="w-4 h-4" />
              Publish Now
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

function RollbackModal({ moduleName, onClose, onConfirm }: { moduleName: string; onClose: () => void; onConfirm: () => void }) {
  return (
    <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-[60] p-8">
      <div className="bg-white rounded-lg w-full max-w-2xl">
        <div className="p-6 border-b border-[#E2E8F0]">
          <h2 className="text-xl font-bold text-[#1E293B]">Rollback Configuration</h2>
        </div>

        <div className="p-6 space-y-4">
          <div className="bg-[#F8FAFC] rounded-lg p-4">
            <h3 className="text-sm font-semibold text-[#1E293B] mb-2">Rollback to:</h3>
            <div className="text-sm text-[#475569]">
              Version from Feb 19, 2026 14:23 (Before markup change)
            </div>
          </div>

          <div className="bg-[#D97706]/10 border border-[#D97706]/20 rounded-lg p-4">
            <div className="flex items-start gap-3">
              <AlertTriangle className="w-5 h-5 text-[#D97706] flex-shrink-0 mt-0.5" />
              <div className="text-sm text-[#475569]">
                Rolling back will restore the previous configuration and discard current changes. 
                This action is reversible from the Change Log.
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-[#E2E8F0] p-6 flex justify-between">
          <button onClick={onClose} className="px-4 py-2 text-[#475569] hover:text-[#1E293B]">
            Cancel
          </button>
          <button
            onClick={onConfirm}
            className="px-4 py-2 bg-[#D97706] text-white rounded hover:bg-[#D97706]/90 flex items-center gap-2"
          >
            <RotateCcw className="w-4 h-4" />
            Confirm Rollback
          </button>
        </div>
      </div>
    </div>
  );
}
