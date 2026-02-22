import { Link, useLocation } from "react-router-dom";
import {
  LayoutDashboard,
  Building2,
  Plane,
  Hotel,
  Gift,
  ShoppingBag,
  Activity,
  BookOpen,
  Grid3x3,
  Package,
  Upload,
  FileText,
  CheckCircle2,
  Shield,
  Settings,
  Bell,
  ChevronDown,
  Plus,
} from "lucide-react";
import { cn } from "./ui/utils";

const navigation = [
  {
    section: "OVERVIEW",
    items: [{ name: "Dashboard", icon: LayoutDashboard, href: "/" }],
  },
  {
    section: "ENTITIES",
    items: [
      { name: "All Entities", icon: Building2, href: "/entities" },
      { name: "+ New Entity", icon: Plus, href: "/entities/new", isAction: true },
    ],
  },
  {
    section: "MODULES",
    items: [
      { name: "Flights", icon: Plane, href: "/modules/flights" },
      { name: "Hotels", icon: Hotel, href: "/modules/hotels" },
      { name: "EGV", icon: Gift, href: "/modules/egv" },
      { name: "Merchandise", icon: ShoppingBag, href: "/modules/merchandise" },
    ],
  },
  {
    section: "VENDORS",
    items: [
      { name: "Vendor Registry", icon: BookOpen, href: "/vendors" },
      { name: "Health Monitor", icon: Activity, href: "/vendors/health" },
    ],
  },
  {
    section: "CATALOG",
    items: [
      { name: "Product Library", icon: Package, href: "/catalog/products" },
      { name: "Category Mapping", icon: Grid3x3, href: "/catalog/categories" },
      { name: "SKU Manager", icon: FileText, href: "/catalog/sku" },
      { name: "Bulk Upload", icon: Upload, href: "/catalog/upload" },
    ],
  },
  {
    section: "GOVERNANCE",
    items: [
      { name: "Audit Log", icon: FileText, href: "/governance/audit" },
      { name: "Approvals", icon: CheckCircle2, href: "/governance/approvals", badge: 3 },
      { name: "Roles & Access", icon: Shield, href: "/governance/roles" },
    ],
  },
  {
    section: "SETTINGS",
    items: [
      { name: "Platform Defaults", icon: Settings, href: "/settings" },
      { name: "API Config", icon: Settings, href: "/settings/api" },
      { name: "Notifications", icon: Bell, href: "/settings/notifications" },
    ],
  },
];

export function Sidebar() {
  const location = useLocation();

  return (
    <div className="flex h-screen w-60 flex-col bg-[#0F2D6B] text-white">
      {/* Logo */}
      <div className="flex h-16 items-center border-b border-white/10 px-6">
        <div className="flex items-center gap-2">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#1A56DB]">
            <Activity className="h-5 w-5" />
          </div>
          <span className="text-base font-semibold">RewardOps Platform</span>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 space-y-6 overflow-y-auto px-3 py-6">
        {navigation.map((section) => (
          <div key={section.section}>
            <div className="mb-2 px-3 text-[11px] font-semibold uppercase tracking-wide text-white/50">
              {section.section}
            </div>
            <div className="space-y-1">
              {section.items.map((item) => {
                const isActive = location.pathname === item.href;
                const Icon = item.icon;

                return (
                  <Link
                    key={item.name}
                    to={item.href}
                    className={cn(
                      "group relative flex items-center gap-3 rounded-md px-3 py-2 text-sm transition-colors",
                      isActive
                        ? "bg-white/10 text-white"
                        : "text-white/70 hover:bg-white/5 hover:text-white",
                      item.isAction && "text-[#1A56DB] hover:text-[#1A56DB]"
                    )}
                  >
                    {isActive && (
                      <div className="absolute left-0 top-0 h-full w-1 bg-[#1A56DB]" />
                    )}
                    <Icon className="h-4 w-4" />
                    <span className="flex-1">{item.name}</span>
                    {item.badge && (
                      <span className="flex h-5 w-5 items-center justify-center rounded-full bg-[#D97706] text-xs font-semibold text-white">
                        {item.badge}
                      </span>
                    )}
                  </Link>
                );
              })}
            </div>
          </div>
        ))}
      </nav>

      {/* User profile */}
      <div className="border-t border-white/10 p-4">
        <button className="flex w-full items-center gap-3 rounded-md px-3 py-2 text-sm text-white/70 transition-colors hover:bg-white/5 hover:text-white">
          <div className="flex h-8 w-8 items-center justify-center rounded-full bg-[#1A56DB]">
            OM
          </div>
          <div className="flex-1 text-left">
            <div className="text-sm font-medium text-white">Ops Manager</div>
            <div className="text-xs text-white/50">admin@rewardops.io</div>
          </div>
          <ChevronDown className="h-4 w-4" />
        </button>
      </div>
    </div>
  );
}
