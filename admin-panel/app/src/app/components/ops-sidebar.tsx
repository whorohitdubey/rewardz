import { 
  LayoutDashboard, 
  Building2, 
  Plus, 
  Plane, 
  Hotel, 
  Gift, 
  ShoppingBag,
  Activity,
  Shield,
  FileText,
  CheckSquare,
  Users,
  Settings,
  Package,
  FolderTree,
  Database,
  Upload,
  ChevronDown,
  Power
} from 'lucide-react';

interface SidebarProps {
  activeScreen: string;
  onNavigate: (screen: string) => void;
}

export function OpsNavSidebar({ activeScreen, onNavigate }: SidebarProps) {
  const navItems = [
    {
      section: 'OVERVIEW',
      items: [
        { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard }
      ]
    },
    {
      section: 'ENTITIES',
      items: [
        { id: 'entities', label: 'All Entities', icon: Building2 },
        { id: 'new-entity', label: 'New Entity', icon: Plus }
      ]
    },
    {
      section: 'MODULES',
      items: [
        { id: 'flights', label: 'Flights', icon: Plane },
        { id: 'hotels', label: 'Hotels', icon: Hotel },
        { id: 'egv', label: 'EGV', icon: Gift },
        { id: 'merchandise', label: 'Merchandise', icon: ShoppingBag }
      ]
    },
    {
      section: 'VENDORS',
      items: [
        { id: 'vendor-registry', label: 'Vendor Registry', icon: Package },
        { id: 'health-monitor', label: 'Health Monitor', icon: Activity }
      ]
    },
    {
      section: 'CATALOG',
      items: [
        { id: 'product-library', label: 'Product Library', icon: Database },
        { id: 'category-mapping', label: 'Category Mapping', icon: FolderTree },
        { id: 'sku-manager', label: 'SKU Manager', icon: FileText },
        { id: 'bulk-upload', label: 'Bulk Upload', icon: Upload }
      ]
    },
    {
      section: 'GOVERNANCE',
      items: [
        { id: 'audit-log', label: 'Audit Log', icon: FileText },
        { id: 'approvals', label: 'Approvals', icon: CheckSquare, badge: 3 },
        { id: 'roles-access', label: 'Roles & Access', icon: Users },
        { id: 'entity-toggles', label: 'Entity Toggles', icon: Power }
      ]
    },
    {
      section: 'SETTINGS',
      items: [
        { id: 'platform-defaults', label: 'Platform Defaults', icon: Settings },
        { id: 'api-config', label: 'API Config', icon: Shield },
        { id: 'notifications', label: 'Notifications', icon: Activity }
      ]
    }
  ];

  return (
    <div className="w-60 bg-[#0F2D6B] min-h-screen flex flex-col text-white">
      {/* Logo */}
      <div className="p-6 border-b border-white/10">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-[#1A56DB] rounded flex items-center justify-center">
            <Shield className="w-5 h-5" />
          </div>
          <div>
            <div className="text-sm tracking-tight">RewardOps</div>
            <div className="text-xs text-white/60">Platform</div>
          </div>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 overflow-y-auto py-6">
        {navItems.map((section, idx) => (
          <div key={idx} className="mb-6">
            <div className="px-6 mb-2 text-[11px] uppercase tracking-wider text-white/40">
              {section.section}
            </div>
            <div className="space-y-1">
              {section.items.map((item) => {
                const Icon = item.icon;
                const isActive = activeScreen === item.id;
                
                return (
                  <button
                    key={item.id}
                    onClick={() => onNavigate(item.id)}
                    className={`
                      w-full flex items-center gap-3 px-6 py-2 text-sm transition-colors relative
                      ${isActive 
                        ? 'bg-white/10 text-white' 
                        : 'text-white/70 hover:text-white hover:bg-white/5'
                      }
                    `}
                  >
                    {isActive && (
                      <div className="absolute left-0 top-0 bottom-0 w-1 bg-[#1A56DB]" />
                    )}
                    <Icon className="w-4 h-4" />
                    <span className="flex-1 text-left">{item.label}</span>
                    {item.badge && (
                      <span className="bg-[#D97706] text-white text-xs rounded-full px-2 py-0.5">
                        {item.badge}
                      </span>
                    )}
                  </button>
                );
              })}
            </div>
          </div>
        ))}
      </nav>

      {/* User Menu */}
      <div className="p-4 border-t border-white/10">
        <button className="w-full flex items-center gap-3 px-2 py-2 text-sm text-white/90 hover:bg-white/5 rounded transition-colors">
          <div className="w-8 h-8 bg-[#1A56DB] rounded-full flex items-center justify-center text-xs">
            OM
          </div>
          <div className="flex-1 text-left">
            <div className="text-sm">Ops Manager</div>
            <div className="text-xs text-white/60">admin@rewardops.com</div>
          </div>
          <ChevronDown className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}