import { useState } from 'react';
import { OpsNavSidebar } from './components/ops-sidebar';
import { DashboardScreen } from './components/dashboard-screen';
import { VendorHealthMonitor } from './components/vendor-health-screen';
import { EGVProductLibrary } from './components/egv-product-library-screen';
import { EntityDetailScreen } from './components/entity-detail-screen';
import { VendorRegistryScreen } from './components/vendor-registry-screen';
import { SKUManagerScreen } from './components/sku-manager-screen';
import { BulkUploadWizard } from './components/bulk-upload-wizard';
import { FlightsModuleDetail } from './components/flights-module-detail';
import { HotelsModuleDetail } from './components/hotels-module-detail';
import { EGVModuleDetail } from './components/egv-module-detail';
import { MerchandiseModuleDetail } from './components/merchandise-module-detail';
import { CategoryMappingFlow } from './components/category-mapping-flow';
import { AuditLogFlow } from './components/audit-log-flow';
import { VendorOnboardingFlow } from './components/vendor-onboarding-flow';
import { ApprovalsFlow } from './components/approvals-flow';
import { RolesAccessManagement } from './components/roles-access-management';
import { EntityConfigurationToggles } from './components/entity-configuration-toggles';

export default function App() {
  const [activeScreen, setActiveScreen] = useState('dashboard');

  const renderScreen = () => {
    switch (activeScreen) {
      case 'dashboard':
        return <DashboardScreen onNavigateToEntity={() => setActiveScreen('entities')} />;
      case 'health-monitor':
        return <VendorHealthMonitor />;
      case 'product-library':
        return <EGVProductLibrary />;
      case 'entities':
        return <EntityDetailScreen onNavigate={setActiveScreen} />;
      case 'vendor-registry':
        return <VendorRegistryScreen onNavigate={setActiveScreen} />;
      case 'sku-manager':
        return <SKUManagerScreen />;
      case 'bulk-upload':
        return <BulkUploadWizard />;
      case 'flights':
        return <FlightsModuleDetail />;
      case 'hotels':
        return <HotelsModuleDetail />;
      case 'egv':
        return <EGVModuleDetail />;
      case 'merchandise':
        return <MerchandiseModuleDetail />;
      case 'category-mapping':
        return <CategoryMappingFlow />;
      case 'audit-log':
        return <AuditLogFlow />;
      case 'vendor-onboarding':
        return <VendorOnboardingFlow />;
      case 'approvals':
        return <ApprovalsFlow />;
      case 'roles-access':
        return <RolesAccessManagement />;
      case 'entity-toggles':
        return <EntityConfigurationToggles />;
      default:
        return <DashboardScreen onNavigateToEntity={() => setActiveScreen('entities')} />;
    }
  };

  return (
    <div className="flex h-screen bg-[#F8FAFC] overflow-hidden">
      <OpsNavSidebar activeScreen={activeScreen} onNavigate={setActiveScreen} />
      {renderScreen()}
    </div>
  );
}