export type VendorStatus = 'UP' | 'DEGRADED' | 'DOWN';
export type ModuleType = 'flights' | 'hotels' | 'egv' | 'merchandise';
export type EntityStatus = 'ACTIVE' | 'PAUSED' | 'INACTIVE';
export type IncidentSeverity = 'HIGH' | 'MEDIUM' | 'LOW';
export type ApprovalStatus = 'PENDING' | 'APPROVED' | 'REJECTED';
export type StockStatus = 'IN_STOCK' | 'LOW' | 'OUT_OF_STOCK';
export type ProductStatus = 'PUBLISHED' | 'UNPUBLISHED' | 'INACTIVE';

export interface Vendor {
  id: string;
  name: string;
  modules: ModuleType[];
  status: VendorStatus;
  latency: number;
  uptime: number;
  errorRate: number;
  lastSync?: string;
  nextSync?: string;
}

export interface Entity {
  id: string;
  name: string;
  code: string;
  type: 'BANK' | 'NBFC' | 'WALLET' | 'OTHER';
  status: EntityStatus;
  activeUsers: number;
  modules: {
    [key in ModuleType]: {
      enabled: boolean;
      primaryVendor?: string;
      fallbackVendor?: string;
    };
  };
}

export interface Incident {
  id: string;
  module: ModuleType;
  entity: string;
  description: string;
  severity: IncidentSeverity;
  timestamp: string;
}

export interface PendingApproval {
  id: string;
  type: string;
  entity: string;
  requestedBy: string;
  requestedAt: string;
  status: ApprovalStatus;
}

export interface ActivityLog {
  id: string;
  user: string;
  action: string;
  entity: string;
  module?: ModuleType;
  timestamp: string;
  actionType: 'publish' | 'rollback' | 'disable' | 'update';
}

export interface Product {
  id: string;
  brand: string;
  category: string;
  denominations: string;
  costPrice: number;
  margin: number;
  sellingPrice: number;
  vendorSku: string;
  stock: StockStatus;
  visibility: string[];
  status: ProductStatus;
  isNew?: boolean;
}

export const vendors: Vendor[] = [
  {
    id: 'amadeus',
    name: 'Amadeus',
    modules: ['flights'],
    status: 'UP',
    latency: 245,
    uptime: 99.8,
    errorRate: 0.2,
    lastSync: '2 mins ago',
    nextSync: 'In 28 mins'
  },
  {
    id: 'tbo',
    name: 'TBO Holidays',
    modules: ['flights', 'hotels'],
    status: 'DEGRADED',
    latency: 1240,
    uptime: 97.5,
    errorRate: 2.8,
    lastSync: '5 mins ago',
    nextSync: 'In 25 mins'
  },
  {
    id: 'hotelbeds',
    name: 'Hotelbeds',
    modules: ['hotels'],
    status: 'UP',
    latency: 340,
    uptime: 99.9,
    errorRate: 0.1,
    lastSync: '1 min ago',
    nextSync: 'In 29 mins'
  },
  {
    id: 'woohoo',
    name: 'Woohoo',
    modules: ['egv'],
    status: 'UP',
    latency: 180,
    uptime: 99.5,
    errorRate: 0.5,
    lastSync: 'Just now',
    nextSync: 'In 30 mins'
  },
  {
    id: 'qwikcilver',
    name: 'QwikCilver',
    modules: ['egv'],
    status: 'UP',
    latency: 220,
    uptime: 99.2,
    errorRate: 0.8,
    lastSync: '3 mins ago',
    nextSync: 'In 27 mins'
  },
  {
    id: 'xoxoday',
    name: 'Xoxoday',
    modules: ['egv', 'merchandise'],
    status: 'UP',
    latency: 195,
    uptime: 99.7,
    errorRate: 0.3,
    lastSync: '4 mins ago',
    nextSync: 'In 26 mins'
  }
];

export const entities: Entity[] = [
  {
    id: 'sbi',
    name: 'SBI Rewardz',
    code: 'SBI',
    type: 'BANK',
    status: 'ACTIVE',
    activeUsers: 48200,
    modules: {
      flights: { enabled: true, primaryVendor: 'amadeus', fallbackVendor: 'tbo' },
      hotels: { enabled: true, primaryVendor: 'hotelbeds', fallbackVendor: 'tbo' },
      egv: { enabled: true, primaryVendor: 'woohoo', fallbackVendor: 'qwikcilver' },
      merchandise: { enabled: false }
    }
  },
  {
    id: 'hdfc',
    name: 'HDFC SmartBuy',
    code: 'HDFC',
    type: 'BANK',
    status: 'ACTIVE',
    activeUsers: 125000,
    modules: {
      flights: { enabled: true, primaryVendor: 'amadeus', fallbackVendor: 'tbo' },
      hotels: { enabled: true, primaryVendor: 'hotelbeds' },
      egv: { enabled: true, primaryVendor: 'qwikcilver', fallbackVendor: 'woohoo' },
      merchandise: { enabled: true, primaryVendor: 'xoxoday' }
    }
  },
  {
    id: 'icici',
    name: 'ICICI Rewards',
    code: 'ICICI',
    type: 'BANK',
    status: 'ACTIVE',
    activeUsers: 89500,
    modules: {
      flights: { enabled: true, primaryVendor: 'tbo', fallbackVendor: 'amadeus' },
      hotels: { enabled: true, primaryVendor: 'hotelbeds' },
      egv: { enabled: true, primaryVendor: 'woohoo' },
      merchandise: { enabled: false }
    }
  },
  {
    id: 'axis',
    name: 'Axis Privilege',
    code: 'AXIS',
    type: 'BANK',
    status: 'PAUSED',
    activeUsers: 0,
    modules: {
      flights: { enabled: false },
      hotels: { enabled: false },
      egv: { enabled: false },
      merchandise: { enabled: false }
    }
  }
];

export const incidents: Incident[] = [
  {
    id: '1',
    module: 'flights',
    entity: 'SBI Rewardz',
    description: 'TBO API timeout - fallback to Amadeus triggered',
    severity: 'MEDIUM',
    timestamp: '15 mins ago'
  },
  {
    id: '2',
    module: 'hotels',
    entity: 'HDFC SmartBuy',
    description: 'High latency detected (>3s avg)',
    severity: 'HIGH',
    timestamp: '1 hour ago'
  }
];

export const pendingApprovals: PendingApproval[] = [
  {
    id: '1',
    type: 'Vendor Change',
    entity: 'SBI Rewardz',
    requestedBy: 'Priya S.',
    requestedAt: '2 hours ago',
    status: 'PENDING'
  },
  {
    id: '2',
    type: 'Markup Update',
    entity: 'ICICI Rewards',
    requestedBy: 'Rahul M.',
    requestedAt: '4 hours ago',
    status: 'PENDING'
  },
  {
    id: '3',
    type: 'New Module',
    entity: 'HDFC SmartBuy',
    requestedBy: 'Anita K.',
    requestedAt: '1 day ago',
    status: 'PENDING'
  }
];

export const activityLog: ActivityLog[] = [
  {
    id: '1',
    user: 'Priya S.',
    action: 'Updated Flights markup to 3.5%',
    entity: 'SBI Rewardz',
    module: 'flights',
    timestamp: '2 hours ago',
    actionType: 'update'
  },
  {
    id: '2',
    user: 'Rahul M.',
    action: 'Enabled Merchandise module',
    entity: 'HDFC SmartBuy',
    module: 'merchandise',
    timestamp: '5 hours ago',
    actionType: 'publish'
  },
  {
    id: '3',
    user: 'System',
    action: 'Auto-switched to fallback vendor',
    entity: 'SBI Rewardz',
    module: 'flights',
    timestamp: '15 mins ago',
    actionType: 'rollback'
  },
  {
    id: '4',
    user: 'Anita K.',
    action: 'Paused Hotels module',
    entity: 'Axis Privilege',
    module: 'hotels',
    timestamp: '1 day ago',
    actionType: 'disable'
  },
  {
    id: '5',
    user: 'Priya S.',
    action: 'Published 23 new EGV products',
    entity: 'ICICI Rewards',
    module: 'egv',
    timestamp: '3 hours ago',
    actionType: 'publish'
  }
];

export const products: Product[] = [
  {
    id: '1',
    brand: 'Amazon',
    category: 'E-Commerce',
    denominations: '₹100 - ₹10,000',
    costPrice: 980,
    margin: 2,
    sellingPrice: 1000,
    vendorSku: 'AMZ-IND-001',
    stock: 'IN_STOCK',
    visibility: ['SBI', 'HDFC', 'ICICI'],
    status: 'PUBLISHED'
  },
  {
    id: '2',
    brand: 'Flipkart',
    category: 'E-Commerce',
    denominations: '₹100 - ₹10,000',
    costPrice: 975,
    margin: 2.5,
    sellingPrice: 1000,
    vendorSku: 'FLK-IND-002',
    stock: 'IN_STOCK',
    visibility: ['SBI', 'HDFC'],
    status: 'PUBLISHED'
  },
  {
    id: '3',
    brand: 'Starbucks',
    category: 'Food & Beverage',
    denominations: '₹500 / ₹1000',
    costPrice: 485,
    margin: 3,
    sellingPrice: 500,
    vendorSku: 'SBX-IND-045',
    stock: 'LOW',
    visibility: ['HDFC'],
    status: 'PUBLISHED'
  },
  {
    id: '4',
    brand: 'Dominos',
    category: 'Food & Beverage',
    denominations: '₹250 / ₹500 / ₹1000',
    costPrice: 0,
    margin: 0,
    sellingPrice: 500,
    vendorSku: 'DOM-IND-078',
    stock: 'OUT_OF_STOCK',
    visibility: [],
    status: 'INACTIVE'
  },
  {
    id: '5',
    brand: 'Myntra',
    category: 'Fashion',
    denominations: '₹500 - ₹5,000',
    costPrice: 490,
    margin: 2,
    sellingPrice: 500,
    vendorSku: 'MYN-IND-112',
    stock: 'IN_STOCK',
    visibility: ['SBI', 'ICICI'],
    status: 'PUBLISHED',
    isNew: true
  }
];

export const moduleIcons = {
  flights: '✈️',
  hotels: '🏨',
  egv: '🎁',
  merchandise: '🛍️'
};

export const getVendorByModule = (module: ModuleType): Vendor[] => {
  return vendors.filter(v => v.modules.includes(module));
};

export const getEntityModuleStatus = (entity: Entity, module: ModuleType) => {
  return entity.modules[module];
};
