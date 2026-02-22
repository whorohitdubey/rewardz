import { Check } from 'lucide-react';
import { colors, moduleColors, typography } from '../styles/design-tokens';

export function DesignSystemShowcase() {
  return (
    <div className="p-8 bg-[#F8FAFC] min-h-screen">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-3xl font-bold text-[#0F172A] mb-2">
          RewardOps Platform - Design System
        </h1>
        <p className="text-[#64748B] mb-8">
          Enterprise SaaS Visual Language · Reference: Stripe Dashboard, Linear, Retool, Notion
        </p>

        {/* Color System */}
        <section className="mb-12">
          <h2 className="text-2xl font-bold text-[#334155] mb-6">Color System</h2>
          
          {/* Primary Colors */}
          <div className="mb-6">
            <h3 className="text-lg font-semibold text-[#334155] mb-3">Primary Colors</h3>
            <div className="grid grid-cols-5 gap-4">
              <ColorSwatch name="Navy" hex="#0F2D6B" usage="Sidebar, page headers" />
              <ColorSwatch name="Blue" hex="#1A56DB" usage="Primary actions, active state" />
              <ColorSwatch name="Blue Mid" hex="#2563EB" usage="Hover state on primary" />
              <ColorSwatch name="Blue Light" hex="#DBEAFE" usage="Selected rows" />
              <ColorSwatch name="Blue Pale" hex="#EFF6FF" usage="Card backgrounds" />
            </div>
          </div>

          {/* Module Colors */}
          <div className="mb-6">
            <h3 className="text-lg font-semibold text-[#334155] mb-3">Module Colors</h3>
            <div className="grid grid-cols-4 gap-4">
              <div className="bg-white rounded-lg p-4 border border-[#E2E8F0]">
                <div className="w-full h-20 rounded" style={{ backgroundColor: '#1A56DB' }} />
                <div className="mt-3 text-center">
                  <div className="text-2xl mb-1">✈️</div>
                  <div className="font-semibold text-sm">Flights</div>
                  <div className="text-xs text-[#94A3B8] font-mono">#1A56DB</div>
                </div>
              </div>
              <div className="bg-white rounded-lg p-4 border border-[#E2E8F0]">
                <div className="w-full h-20 rounded" style={{ backgroundColor: '#0D9488' }} />
                <div className="mt-3 text-center">
                  <div className="text-2xl mb-1">🏨</div>
                  <div className="font-semibold text-sm">Hotels</div>
                  <div className="text-xs text-[#94A3B8] font-mono">#0D9488</div>
                </div>
              </div>
              <div className="bg-white rounded-lg p-4 border border-[#E2E8F0]">
                <div className="w-full h-20 rounded" style={{ backgroundColor: '#7C3AED' }} />
                <div className="mt-3 text-center">
                  <div className="text-2xl mb-1">🎁</div>
                  <div className="font-semibold text-sm">EGV</div>
                  <div className="text-xs text-[#94A3B8] font-mono">#7C3AED</div>
                </div>
              </div>
              <div className="bg-white rounded-lg p-4 border border-[#E2E8F0]">
                <div className="w-full h-20 rounded" style={{ backgroundColor: '#EA580C' }} />
                <div className="mt-3 text-center">
                  <div className="text-2xl mb-1">🛍️</div>
                  <div className="font-semibold text-sm">Merchandise</div>
                  <div className="text-xs text-[#94A3B8] font-mono">#EA580C</div>
                </div>
              </div>
            </div>
          </div>

          {/* Status Colors */}
          <div className="mb-6">
            <h3 className="text-lg font-semibold text-[#334155] mb-3">Status Colors</h3>
            <div className="grid grid-cols-6 gap-4">
              <ColorSwatch name="Success" hex="#059669" usage="UP status, success" />
              <ColorSwatch name="Warning" hex="#D97706" usage="DEGRADED, pending" />
              <ColorSwatch name="Error" hex="#DC2626" usage="DOWN, errors" />
              <ColorSwatch name="Purple" hex="#7C3AED" usage="Partner scope" />
              <ColorSwatch name="Teal" hex="#0D9488" usage="EGV, categories" />
              <ColorSwatch name="Orange" hex="#EA580C" usage="Merchandise" />
            </div>
          </div>
        </section>

        {/* Typography */}
        <section className="mb-12">
          <h2 className="text-2xl font-bold text-[#334155] mb-6">Typography Scale</h2>
          <div className="bg-white rounded-lg border border-[#E2E8F0] p-6 space-y-4">
            <div className="flex items-baseline gap-4 border-b border-[#E2E8F0] pb-4">
              <div className="text-[32px] font-[800] text-[#0F172A]">Display 32px / 800</div>
              <div className="text-xs text-[#94A3B8]">Hero numbers, incident counts</div>
            </div>
            <div className="flex items-baseline gap-4 border-b border-[#E2E8F0] pb-4">
              <div className="text-[24px] font-[700] text-[#0F172A]">Page Title 24px / 700</div>
              <div className="text-xs text-[#94A3B8]">Page titles like "Vendor Registry"</div>
            </div>
            <div className="flex items-baseline gap-4 border-b border-[#E2E8F0] pb-4">
              <div className="text-[18px] font-[600] text-[#334155]">Section H 18px / 600</div>
              <div className="text-xs text-[#94A3B8]">Card titles, tab labels</div>
            </div>
            <div className="flex items-baseline gap-4 border-b border-[#E2E8F0] pb-4">
              <div className="text-[15px] font-[400] text-[#334155]">Body Large 15px / 400</div>
              <div className="text-xs text-[#94A3B8]">Primary body copy</div>
            </div>
            <div className="flex items-baseline gap-4 border-b border-[#E2E8F0] pb-4">
              <div className="text-[14px] font-[400] text-[#64748B]">Body 14px / 400</div>
              <div className="text-xs text-[#94A3B8]">Secondary body, table cells</div>
            </div>
            <div className="flex items-baseline gap-4 border-b border-[#E2E8F0] pb-4">
              <div className="text-[13px] font-[400] text-[#64748B]">Body Small 13px / 400</div>
              <div className="text-xs text-[#94A3B8]">Captions, helper text</div>
            </div>
            <div className="flex items-baseline gap-4 border-b border-[#E2E8F0] pb-4">
              <div className="text-[12px] font-[600] text-[#64748B] uppercase tracking-wider">Label 12px / 600</div>
              <div className="text-xs text-[#94A3B8]">Table headers, form labels</div>
            </div>
            <div className="flex items-baseline gap-4">
              <div className="text-[13px] font-[400] font-mono">Mono 13px / 400</div>
              <div className="text-xs text-[#94A3B8]">SKU IDs, API keys, JSON</div>
            </div>
          </div>
        </section>

        {/* Component Sizes */}
        <section className="mb-12">
          <h2 className="text-2xl font-bold text-[#334155] mb-6">Component Specifications</h2>
          <div className="grid grid-cols-2 gap-6">
            <div className="bg-white rounded-lg border border-[#E2E8F0] p-6">
              <h3 className="text-sm font-semibold text-[#334155] mb-4">Button Heights</h3>
              <div className="space-y-3">
                <button className="px-4 bg-[#1A56DB] text-white rounded-md w-full" style={{ height: '48px' }}>
                  Hero 48px
                </button>
                <button className="px-4 bg-[#1A56DB] text-white rounded-md w-full" style={{ height: '40px' }}>
                  Default 40px
                </button>
                <button className="px-4 bg-[#1A56DB] text-white rounded-md w-full" style={{ height: '32px' }}>
                  Compact 32px
                </button>
              </div>
            </div>

            <div className="bg-white rounded-lg border border-[#E2E8F0] p-6">
              <h3 className="text-sm font-semibold text-[#334155] mb-4">Table Row Heights</h3>
              <div className="border border-[#E2E8F0] rounded">
                <div className="border-b border-[#E2E8F0] px-4 flex items-center" style={{ height: '52px' }}>
                  <span className="text-sm">Comfortable 52px</span>
                </div>
                <div className="border-b border-[#E2E8F0] px-4 flex items-center" style={{ height: '44px' }}>
                  <span className="text-sm">Default 44px</span>
                </div>
                <div className="px-4 flex items-center" style={{ height: '36px' }}>
                  <span className="text-sm">Compact 36px</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Shadows */}
        <section className="mb-12">
          <h2 className="text-2xl font-bold text-[#334155] mb-6">Shadows</h2>
          <div className="grid grid-cols-3 gap-6">
            <div 
              className="bg-white rounded-lg p-6 text-center"
              style={{ boxShadow: '0 1px 3px rgba(0,0,0,0.08), 0 1px 2px rgba(0,0,0,0.04)' }}
            >
              <div className="font-semibold mb-2">Card Shadow</div>
              <div className="text-xs text-[#94A3B8] font-mono">
                0 1px 3px rgba(0,0,0,0.08)
              </div>
            </div>
            <div 
              className="bg-white rounded-lg p-6 text-center"
              style={{ boxShadow: '0 4px 16px rgba(0,0,0,0.12)' }}
            >
              <div className="font-semibold mb-2">Dropdown Shadow</div>
              <div className="text-xs text-[#94A3B8] font-mono">
                0 4px 16px rgba(0,0,0,0.12)
              </div>
            </div>
            <div 
              className="bg-white rounded-lg p-6 text-center"
              style={{ boxShadow: '0 20px 60px rgba(0,0,0,0.15)' }}
            >
              <div className="font-semibold mb-2">Modal Shadow</div>
              <div className="text-xs text-[#94A3B8] font-mono">
                0 20px 60px rgba(0,0,0,0.15)
              </div>
            </div>
          </div>
        </section>

        {/* Implementation Status */}
        <section>
          <h2 className="text-2xl font-bold text-[#334155] mb-6">Implementation Status</h2>
          <div className="bg-white rounded-lg border border-[#E2E8F0] p-6">
            <div className="grid grid-cols-2 gap-6">
              <div>
                <h3 className="text-sm font-semibold text-[#334155] mb-3">Core Screens ✓</h3>
                <div className="space-y-2 text-sm text-[#64748B]">
                  <div className="flex items-center gap-2"><Check className="w-4 h-4 text-[#059669]" /> Dashboard</div>
                  <div className="flex items-center gap-2"><Check className="w-4 h-4 text-[#059669]" /> Entity Detail</div>
                  <div className="flex items-center gap-2"><Check className="w-4 h-4 text-[#059669]" /> Vendor Health Monitor</div>
                  <div className="flex items-center gap-2"><Check className="w-4 h-4 text-[#059669]" /> EGV Product Library</div>
                  <div className="flex items-center gap-2"><Check className="w-4 h-4 text-[#059669]" /> Vendor Registry</div>
                  <div className="flex items-center gap-2"><Check className="w-4 h-4 text-[#059669]" /> SKU Manager</div>
                  <div className="flex items-center gap-2"><Check className="w-4 h-4 text-[#059669]" /> Bulk Upload Wizard</div>
                </div>
              </div>
              <div>
                <h3 className="text-sm font-semibold text-[#334155] mb-3">Module Configs ✓</h3>
                <div className="space-y-2 text-sm text-[#64748B]">
                  <div className="flex items-center gap-2"><Check className="w-4 h-4 text-[#059669]" /> Flights Module Config</div>
                  <div className="flex items-center gap-2"><Check className="w-4 h-4 text-[#059669]" /> Hotels Module Config</div>
                  <div className="flex items-center gap-2"><Check className="w-4 h-4 text-[#059669]" /> EGV Summary Panel</div>
                  <div className="flex items-center gap-2"><Check className="w-4 h-4 text-[#059669]" /> Merchandise Variants</div>
                  <div className="flex items-center gap-2"><Check className="w-4 h-4 text-[#059669]" /> Advanced Settings</div>
                  <div className="flex items-center gap-2"><Check className="w-4 h-4 text-[#059669]" /> Module Detail Wrapper</div>
                  <div className="flex items-center gap-2"><Check className="w-4 h-4 text-[#059669]" /> All Flow States</div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}

function ColorSwatch({ name, hex, usage }: { name: string; hex: string; usage: string }) {
  return (
    <div className="bg-white rounded-lg p-4 border border-[#E2E8F0]">
      <div className="w-full h-16 rounded mb-3" style={{ backgroundColor: hex }} />
      <div className="font-semibold text-sm text-[#0F172A] mb-1">{name}</div>
      <div className="text-xs text-[#94A3B8] font-mono mb-2">{hex}</div>
      <div className="text-xs text-[#64748B]">{usage}</div>
    </div>
  );
}
