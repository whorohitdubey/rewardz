/**
 * RewardOps Platform - Design System Tokens
 * Enterprise SaaS Visual Language
 * Reference: Stripe Dashboard, Linear, Retool, Notion
 */

export const colors = {
  // Primary Colors
  navy: '#0F2D6B',         // sidebar, page headers
  blue: '#1A56DB',         // primary actions, active state
  blueMid: '#2563EB',      // hover state on primary
  blueLight: '#DBEAFE',    // subtle highlights, selected rows
  bluePale: '#EFF6FF',     // card backgrounds, callouts
  
  // Module Colors
  teal: '#0D9488',         // EGV module, category chips
  tealLight: '#CCFBF1',    // EGV tinted backgrounds
  purple: '#7C3AED',       // T4 partner scope, governance
  purpleLight: '#EDE9FE',  // partner-scoped backgrounds
  orange: '#EA580C',       // merchandise module accent
  orangeLight: '#FFF7ED',  // merchandise backgrounds
  
  // Status Colors
  amber: '#D97706',        // warnings, pending, degraded
  amberLight: '#FEF3C7',   // warning backgrounds
  red: '#DC2626',          // errors, DOWN status, destructive
  redLight: '#FEE2E2',     // error backgrounds
  green: '#059669',        // success, UP status, active
  greenLight: '#D1FAE5',   // success backgrounds
  
  // Neutral Colors
  slate900: '#0F172A',     // darkest text
  slate700: '#334155',     // primary text
  slate500: '#64748B',     // secondary text
  slate400: '#94A3B8',     // muted/placeholder text
  slate200: '#E2E8F0',     // borders, dividers
  slate100: '#F1F5F9',     // alternating table rows
  slate50: '#F8FAFC',      // page background
  white: '#FFFFFF',        // surface, card background
} as const;

export const moduleColors = {
  flights: { color: colors.blue, icon: '✈️', label: 'Flights' },
  hotels: { color: colors.teal, icon: '🏨', label: 'Hotels' },
  egv: { color: colors.purple, icon: '🎁', label: 'EGV' },
  merchandise: { color: colors.orange, icon: '🛍️', label: 'Merchandise' },
} as const;

export const typography = {
  display: {
    size: '32px',
    weight: '800',
    lineHeight: '40px',
    color: colors.slate900,
  },
  pageTitle: {
    size: '24px',
    weight: '700',
    lineHeight: '32px',
    color: colors.slate900,
  },
  sectionH: {
    size: '18px',
    weight: '600',
    lineHeight: '28px',
    color: colors.slate700,
  },
  bodyLarge: {
    size: '15px',
    weight: '400',
    lineHeight: '24px',
    color: colors.slate700,
  },
  body: {
    size: '14px',
    weight: '400',
    lineHeight: '20px',
    color: colors.slate500,
  },
  bodySmall: {
    size: '13px',
    weight: '400',
    lineHeight: '18px',
    color: colors.slate500,
  },
  label: {
    size: '12px',
    weight: '600',
    lineHeight: '16px',
    color: colors.slate500,
    textTransform: 'uppercase',
    letterSpacing: '0.5px',
  },
  mono: {
    size: '13px',
    weight: '400',
    lineHeight: '18px',
    fontFamily: 'JetBrains Mono, Monaco, monospace',
  },
} as const;

export const spacing = {
  pageH: '32px',           // page padding horizontal
  pageT: '28px',           // page padding top
  card: '24px',            // card padding
  tableCell: '12px 16px',  // table cell padding
  section: '24px',         // gap between cards
  inline: '8px',           // gap between related elements
  gutter: '24px',          // grid gutter
} as const;

export const layout = {
  sidebarWidth: '240px',
  contentMaxWidth: '1200px',
  gridColumns: 12,
  topBarHeight: '56px',
} as const;

export const components = {
  button: {
    heights: {
      default: '40px',
      compact: '32px',
      hero: '48px',
    },
  },
  input: {
    height: '36px',
  },
  table: {
    rowHeight: {
      default: '44px',
      compact: '36px',
      comfortable: '52px',
    },
  },
  radius: {
    card: '8px',
    button: '6px',
    input: '6px',
    badge: '20px',
    tag: '4px',
  },
} as const;

export const shadows = {
  card: '0 1px 3px rgba(0,0,0,0.08), 0 1px 2px rgba(0,0,0,0.04)',
  modal: '0 20px 60px rgba(0,0,0,0.15)',
  dropdown: '0 4px 16px rgba(0,0,0,0.12)',
} as const;

export const transitions = {
  default: '150ms ease',
  fast: '100ms ease',
  slow: '300ms ease',
} as const;

// Helper function to get module color
export function getModuleColor(module: keyof typeof moduleColors) {
  return moduleColors[module];
}

// Helper function for status colors
export function getStatusColor(status: 'UP' | 'DEGRADED' | 'DOWN' | 'UNKNOWN') {
  switch (status) {
    case 'UP': return colors.green;
    case 'DEGRADED': return colors.amber;
    case 'DOWN': return colors.red;
    case 'UNKNOWN': return colors.slate400;
  }
}
