import { useState } from 'react';
import React from 'react';
import { CheckCircle, XCircle, Clock, ArrowRight, AlertCircle, ChevronDown, ChevronRight, MessageSquare, User, FileText, Eye } from 'lucide-react';

interface ApprovalItem {
  id: string;
  type: 'vendor-addition' | 'config-change' | 'category-mapping' | 'entity-config' | 'toggle-disable';
  title: string;
  submittedBy: string;
  submittedRole: string;
  submittedAt: string;
  assignedTo: string;
  status: 'pending' | 'under-review' | 'approved' | 'rejected' | 'changes-requested';
  priority: 'high' | 'medium' | 'low';
  entity?: string;
  module?: string;
  changes: string[];
}

export function ApprovalsFlow() {
  const [selectedApproval, setSelectedApproval] = useState<ApprovalItem | null>(null);
  const [showActionModal, setShowActionModal] = useState<'approve' | 'reject' | 'request-changes' | null>(null);
  const [expandedRow, setExpandedRow] = useState<string | null>(null);
  const [rejectReason, setRejectReason] = useState('');

  const approvals: ApprovalItem[] = [
    {
      id: 'APR-2026-0001',
      type: 'vendor-addition',
      title: 'Add New Vendor: MakeMyTrip Flights API',
      submittedBy: 'Priya K.',
      submittedRole: 'Ops Manager (T2)',
      submittedAt: 'Feb 22, 2026 · 14:32 IST',
      assignedTo: 'Rahul M. (Platform Admin)',
      status: 'pending',
      priority: 'high',
      entity: 'Platform',
      module: 'Flights',
      changes: [
        'Vendor: MakeMyTrip Flights API',
        'API URL: https://api.makemytrip.com/flights/v1/',
        'Auth: API Key',
        'Airline Coverage: All'
      ]
    },
    {
      id: 'APR-2026-0002',
      type: 'config-change',
      title: 'Update Margin Floor: SBI Rewardz EGV',
      submittedBy: 'Arjun S.',
      submittedRole: 'Catalog Ops (T3)',
      submittedAt: 'Feb 22, 2026 · 12:15 IST',
      assignedTo: 'Rahul M. (Platform Admin)',
      status: 'under-review',
      priority: 'medium',
      entity: 'SBI Rewardz',
      module: 'EGV',
      changes: [
        'Margin Floor: 6.0% → 8.0%',
        'Reason: Vendor cost increase'
      ]
    },
    {
      id: 'APR-2026-0003',
      type: 'toggle-disable',
      title: 'Disable Flights Module: ICICI iMobile',
      submittedBy: 'Priya K.',
      submittedRole: 'Ops Manager (T2)',
      submittedAt: 'Feb 22, 2026 · 09:42 IST',
      assignedTo: 'Rahul M. (Platform Admin)',
      status: 'changes-requested',
      priority: 'high',
      entity: 'ICICI iMobile',
      module: 'Flights',
      changes: [
        'Action: Disable Module',
        'Impact: 3,482 active users affected',
        'Migration plan required'
      ]
    },
    {
      id: 'APR-2026-0004',
      type: 'category-mapping',
      title: 'New Category Mapping: Electronics → EGV',
      submittedBy: 'Arjun S.',
      submittedRole: 'Catalog Ops (T3)',
      submittedAt: 'Feb 21, 2026 · 18:20 IST',
      assignedTo: 'Rahul M. (Platform Admin)',
      status: 'approved',
      priority: 'low',
      entity: 'Platform',
      module: 'EGV',
      changes: [
        'Platform Category: Electronics',
        'Mapped Vendors: Woohoo (42 products), QwikCilver (38 products)',
        'Display Order: 5'
      ]
    },
    {
      id: 'APR-2026-0005',
      type: 'entity-config',
      title: 'Entity Configuration: Axis Rewards Hotels',
      submittedBy: 'Priya K.',
      submittedRole: 'Ops Manager (T2)',
      submittedAt: 'Feb 21, 2026 · 16:05 IST',
      assignedTo: 'Rahul M. (Platform Admin)',
      status: 'rejected',
      priority: 'medium',
      entity: 'Axis Rewards',
      module: 'Hotels',
      changes: [
        'Primary Vendor: Hotelbeds',
        'Min Star Rating: 3★',
        'Markup: 4.5%'
      ]
    }
  ];

  const getStatusColor = (status: ApprovalItem['status']) => {
    switch (status) {
      case 'pending': return 'bg-[#FEF3C7] text-[#D97706]';
      case 'under-review': return 'bg-[#DBEAFE] text-[#1A56DB]';
      case 'approved': return 'bg-[#D1FAE5] text-[#059669]';
      case 'rejected': return 'bg-[#FEE2E2] text-[#DC2626]';
      case 'changes-requested': return 'bg-[#EDE9FE] text-[#7C3AED]';
    }
  };

  const getStatusText = (status: ApprovalItem['status']) => {
    switch (status) {
      case 'pending': return 'Pending Review';
      case 'under-review': return 'Under Review';
      case 'approved': return 'Approved';
      case 'rejected': return 'Rejected';
      case 'changes-requested': return 'Changes Requested';
    }
  };

  const getPriorityColor = (priority: ApprovalItem['priority']) => {
    switch (priority) {
      case 'high': return 'text-[#DC2626]';
      case 'medium': return 'text-[#D97706]';
      case 'low': return 'text-[#64748B]';
    }
  };

  const handleAction = (action: 'approve' | 'reject' | 'request-changes') => {
    setShowActionModal(null);
    setSelectedApproval(null);
    setRejectReason('');
    // In real app, would make API call here
  };

  return (
    <div className="flex-1 overflow-auto bg-[#F8FAFC]">
      {/* Page Header */}
      <div className="bg-white border-b border-[#E2E8F0] px-8 py-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-[24px] font-bold text-[#0F172A]">Approvals</h1>
            <p className="text-[14px] text-[#64748B] mt-1">Review and approve configuration changes, vendor additions, and module toggles</p>
          </div>
          <div className="flex items-center gap-2">
            <button className="h-[36px] px-4 border border-[#E2E8F0] rounded-md text-[14px] text-[#334155] hover:bg-[#F8FAFC] flex items-center gap-2">
              <ChevronDown className="w-4 h-4" />
              Filter by Status
            </button>
            <button className="h-[36px] px-4 border border-[#E2E8F0] rounded-md text-[14px] text-[#334155] hover:bg-[#F8FAFC] flex items-center gap-2">
              <ChevronDown className="w-4 h-4" />
              Filter by Module
            </button>
          </div>
        </div>
      </div>

      <div className="p-8 max-w-[1600px] mx-auto">
        {/* Stats */}
        <div className="grid grid-cols-4 gap-6 mb-6">
          {[
            { label: 'Pending Review', value: '2', color: 'text-[#D97706]' },
            { label: 'Under Review', value: '1', color: 'text-[#1A56DB]' },
            { label: 'Approved (7d)', value: '24', color: 'text-[#059669]' },
            { label: 'Avg Review Time', value: '4.2h', color: 'text-[#334155]' }
          ].map((stat, idx) => (
            <div key={stat.label} className="bg-white rounded-lg border border-[#E2E8F0] p-6" style={{ boxShadow: '0 1px 3px rgba(0,0,0,0.08)' }}>
              <div className="text-[12px] font-semibold text-[#64748B] uppercase tracking-wide mb-2">{stat.label}</div>
              <div className={`text-[32px] font-[800] ${stat.color}`}>{stat.value}</div>
            </div>
          ))}
        </div>

        {/* Approval Flow Diagram */}
        <div className="bg-white rounded-lg border border-[#E2E8F0] p-8 mb-6" style={{ boxShadow: '0 1px 3px rgba(0,0,0,0.08)' }}>
          <h2 className="text-[18px] font-semibold text-[#334155] mb-6">Approval Workflow</h2>
          
          {/* Swimlanes */}
          <div className="space-y-6">
            {/* Header */}
            <div className="grid grid-cols-[160px_1fr] gap-4">
              <div className="text-[12px] font-semibold text-[#64748B] uppercase tracking-wide">Actor</div>
              <div className="text-[12px] font-semibold text-[#64748B] uppercase tracking-wide">Process Flow</div>
            </div>

            {/* Lane 1: Ops Manager / Catalog Ops */}
            <div className="grid grid-cols-[160px_1fr] gap-4 border-t border-[#E2E8F0] pt-6">
              <div className="flex items-start gap-2">
                <div className="w-10 h-10 rounded-full bg-[#1A56DB]/10 flex items-center justify-center text-[#1A56DB] font-semibold text-[13px]">
                  OM
                </div>
                <div>
                  <div className="font-semibold text-[14px] text-[#334155]">Ops / Catalog</div>
                  <div className="text-[12px] text-[#64748B]">T2 / T3</div>
                </div>
              </div>
              
              <div className="flex items-center gap-3">
                <div className="flex-shrink-0 w-44">
                  <div className="border-2 border-[#1A56DB] bg-[#EFF6FF] rounded-lg p-4">
                    <div className="flex items-center gap-2 mb-2">
                      <FileText className="w-4 h-4 text-[#1A56DB]" />
                      <div className="text-[10px] font-semibold text-[#64748B] uppercase">Step 1</div>
                    </div>
                    <div className="text-[13px] font-semibold text-[#334155] mb-1">Action Trigger</div>
                    <div className="text-[11px] text-[#64748B]">Vendor add, config change, etc.</div>
                  </div>
                </div>

                <ArrowRight className="w-5 h-5 text-[#94A3B8] flex-shrink-0" />

                <div className="flex-shrink-0 w-44">
                  <div className="border-2 border-[#1A56DB] bg-[#EFF6FF] rounded-lg p-4">
                    <div className="flex items-center gap-2 mb-2">
                      <FileText className="w-4 h-4 text-[#1A56DB]" />
                      <div className="text-[10px] font-semibold text-[#64748B] uppercase">Step 2</div>
                    </div>
                    <div className="text-[13px] font-semibold text-[#334155] mb-1">Submit for Approval</div>
                    <div className="text-[11px] text-[#64748B]">Auto-assigned to T1</div>
                  </div>
                </div>
              </div>
            </div>

            {/* Lane 2: System Decision */}
            <div className="grid grid-cols-[160px_1fr] gap-4 border-t border-[#E2E8F0] pt-6">
              <div className="flex items-start gap-2">
                <div className="w-10 h-10 rounded-full bg-[#94A3B8]/10 flex items-center justify-center">
                  <AlertCircle className="w-5 h-5 text-[#94A3B8]" />
                </div>
                <div>
                  <div className="font-semibold text-[14px] text-[#334155]">System</div>
                  <div className="text-[12px] text-[#64748B]">Auto-Check</div>
                </div>
              </div>
              
              <div className="flex items-center gap-3">
                <div className="flex-shrink-0 w-44">
                  <div className="border-2 border-[#D97706] bg-[#FEF3C7]/30 rounded-lg p-4 relative">
                    <div className="absolute -top-3 left-1/2 -translate-x-1/2 w-0 h-0 border-l-[8px] border-r-[8px] border-b-[8px] border-l-transparent border-r-transparent border-b-[#D97706]" />
                    <div className="flex items-center gap-2 mb-2">
                      <AlertCircle className="w-4 h-4 text-[#D97706]" />
                      <div className="text-[10px] font-semibold text-[#D97706] uppercase">Decision</div>
                    </div>
                    <div className="text-[13px] font-semibold text-[#334155] mb-1">Impact Check</div>
                    <div className="text-[11px] text-[#64748B]">Dependency validation</div>
                  </div>
                </div>

                <div className="flex flex-col gap-1">
                  <div className="flex items-center gap-2">
                    <CheckCircle className="w-4 h-4 text-[#059669]" />
                    <span className="text-[11px] text-[#059669] font-medium">Pass → Review</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <XCircle className="w-4 h-4 text-[#DC2626]" />
                    <span className="text-[11px] text-[#DC2626] font-medium">Fail → Auto-reject</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Lane 3: Platform Admin */}
            <div className="grid grid-cols-[160px_1fr] gap-4 border-t border-[#E2E8F0] pt-6">
              <div className="flex items-start gap-2">
                <div className="w-10 h-10 rounded-full bg-[#7C3AED]/10 flex items-center justify-center text-[#7C3AED] font-semibold text-[13px]">
                  PA
                </div>
                <div>
                  <div className="font-semibold text-[14px] text-[#334155]">Platform Admin</div>
                  <div className="text-[12px] text-[#64748B]">T1</div>
                </div>
              </div>
              
              <div className="flex items-center gap-3">
                <div className="flex-shrink-0 w-44">
                  <div className="border-2 border-[#7C3AED] bg-[#EDE9FE] rounded-lg p-4">
                    <div className="flex items-center gap-2 mb-2">
                      <Eye className="w-4 h-4 text-[#7C3AED]" />
                      <div className="text-[10px] font-semibold text-[#64748B] uppercase">Step 3</div>
                    </div>
                    <div className="text-[13px] font-semibold text-[#334155] mb-1">Review Stage</div>
                    <div className="text-[11px] text-[#64748B]">Inspect changes</div>
                  </div>
                </div>

                <ArrowRight className="w-5 h-5 text-[#94A3B8] flex-shrink-0" />

                <div className="flex-shrink-0 w-44">
                  <div className="border-2 border-[#D97706] bg-[#FEF3C7]/30 rounded-lg p-4 relative">
                    <div className="absolute -top-3 left-1/2 -translate-x-1/2 w-0 h-0 border-l-[8px] border-r-[8px] border-b-[8px] border-l-transparent border-r-transparent border-b-[#D97706]" />
                    <div className="flex items-center gap-2 mb-2">
                      <AlertCircle className="w-4 h-4 text-[#D97706]" />
                      <div className="text-[10px] font-semibold text-[#D97706] uppercase">Decision</div>
                    </div>
                    <div className="text-[13px] font-semibold text-[#334155] mb-1">Take Action</div>
                    <div className="text-[11px] text-[#64748B]">3 options</div>
                  </div>
                </div>

                <div className="flex flex-col gap-1">
                  <div className="flex items-center gap-2">
                    <CheckCircle className="w-4 h-4 text-[#059669]" />
                    <span className="text-[11px] text-[#059669] font-medium">Approve</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <XCircle className="w-4 h-4 text-[#DC2626]" />
                    <span className="text-[11px] text-[#DC2626] font-medium">Reject</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <MessageSquare className="w-4 h-4 text-[#7C3AED]" />
                    <span className="text-[11px] text-[#7C3AED] font-medium">Request Changes</span>
                  </div>
                </div>

                <ArrowRight className="w-5 h-5 text-[#94A3B8] flex-shrink-0" />

                <div className="flex-shrink-0 w-44">
                  <div className="border-2 border-[#059669] bg-[#D1FAE5] rounded-lg p-4">
                    <div className="flex items-center gap-2 mb-2">
                      <CheckCircle className="w-4 h-4 text-[#059669]" />
                      <div className="text-[10px] font-semibold text-[#64748B] uppercase">Step 4</div>
                    </div>
                    <div className="text-[13px] font-semibold text-[#334155] mb-1">Final Approval</div>
                    <div className="text-[11px] text-[#64748B]">Publish & log</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Approvals Table */}
        <div className="bg-white rounded-lg border border-[#E2E8F0]" style={{ boxShadow: '0 1px 3px rgba(0,0,0,0.08)' }}>
          <table className="w-full">
            <thead className="border-b border-[#E2E8F0] bg-[#F8FAFC]">
              <tr>
                <th className="text-left p-4 text-[12px] font-semibold text-[#64748B] uppercase tracking-wide w-8"></th>
                <th className="text-left p-4 text-[12px] font-semibold text-[#64748B] uppercase tracking-wide">Request</th>
                <th className="text-left p-4 text-[12px] font-semibold text-[#64748B] uppercase tracking-wide">Type</th>
                <th className="text-left p-4 text-[12px] font-semibold text-[#64748B] uppercase tracking-wide">Entity / Module</th>
                <th className="text-left p-4 text-[12px] font-semibold text-[#64748B] uppercase tracking-wide">Submitted By</th>
                <th className="text-left p-4 text-[12px] font-semibold text-[#64748B] uppercase tracking-wide">Status</th>
                <th className="text-left p-4 text-[12px] font-semibold text-[#64748B] uppercase tracking-wide">Priority</th>
                <th className="text-left p-4 text-[12px] font-semibold text-[#64748B] uppercase tracking-wide">Actions</th>
              </tr>
            </thead>
            <tbody>
              {approvals.flatMap((approval) => {
                const rows = [
                  <tr 
                    key={approval.id}
                    className="border-b border-[#E2E8F0] hover:bg-[#F8FAFC] cursor-pointer"
                    onClick={() => setExpandedRow(expandedRow === approval.id ? null : approval.id)}
                  >
                    <td className="p-4">
                      <button className="text-[#64748B] hover:text-[#334155]">
                        {expandedRow === approval.id ? (
                          <ChevronDown className="w-4 h-4" />
                        ) : (
                          <ChevronRight className="w-4 h-4" />
                        )}
                      </button>
                    </td>
                    <td className="p-4">
                      <div className="font-medium text-[14px] text-[#334155]">{approval.title}</div>
                      <div className="text-[12px] text-[#64748B] mt-1">{approval.id}</div>
                    </td>
                    <td className="p-4">
                      <span className="px-2 py-1 bg-[#F1F5F9] text-[#334155] text-[11px] rounded font-medium capitalize">
                        {approval.type.replace('-', ' ')}
                      </span>
                    </td>
                    <td className="p-4">
                      <div className="text-[14px] text-[#334155]">{approval.entity}</div>
                      {approval.module && <div className="text-[12px] text-[#64748B]">{approval.module}</div>}
                    </td>
                    <td className="p-4">
                      <div className="text-[14px] text-[#334155]">{approval.submittedBy}</div>
                      <div className="text-[12px] text-[#64748B]">{approval.submittedRole}</div>
                    </td>
                    <td className="p-4">
                      <span className={`px-2 py-1 ${getStatusColor(approval.status)} text-[11px] rounded font-semibold uppercase`}>
                        {getStatusText(approval.status)}
                      </span>
                    </td>
                    <td className="p-4">
                      <span className={`text-[13px] font-semibold uppercase ${getPriorityColor(approval.priority)}`}>
                        {approval.priority}
                      </span>
                    </td>
                    <td className="p-4">
                      {(approval.status === 'pending' || approval.status === 'under-review') && (
                        <div className="flex items-center gap-2">
                          <button
                            onClick={(e) => {
                              e.stopPropagation();
                              setSelectedApproval(approval);
                              setShowActionModal('approve');
                            }}
                            className="px-3 py-1.5 bg-[#059669] text-white rounded text-[12px] hover:bg-[#059669]/90 font-medium"
                          >
                            Approve
                          </button>
                          <button
                            onClick={(e) => {
                              e.stopPropagation();
                              setSelectedApproval(approval);
                              setShowActionModal('reject');
                            }}
                            className="px-3 py-1.5 border border-[#DC2626] text-[#DC2626] rounded text-[12px] hover:bg-[#FEE2E2] font-medium"
                          >
                            Reject
                          </button>
                        </div>
                      )}
                    </td>
                  </tr>
                ];

                // Add expanded row if this approval is expanded
                if (expandedRow === approval.id) {
                  rows.push(
                    <tr key={`${approval.id}-expanded`} className="bg-[#F8FAFC] border-b border-[#E2E8F0]">
                      <td colSpan={8} className="p-6">
                        <div className="grid grid-cols-2 gap-6">
                          <div>
                            <h4 className="text-[14px] font-semibold text-[#334155] mb-3">Changes Requested</h4>
                            <div className="bg-white border border-[#E2E8F0] rounded-lg p-4">
                              <ul className="space-y-2">
                                {approval.changes.map((change, idx) => (
                                  <li key={idx} className="text-[13px] text-[#334155] flex items-start gap-2">
                                    <span className="text-[#1A56DB] mt-1">•</span>
                                    <span>{change}</span>
                                  </li>
                                ))}
                              </ul>
                            </div>
                          </div>

                          <div>
                            <h4 className="text-[14px] font-semibold text-[#334155] mb-3">Submission Details</h4>
                            <div className="bg-white border border-[#E2E8F0] rounded-lg p-4 space-y-3">
                              <div className="flex justify-between text-[13px]">
                                <span className="text-[#64748B]">Submitted:</span>
                                <span className="text-[#334155] font-medium">{approval.submittedAt}</span>
                              </div>
                              <div className="flex justify-between text-[13px]">
                                <span className="text-[#64748B]">Assigned To:</span>
                                <span className="text-[#334155] font-medium">{approval.assignedTo}</span>
                              </div>
                              <div className="flex justify-between text-[13px]">
                                <span className="text-[#64748B]">Request ID:</span>
                                <span className="text-[#334155] font-mono">{approval.id}</span>
                              </div>
                            </div>

                            {(approval.status === 'pending' || approval.status === 'under-review') && (
                              <div className="mt-4 flex gap-2">
                                <button
                                  onClick={() => {
                                    setSelectedApproval(approval);
                                    setShowActionModal('request-changes');
                                  }}
                                  className="flex-1 h-[36px] border-2 border-[#7C3AED] text-[#7C3AED] rounded-md hover:bg-[#EDE9FE] font-medium text-[14px] flex items-center justify-center gap-2"
                                >
                                  <MessageSquare className="w-4 h-4" />
                                  Request Changes
                                </button>
                              </div>
                            )}
                          </div>
                        </div>
                      </td>
                    </tr>
                  );
                }

                return rows;
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* Action Modals */}
      {showActionModal && selectedApproval && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-8" onClick={() => setShowActionModal(null)}>
          <div className="bg-white rounded-lg w-full max-w-2xl" onClick={(e) => e.stopPropagation()}>
            <div className="border-b border-[#E2E8F0] p-6">
              <h2 className="text-[20px] font-bold text-[#0F172A]">
                {showActionModal === 'approve' && 'Approve Request'}
                {showActionModal === 'reject' && 'Reject Request'}
                {showActionModal === 'request-changes' && 'Request Changes'}
              </h2>
              <p className="text-[14px] text-[#64748B] mt-1">{selectedApproval.title}</p>
            </div>

            <div className="p-6">
              <div className="bg-[#F8FAFC] border border-[#E2E8F0] rounded-lg p-4 mb-4">
                <div className="text-[13px] font-semibold text-[#334155] mb-2">Summary:</div>
                <ul className="space-y-1">
                  {selectedApproval.changes.map((change, idx) => (
                    <li key={idx} className="text-[13px] text-[#64748B]">• {change}</li>
                  ))}
                </ul>
              </div>

              {showActionModal !== 'approve' && (
                <div>
                  <label className="block text-[14px] font-medium text-[#334155] mb-2">
                    {showActionModal === 'reject' ? 'Rejection Reason *' : 'Change Request Comments *'}
                  </label>
                  <textarea
                    value={rejectReason}
                    onChange={(e) => setRejectReason(e.target.value)}
                    placeholder="Provide detailed feedback..."
                    rows={4}
                    className="w-full px-4 py-3 border border-[#E2E8F0] rounded-md text-[14px]"
                  />
                </div>
              )}

              {showActionModal === 'approve' && (
                <div className="bg-[#D1FAE5] border border-[#059669]/20 rounded-lg p-4 flex items-start gap-3">
                  <CheckCircle className="w-5 h-5 text-[#059669] flex-shrink-0 mt-0.5" />
                  <div className="text-[13px] text-[#334155]">
                    <div className="font-semibold mb-1">This action will:</div>
                    <ul className="space-y-1">
                      <li>• Publish configuration changes immediately</li>
                      <li>• Create audit log entry</li>
                      <li>• Notify submitter of approval</li>
                      <li>• Enable rollback from Change Log</li>
                    </ul>
                  </div>
                </div>
              )}

              {showActionModal === 'reject' && (
                <div className="bg-[#FEE2E2] border border-[#DC2626]/20 rounded-lg p-4 mt-4 flex items-start gap-3">
                  <XCircle className="w-5 h-5 text-[#DC2626] flex-shrink-0 mt-0.5" />
                  <div className="text-[13px] text-[#334155]">
                    This request will be rejected and the submitter will be notified via email.
                  </div>
                </div>
              )}
            </div>

            <div className="border-t border-[#E2E8F0] p-6 flex items-center justify-end gap-3">
              <button
                onClick={() => setShowActionModal(null)}
                className="h-[40px] px-6 border border-[#E2E8F0] text-[#334155] rounded-md hover:bg-[#F8FAFC]"
              >
                Cancel
              </button>
              <button
                onClick={() => handleAction(showActionModal)}
                disabled={showActionModal !== 'approve' && !rejectReason.trim()}
                className={`h-[40px] px-6 rounded-md font-medium flex items-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed
                  ${showActionModal === 'approve' ? 'bg-[#059669] text-white hover:bg-[#059669]/90' : 
                    showActionModal === 'reject' ? 'bg-[#DC2626] text-white hover:bg-[#DC2626]/90' :
                    'bg-[#7C3AED] text-white hover:bg-[#7C3AED]/90'}
                `}
              >
                {showActionModal === 'approve' && <><CheckCircle className="w-4 h-4" /> Approve & Publish</>}
                {showActionModal === 'reject' && <><XCircle className="w-4 h-4" /> Reject Request</>}
                {showActionModal === 'request-changes' && <><MessageSquare className="w-4 h-4" /> Send Back</>}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}