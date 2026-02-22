import { useState } from 'react';
import { Shield, Plus, Users, Check, X, Clock, Lock, Eye, Edit, Power, FileText, ChevronRight, ArrowRight, AlertTriangle } from 'lucide-react';

type RoleType = 'super-admin' | 'admin' | 'ops' | 'viewer' | 'finance';
type Permission = 'view' | 'create' | 'edit' | 'toggle' | 'approve-reject' | 'configure-entity' | 'add-vendor' | 'audit-logs';

interface Role {
  id: string;
  name: string;
  type: RoleType;
  usersCount: number;
  permissions: Record<string, Permission[]>;
  createdAt: string;
}

export function RolesAccessManagement() {
  const [showCreateRole, setShowCreateRole] = useState(false);
  const [activeTab, setActiveTab] = useState<'roles' | 'flows' | 'access-control'>('roles');
  const [newRole, setNewRole] = useState({
    name: '',
    type: 'ops' as RoleType,
    modules: [] as string[]
  });

  const roles: Role[] = [
    {
      id: 'role-1',
      name: 'Super Administrator',
      type: 'super-admin',
      usersCount: 2,
      permissions: {
        flights: ['view', 'create', 'edit', 'toggle', 'approve-reject', 'configure-entity', 'add-vendor', 'audit-logs'],
        hotels: ['view', 'create', 'edit', 'toggle', 'approve-reject', 'configure-entity', 'add-vendor', 'audit-logs'],
        egv: ['view', 'create', 'edit', 'toggle', 'approve-reject', 'configure-entity', 'add-vendor', 'audit-logs'],
        merchandise: ['view', 'create', 'edit', 'toggle', 'approve-reject', 'configure-entity', 'add-vendor', 'audit-logs']
      },
      createdAt: 'Jan 15, 2026'
    },
    {
      id: 'role-2',
      name: 'Platform Admin',
      type: 'admin',
      usersCount: 5,
      permissions: {
        flights: ['view', 'create', 'edit', 'toggle', 'approve-reject', 'configure-entity', 'audit-logs'],
        hotels: ['view', 'create', 'edit', 'toggle', 'approve-reject', 'configure-entity', 'audit-logs'],
        egv: ['view', 'create', 'edit', 'toggle', 'approve-reject', 'configure-entity', 'audit-logs'],
        merchandise: ['view', 'create', 'edit', 'toggle', 'approve-reject', 'configure-entity', 'audit-logs']
      },
      createdAt: 'Jan 15, 2026'
    },
    {
      id: 'role-3',
      name: 'Operations Manager',
      type: 'ops',
      usersCount: 12,
      permissions: {
        flights: ['view', 'create', 'edit', 'configure-entity'],
        hotels: ['view', 'create', 'edit', 'configure-entity'],
        egv: ['view', 'create', 'edit', 'configure-entity'],
        merchandise: ['view', 'create', 'edit', 'configure-entity']
      },
      createdAt: 'Jan 20, 2026'
    },
    {
      id: 'role-4',
      name: 'Catalog Operations',
      type: 'ops',
      usersCount: 8,
      permissions: {
        egv: ['view', 'create', 'edit'],
        merchandise: ['view', 'create', 'edit']
      },
      createdAt: 'Feb 1, 2026'
    },
    {
      id: 'role-5',
      name: 'Finance Viewer',
      type: 'finance',
      usersCount: 4,
      permissions: {
        flights: ['view', 'audit-logs'],
        hotels: ['view', 'audit-logs'],
        egv: ['view', 'audit-logs'],
        merchandise: ['view', 'audit-logs']
      },
      createdAt: 'Feb 10, 2026'
    }
  ];

  const modules = ['Flights', 'Hotels', 'EGV', 'Merchandise'];
  const permissions: { key: Permission; label: string; icon: any }[] = [
    { key: 'view', label: 'View', icon: Eye },
    { key: 'create', label: 'Create', icon: Plus },
    { key: 'edit', label: 'Edit', icon: Edit },
    { key: 'toggle', label: 'Toggle Enable/Disable', icon: Power },
    { key: 'approve-reject', label: 'Approve/Reject', icon: Check },
    { key: 'configure-entity', label: 'Configure Entity', icon: Shield },
    { key: 'add-vendor', label: 'Add Vendor', icon: Plus },
    { key: 'audit-logs', label: 'Access Audit Logs', icon: FileText }
  ];

  const getRoleColor = (type: RoleType) => {
    switch (type) {
      case 'super-admin': return { bg: 'bg-[#DC2626]', text: 'text-[#DC2626]', bgLight: 'bg-[#FEE2E2]' };
      case 'admin': return { bg: 'bg-[#7C3AED]', text: 'text-[#7C3AED]', bgLight: 'bg-[#EDE9FE]' };
      case 'ops': return { bg: 'bg-[#1A56DB]', text: 'text-[#1A56DB]', bgLight: 'bg-[#EFF6FF]' };
      case 'viewer': return { bg: 'bg-[#64748B]', text: 'text-[#64748B]', bgLight: 'bg-[#F1F5F9]' };
      case 'finance': return { bg: 'bg-[#059669]', text: 'text-[#059669]', bgLight: 'bg-[#D1FAE5]' };
    }
  };

  return (
    <div className="flex-1 overflow-auto bg-[#F8FAFC]">
      {/* Page Header */}
      <div className="bg-white border-b border-[#E2E8F0] px-8 py-6">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-[#7C3AED]/10 rounded-lg flex items-center justify-center">
              <Shield className="w-5 h-5 text-[#7C3AED]" />
            </div>
            <div>
              <h1 className="text-[24px] font-bold text-[#0F172A]">Roles & Access Management</h1>
              <p className="text-[14px] text-[#64748B] mt-0.5">Configure role-based access control and permissions</p>
            </div>
          </div>
          <button 
            onClick={() => setShowCreateRole(true)}
            className="h-[40px] px-4 bg-[#7C3AED] text-white rounded-md hover:bg-[#7C3AED]/90 transition-colors flex items-center gap-2"
          >
            <Plus className="w-4 h-4" />
            Create Role
          </button>
        </div>
      </div>

      <div className="p-8 max-w-[1600px] mx-auto">
        {/* Tabs */}
        <div className="flex items-center gap-2 mb-6 border-b border-[#E2E8F0]">
          {[
            { id: 'roles', label: 'Roles & Permissions' },
            { id: 'flows', label: 'Approval Flows' },
            { id: 'access-control', label: 'Access Control' }
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={`px-4 py-3 text-[14px] font-medium border-b-2 transition-colors ${
                activeTab === tab.id
                  ? 'border-[#7C3AED] text-[#7C3AED]'
                  : 'border-transparent text-[#64748B] hover:text-[#334155]'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {activeTab === 'roles' && (
          <div className="space-y-6">
            {/* Stats */}
            <div className="grid grid-cols-4 gap-6">
              {[
                { label: 'Total Roles', value: '5', icon: Shield, color: 'text-[#7C3AED]' },
                { label: 'Total Users', value: '31', icon: Users, color: 'text-[#1A56DB]' },
                { label: 'Super Admins', value: '2', icon: Shield, color: 'text-[#DC2626]' },
                { label: 'Pending Access', value: '3', icon: Clock, color: 'text-[#D97706]' }
              ].map((stat, idx) => (
                <div key={idx} className="bg-white rounded-lg border border-[#E2E8F0] p-6" style={{ boxShadow: '0 1px 3px rgba(0,0,0,0.08)' }}>
                  <div className="flex items-center justify-between mb-2">
                    <div className="text-[12px] font-semibold text-[#64748B] uppercase tracking-wide">{stat.label}</div>
                    <stat.icon className={`w-5 h-5 ${stat.color}`} />
                  </div>
                  <div className={`text-[32px] font-[800] ${stat.color}`}>{stat.value}</div>
                </div>
              ))}
            </div>

            {/* Roles List */}
            <div className="space-y-4">
              {roles.map((role) => {
                const colors = getRoleColor(role.type);
                return (
                  <div key={role.id} className="bg-white rounded-lg border border-[#E2E8F0] overflow-hidden" style={{ boxShadow: '0 1px 3px rgba(0,0,0,0.08)' }}>
                    <div className="p-6">
                      <div className="flex items-center justify-between mb-4">
                        <div className="flex items-center gap-3">
                          <div className={`${colors.bgLight} ${colors.text} px-3 py-1.5 rounded-full text-[11px] font-bold uppercase`}>
                            {role.type.replace('-', ' ')}
                          </div>
                          <h3 className="text-[16px] font-bold text-[#0F172A]">{role.name}</h3>
                          <div className="flex items-center gap-1 text-[13px] text-[#64748B]">
                            <Users className="w-4 h-4" />
                            <span>{role.usersCount} users</span>
                          </div>
                        </div>
                        <div className="flex items-center gap-2">
                          <button className="h-[32px] px-3 border border-[#E2E8F0] rounded text-[13px] text-[#334155] hover:bg-[#F8FAFC]">
                            Edit Permissions
                          </button>
                          <button className="h-[32px] px-3 border border-[#E2E8F0] rounded text-[13px] text-[#334155] hover:bg-[#F8FAFC]">
                            Manage Users
                          </button>
                        </div>
                      </div>

                      {/* Permission Matrix */}
                      <div className="overflow-x-auto">
                        <table className="w-full text-[12px]">
                          <thead>
                            <tr className="border-b border-[#E2E8F0]">
                              <th className="text-left py-2 px-3 text-[#64748B] font-semibold">Module</th>
                              {permissions.map((perm) => (
                                <th key={perm.key} className="text-center py-2 px-2 text-[#64748B] font-semibold">
                                  <div className="flex flex-col items-center gap-1">
                                    <perm.icon className="w-3.5 h-3.5" />
                                    <span className="text-[10px]">{perm.label}</span>
                                  </div>
                                </th>
                              ))}
                            </tr>
                          </thead>
                          <tbody>
                            {modules.map((module) => {
                              const moduleKey = module.toLowerCase();
                              const modulePerms = role.permissions[moduleKey] || [];
                              return (
                                <tr key={module} className="border-b border-[#E2E8F0] last:border-0">
                                  <td className="py-3 px-3 font-medium text-[#334155]">{module}</td>
                                  {permissions.map((perm) => (
                                    <td key={perm.key} className="text-center py-3 px-2">
                                      {modulePerms.includes(perm.key) ? (
                                        <div className="flex items-center justify-center">
                                          <Check className="w-4 h-4 text-[#059669]" />
                                        </div>
                                      ) : (
                                        <div className="flex items-center justify-center">
                                          <X className="w-4 h-4 text-[#E2E8F0]" />
                                        </div>
                                      )}
                                    </td>
                                  ))}
                                </tr>
                              );
                            })}
                          </tbody>
                        </table>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {activeTab === 'flows' && (
          <div className="space-y-6">
            {/* Approval Authority Hierarchy */}
            <div className="bg-white rounded-lg border border-[#E2E8F0] p-8" style={{ boxShadow: '0 1px 3px rgba(0,0,0,0.08)' }}>
              <h2 className="text-[18px] font-semibold text-[#334155] mb-6">Approval Authority Hierarchy</h2>
              
              <div className="space-y-6">
                {/* Level 1: Ops */}
                <div className="flex items-start gap-4">
                  <div className="flex-shrink-0 w-32">
                    <div className="bg-[#EFF6FF] border border-[#1A56DB] rounded-lg p-3 text-center">
                      <div className="text-[11px] font-semibold text-[#64748B] uppercase mb-1">Level 1</div>
                      <div className="text-[14px] font-bold text-[#1A56DB]">Ops</div>
                    </div>
                  </div>
                  <div className="flex-1">
                    <div className="border-2 border-[#1A56DB] bg-[#EFF6FF] rounded-lg p-4">
                      <div className="text-[14px] font-semibold text-[#334155] mb-2">Can Submit Requests</div>
                      <ul className="text-[13px] text-[#64748B] space-y-1">
                        <li>• Configuration changes</li>
                        <li>• Entity configuration</li>
                        <li>• Toggle module enable/disable</li>
                      </ul>
                    </div>
                  </div>
                  <ChevronRight className="w-5 h-5 text-[#94A3B8] mt-6" />
                </div>

                {/* Level 2: Admin */}
                <div className="flex items-start gap-4">
                  <div className="flex-shrink-0 w-32">
                    <div className="bg-[#EDE9FE] border border-[#7C3AED] rounded-lg p-3 text-center">
                      <div className="text-[11px] font-semibold text-[#64748B] uppercase mb-1">Level 2</div>
                      <div className="text-[14px] font-bold text-[#7C3AED]">Admin</div>
                    </div>
                  </div>
                  <div className="flex-1">
                    <div className="border-2 border-[#7C3AED] bg-[#EDE9FE] rounded-lg p-4">
                      <div className="text-[14px] font-semibold text-[#334155] mb-2">Can Review & Approve</div>
                      <ul className="text-[13px] text-[#64748B] space-y-1">
                        <li>• Review submitted requests</li>
                        <li>• Approve low-medium impact changes</li>
                        <li>• Request changes from submitter</li>
                        <li>• Escalate high-impact to Super Admin</li>
                      </ul>
                    </div>
                  </div>
                  <ChevronRight className="w-5 h-5 text-[#94A3B8] mt-6" />
                </div>

                {/* Level 3: Super Admin */}
                <div className="flex items-start gap-4">
                  <div className="flex-shrink-0 w-32">
                    <div className="bg-[#FEE2E2] border border-[#DC2626] rounded-lg p-3 text-center">
                      <div className="text-[11px] font-semibold text-[#64748B] uppercase mb-1">Level 3</div>
                      <div className="text-[14px] font-bold text-[#DC2626]">Super Admin</div>
                    </div>
                  </div>
                  <div className="flex-1">
                    <div className="border-2 border-[#DC2626] bg-[#FEE2E2] rounded-lg p-4">
                      <div className="text-[14px] font-semibold text-[#334155] mb-2">Final Approval Authority</div>
                      <ul className="text-[13px] text-[#64748B] space-y-1">
                        <li>• Approve high-impact changes</li>
                        <li>• Immediate status changes (bypass approval)</li>
                        <li>• Vendor additions</li>
                        <li>• Role & permission changes</li>
                      </ul>
                    </div>
                  </div>
                </div>
              </div>

              {/* Escalation Logic */}
              <div className="mt-6 bg-[#FEF3C7] border border-[#D97706]/20 rounded-lg p-4">
                <div className="flex items-start gap-3">
                  <AlertTriangle className="w-5 h-5 text-[#D97706] flex-shrink-0 mt-0.5" />
                  <div>
                    <div className="text-[14px] font-semibold text-[#334155] mb-2">Escalation Policy</div>
                    <ul className="text-[13px] text-[#64748B] space-y-1">
                      <li>• If no action within <span className="font-semibold text-[#334155]">4 hours</span> → Auto-escalate to next level</li>
                      <li>• If no action within <span className="font-semibold text-[#334155]">24 hours</span> → Email notification to Super Admin</li>
                      <li>• High-priority requests → Immediate notification to all approvers</li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>

            {/* Role Creation Flow */}
            <div className="bg-white rounded-lg border border-[#E2E8F0] p-8" style={{ boxShadow: '0 1px 3px rgba(0,0,0,0.08)' }}>
              <h2 className="text-[18px] font-semibold text-[#334155] mb-6">Role Creation Flow</h2>
              
              <div className="flex items-center gap-3 justify-center">
                {[
                  { step: 1, label: 'Click Create Role', icon: Plus },
                  { step: 2, label: 'Enter Role Details', icon: Edit },
                  { step: 3, label: 'Select Modules', icon: Shield },
                  { step: 4, label: 'Map Permissions', icon: Check },
                  { step: 5, label: 'Review & Publish', icon: FileText }
                ].map((item, idx) => (
                  <div key={item.step} className="flex items-center">
                    <div className="flex flex-col items-center">
                      <div className="w-16 h-16 rounded-full bg-[#7C3AED] text-white flex items-center justify-center mb-2">
                        <item.icon className="w-6 h-6" />
                      </div>
                      <div className="text-[11px] text-center text-[#64748B] max-w-[100px]">{item.label}</div>
                    </div>
                    {idx < 4 && <ArrowRight className="w-5 h-5 text-[#94A3B8] mx-2 flex-shrink-0" />}
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {activeTab === 'access-control' && (
          <div className="space-y-6">
            {/* Access Control Flow */}
            <div className="bg-white rounded-lg border border-[#E2E8F0] p-8" style={{ boxShadow: '0 1px 3px rgba(0,0,0,0.08)' }}>
              <h2 className="text-[18px] font-semibold text-[#334155] mb-6">Access Control Flow</h2>
              
              <div className="space-y-4">
                {/* Step 1 */}
                <div className="flex items-center gap-4">
                  <div className="w-48 flex-shrink-0">
                    <div className="bg-[#1A56DB] text-white rounded-lg p-4 text-center font-semibold text-[14px]">
                      User Action
                    </div>
                  </div>
                  <ArrowRight className="w-5 h-5 text-[#94A3B8] flex-shrink-0" />
                  <div className="flex-1">
                    <div className="text-[13px] text-[#64748B]">User attempts action (e.g., toggle module, edit config)</div>
                  </div>
                </div>

                {/* Step 2 */}
                <div className="flex items-center gap-4">
                  <div className="w-48 flex-shrink-0">
                    <div className="bg-[#7C3AED] text-white rounded-lg p-4 text-center font-semibold text-[14px]">
                      System Checks Role
                    </div>
                  </div>
                  <ArrowRight className="w-5 h-5 text-[#94A3B8] flex-shrink-0" />
                  <div className="flex-1">
                    <div className="text-[13px] text-[#64748B]">Backend validates user's role and assigned permissions</div>
                  </div>
                </div>

                {/* Decision Node */}
                <div className="flex items-center gap-4">
                  <div className="w-48 flex-shrink-0">
                    <div className="bg-[#D97706] text-white rounded-lg p-4 text-center font-semibold text-[14px] relative">
                      <div className="absolute -top-3 left-1/2 -translate-x-1/2 w-0 h-0 border-l-[8px] border-r-[8px] border-b-[8px] border-l-transparent border-r-transparent border-b-[#D97706]" />
                      Permission Exists?
                    </div>
                  </div>
                  <div className="flex-1 space-y-2">
                    <div className="flex items-center gap-2">
                      <Check className="w-5 h-5 text-[#059669]" />
                      <div className="flex items-center gap-3">
                        <ArrowRight className="w-5 h-5 text-[#94A3B8]" />
                        <div className="bg-[#D1FAE5] border border-[#059669] rounded-lg px-4 py-2 text-[13px] font-semibold text-[#059669]">
                          Allow Action
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <X className="w-5 h-5 text-[#DC2626]" />
                      <div className="flex items-center gap-3">
                        <ArrowRight className="w-5 h-5 text-[#94A3B8]" />
                        <div className="bg-[#FEE2E2] border border-[#DC2626] rounded-lg px-4 py-2 text-[13px] font-semibold text-[#DC2626]">
                          Show Restricted Access Modal
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Restricted Access Modal Preview */}
            <div className="bg-white rounded-lg border border-[#E2E8F0] p-8" style={{ boxShadow: '0 1px 3px rgba(0,0,0,0.08)' }}>
              <h2 className="text-[18px] font-semibold text-[#334155] mb-6">Restricted Access Modal (Preview)</h2>
              
              <div className="max-w-md mx-auto border-2 border-[#DC2626] rounded-lg overflow-hidden">
                <div className="bg-[#FEE2E2] p-6 text-center">
                  <div className="w-16 h-16 rounded-full bg-[#DC2626] flex items-center justify-center mx-auto mb-4">
                    <Lock className="w-8 h-8 text-white" />
                  </div>
                  <h3 className="text-[18px] font-bold text-[#0F172A] mb-2">Access Restricted</h3>
                  <p className="text-[14px] text-[#64748B]">You don't have permission to perform this action</p>
                </div>
                <div className="p-6 bg-white">
                  <div className="bg-[#F8FAFC] border border-[#E2E8F0] rounded-lg p-4 mb-4">
                    <div className="text-[13px] text-[#64748B] space-y-2">
                      <div><span className="font-semibold text-[#334155]">Required:</span> Admin</div>
                      <div><span className="font-semibold text-[#334155]">Your Role:</span> Ops Manager</div>
                      <div><span className="font-semibold text-[#334155]">Action:</span> Toggle Enable/Disable</div>
                    </div>
                  </div>
                  <div className="text-[13px] text-[#64748B] mb-4">
                    Contact your administrator to request access or submit an approval request.
                  </div>
                  <button className="w-full h-[40px] bg-[#1A56DB] text-white rounded-md hover:bg-[#2563EB] font-medium">
                    Request Access
                  </button>
                </div>
              </div>
            </div>

            {/* Audit & Compliance Integration */}
            <div className="bg-white rounded-lg border border-[#E2E8F0] p-8" style={{ boxShadow: '0 1px 3px rgba(0,0,0,0.08)' }}>
              <h2 className="text-[18px] font-semibold text-[#334155] mb-6">Audit & Compliance Integration</h2>
              
              <div className="bg-[#F8FAFC] border border-[#E2E8F0] rounded-lg p-6">
                <div className="text-[14px] font-semibold text-[#334155] mb-4">Every role-based action logs:</div>
                <div className="grid grid-cols-2 gap-4">
                  {[
                    { label: 'User', value: 'priya.kumar@bank.com' },
                    { label: 'Role', value: 'Operations Manager' },
                    { label: 'Module', value: 'Flights' },
                    { label: 'Action', value: 'Toggle Enable/Disable' },
                    { label: 'Before State', value: 'Active' },
                    { label: 'After State', value: 'Inactive' },
                    { label: 'Timestamp', value: 'Feb 22, 2026 · 14:32:11 IST' },
                    { label: 'IP Address', value: '192.168.1.42' }
                  ].map((item) => (
                    <div key={item.label} className="flex items-start gap-2 text-[13px]">
                      <div className="text-[#64748B] min-w-[100px]">{item.label}:</div>
                      <div className="text-[#334155] font-medium">{item.value}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Create Role Modal */}
      {showCreateRole && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-8" onClick={() => setShowCreateRole(false)}>
          <div className="bg-white rounded-lg w-full max-w-3xl" onClick={(e) => e.stopPropagation()}>
            <div className="border-b border-[#E2E8F0] p-6">
              <h2 className="text-[20px] font-bold text-[#0F172A]">Create New Role</h2>
              <p className="text-[14px] text-[#64748B] mt-1">Define role name, type, and module access</p>
            </div>

            <div className="p-6 space-y-4">
              <div>
                <label className="block text-[14px] font-medium text-[#334155] mb-2">Role Name *</label>
                <input
                  type="text"
                  value={newRole.name}
                  onChange={(e) => setNewRole({ ...newRole, name: e.target.value })}
                  placeholder="e.g., Regional Operations Manager"
                  className="w-full h-[40px] px-4 border border-[#E2E8F0] rounded-md text-[14px]"
                />
              </div>

              <div>
                <label className="block text-[14px] font-medium text-[#334155] mb-2">Role Type *</label>
                <select
                  value={newRole.type}
                  onChange={(e) => setNewRole({ ...newRole, type: e.target.value as RoleType })}
                  className="w-full h-[40px] px-4 border border-[#E2E8F0] rounded-md text-[14px]"
                >
                  <option value="super-admin">Super Admin</option>
                  <option value="admin">Admin</option>
                  <option value="ops">Ops</option>
                  <option value="viewer">Viewer</option>
                  <option value="finance">Finance</option>
                </select>
              </div>

              <div>
                <label className="block text-[14px] font-medium text-[#334155] mb-3">Module Access *</label>
                <div className="grid grid-cols-2 gap-3">
                  {modules.map((module) => (
                    <label key={module} className="flex items-center gap-3 p-3 border border-[#E2E8F0] rounded-lg hover:bg-[#F8FAFC] cursor-pointer">
                      <input
                        type="checkbox"
                        checked={newRole.modules.includes(module)}
                        onChange={(e) => {
                          if (e.target.checked) {
                            setNewRole({ ...newRole, modules: [...newRole.modules, module] });
                          } else {
                            setNewRole({ ...newRole, modules: newRole.modules.filter(m => m !== module) });
                          }
                        }}
                        className="w-4 h-4"
                      />
                      <span className="text-[14px] text-[#334155]">{module}</span>
                    </label>
                  ))}
                </div>
              </div>
            </div>

            <div className="border-t border-[#E2E8F0] p-6 flex items-center justify-end gap-3">
              <button
                onClick={() => setShowCreateRole(false)}
                className="h-[40px] px-6 border border-[#E2E8F0] text-[#334155] rounded-md hover:bg-[#F8FAFC] font-medium"
              >
                Cancel
              </button>
              <button
                disabled={!newRole.name || newRole.modules.length === 0}
                className="h-[40px] px-6 bg-[#7C3AED] text-white rounded-md hover:bg-[#7C3AED]/90 font-medium disabled:opacity-50 disabled:cursor-not-allowed"
              >
                Continue to Permissions
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
