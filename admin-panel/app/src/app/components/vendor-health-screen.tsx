import { useState } from 'react';
import { TrendingUp, TrendingDown, AlertCircle, Clock } from 'lucide-react';
import { vendors, type Vendor } from '../data/mock-data';
import { VendorStatusChip } from './ops-status-chip';
import { Sparkline } from './ops-sparkline';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

export function VendorHealthMonitor() {
  const [selectedVendor, setSelectedVendor] = useState<Vendor>(vendors[1]); // TBO (degraded)

  // Mock error rate data over 7 days
  const errorRateData = [
    { day: 'Feb 12', rate: 0.5 },
    { day: 'Feb 13', rate: 0.8 },
    { day: 'Feb 14', rate: 1.2 },
    { day: 'Feb 15', rate: 1.5 },
    { day: 'Feb 16', rate: 2.1 },
    { day: 'Feb 17', rate: 2.5 },
    { day: 'Feb 18', rate: 2.8 },
    { day: 'Feb 19', rate: 2.8 }
  ];

  const recentErrors = [
    { timestamp: '2 mins ago', code: 'TIMEOUT', message: 'Request timeout after 3000ms' },
    { timestamp: '5 mins ago', code: 'TIMEOUT', message: 'Request timeout after 3000ms' },
    { timestamp: '8 mins ago', code: 'API_ERROR', message: 'Vendor API returned 503' },
    { timestamp: '12 mins ago', code: 'TIMEOUT', message: 'Request timeout after 3000ms' },
    { timestamp: '18 mins ago', code: 'INVALID_RESPONSE', message: 'Malformed JSON response' },
    { timestamp: '25 mins ago', code: 'TIMEOUT', message: 'Request timeout after 3000ms' },
    { timestamp: '32 mins ago', code: 'API_ERROR', message: 'Vendor API returned 500' },
    { timestamp: '45 mins ago', code: 'TIMEOUT', message: 'Request timeout after 3000ms' },
    { timestamp: '1 hour ago', code: 'TIMEOUT', message: 'Request timeout after 3000ms' },
    { timestamp: '1 hour ago', code: 'API_ERROR', message: 'Vendor API returned 502' }
  ];

  const incidents = [
    { 
      date: 'Feb 17, 2026', 
      vendor: 'TBO Holidays', 
      duration: '2h 15m', 
      entitiesAffected: 3,
      usersAffected: 12500,
      rootCause: 'Vendor infrastructure outage',
      resolution: 'Automatic fallback to Amadeus'
    },
    {
      date: 'Feb 14, 2026',
      vendor: 'Hotelbeds',
      duration: '45m',
      entitiesAffected: 2,
      usersAffected: 4200,
      rootCause: 'API rate limit exceeded',
      resolution: 'Increased rate limits with vendor'
    },
    {
      date: 'Feb 10, 2026',
      vendor: 'Woohoo',
      duration: '1h 30m',
      entitiesAffected: 4,
      usersAffected: 8900,
      rootCause: 'Database maintenance',
      resolution: 'Scheduled maintenance completed'
    }
  ];

  return (
    <div className="flex-1 bg-[#F8FAFC] overflow-auto">
      <div className="p-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-2xl font-bold text-[#1E293B]">Vendor Health Monitor</h1>
          <p className="text-sm text-[#94A3B8] mt-1">Real-time vendor performance and incident tracking</p>
        </div>

        {/* Main Content */}
        <div className="grid grid-cols-3 gap-6 mb-6">
          {/* Left Panel - Vendor Performance Table */}
          <div className="col-span-2 bg-white rounded-lg p-6 shadow-sm border border-[#E2E8F0]">
            <h3 className="text-lg font-semibold text-[#1E293B] mb-4">Vendor Performance</h3>

            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-[#E2E8F0]">
                    <th className="text-left py-3 px-4 text-xs font-semibold text-[#475569] uppercase tracking-wider">
                      Vendor
                    </th>
                    <th className="text-left py-3 px-4 text-xs font-semibold text-[#475569] uppercase tracking-wider">
                      Status
                    </th>
                    <th className="text-right py-3 px-4 text-xs font-semibold text-[#475569] uppercase tracking-wider">
                      Uptime (30d)
                    </th>
                    <th className="text-right py-3 px-4 text-xs font-semibold text-[#475569] uppercase tracking-wider">
                      Avg Latency
                    </th>
                    <th className="text-right py-3 px-4 text-xs font-semibold text-[#475569] uppercase tracking-wider">
                      P95 Latency
                    </th>
                    <th className="text-center py-3 px-4 text-xs font-semibold text-[#475569] uppercase tracking-wider">
                      Error Rate
                    </th>
                    <th className="text-right py-3 px-4 text-xs font-semibold text-[#475569] uppercase tracking-wider">
                      Entities
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {vendors.map(vendor => {
                    const isSelected = selectedVendor.id === vendor.id;
                    const rowBg = vendor.status === 'DEGRADED' ? 'bg-[#D97706]/5' : vendor.status === 'DOWN' ? 'bg-[#DC2626]/5' : '';

                    return (
                      <tr 
                        key={vendor.id} 
                        className={`border-b border-[#E2E8F0] cursor-pointer hover:bg-[#F8FAFC] ${rowBg} ${isSelected ? 'ring-2 ring-[#1A56DB]' : ''}`}
                        onClick={() => setSelectedVendor(vendor)}
                      >
                        <td className="py-3 px-4">
                          <div className="text-sm font-medium text-[#1E293B]">{vendor.name}</div>
                          <div className="text-xs text-[#94A3B8]">{vendor.modules.join(', ')}</div>
                        </td>
                        <td className="py-3 px-4">
                          <VendorStatusChip status={vendor.status} />
                        </td>
                        <td className="py-3 px-4 text-right">
                          <span className="text-sm text-[#1E293B]">{vendor.uptime}%</span>
                        </td>
                        <td className="py-3 px-4 text-right">
                          <span className="text-sm text-[#1E293B] font-mono">{vendor.latency}ms</span>
                        </td>
                        <td className="py-3 px-4 text-right">
                          <span className="text-sm text-[#1E293B] font-mono">{Math.round(vendor.latency * 1.5)}ms</span>
                        </td>
                        <td className="py-3 px-4">
                          <div className="flex items-center gap-2 justify-center">
                            <div className="w-16 h-6">
                              <Sparkline data={[0.2, 0.3, 0.5, 0.4, 0.6, 0.8, 1.2, 1.5, 1.8, 2.1, 2.5, vendor.errorRate]} />
                            </div>
                            <span className="text-sm text-[#1E293B] font-mono">{vendor.errorRate}%</span>
                          </div>
                        </td>
                        <td className="py-3 px-4 text-right">
                          <span className="text-sm text-[#1E293B]">
                            {vendors.filter(v => v.id === vendor.id).length * 2}
                          </span>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>

          {/* Right Panel - Selected Vendor Detail */}
          <div className="bg-white rounded-lg p-6 shadow-sm border border-[#E2E8F0]">
            <div className="mb-4">
              <div className="flex items-center gap-2 mb-2">
                <h3 className="text-lg font-semibold text-[#1E293B]">{selectedVendor.name}</h3>
                <VendorStatusChip status={selectedVendor.status} />
              </div>
              <div className="text-xs text-[#94A3B8]">{selectedVendor.modules.join(' · ')}</div>
            </div>

            {/* Real-time Latency */}
            <div className="mb-6 p-4 bg-[#F8FAFC] rounded">
              <div className="text-xs text-[#94A3B8] mb-1">Current Latency</div>
              <div className="flex items-baseline gap-2">
                <span className="text-3xl font-bold text-[#1E293B] font-mono">{selectedVendor.latency}ms</span>
                {selectedVendor.status === 'DEGRADED' ? (
                  <TrendingUp className="w-5 h-5 text-[#D97706]" />
                ) : (
                  <TrendingDown className="w-5 h-5 text-[#059669]" />
                )}
              </div>
            </div>

            {/* Error Rate Chart */}
            <div className="mb-6">
              <div className="text-sm font-medium text-[#1E293B] mb-3">Error Rate (7 days)</div>
              <div className="h-32">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={errorRateData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" />
                    <XAxis 
                      dataKey="day" 
                      tick={{ fontSize: 10, fill: '#94A3B8' }}
                      tickFormatter={(val) => val.split(' ')[1]}
                    />
                    <YAxis 
                      tick={{ fontSize: 10, fill: '#94A3B8' }}
                      tickFormatter={(val) => `${val}%`}
                    />
                    <Tooltip 
                      contentStyle={{ fontSize: 12, borderRadius: 4 }}
                      formatter={(value) => [`${value}%`, 'Error Rate']}
                    />
                    <Line 
                      type="monotone" 
                      dataKey="rate" 
                      stroke="#DC2626" 
                      strokeWidth={2}
                      dot={{ fill: '#DC2626', r: 3 }}
                    />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            </div>

            {/* Recent Errors */}
            <div className="mb-6">
              <div className="text-sm font-medium text-[#1E293B] mb-3">Recent Errors</div>
              <div className="space-y-2 max-h-48 overflow-y-auto">
                {recentErrors.slice(0, 5).map((error, idx) => (
                  <div key={idx} className="text-xs border-l-2 border-[#DC2626] pl-2 py-1">
                    <div className="text-[#475569] font-mono">{error.code}</div>
                    <div className="text-[#94A3B8]">{error.message}</div>
                    <div className="text-[#94A3B8]">{error.timestamp}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* Action Buttons */}
            <div className="space-y-2">
              <button className="w-full px-4 py-2 bg-[#1A56DB] text-white rounded text-sm hover:bg-[#1A56DB]/90 transition-colors">
                Switch Primary Vendor
              </button>
              <button className="w-full px-4 py-2 border border-[#DC2626] text-[#DC2626] rounded text-sm hover:bg-[#DC2626]/5 transition-colors">
                Disable Vendor
              </button>
            </div>
          </div>
        </div>

        {/* Incident History */}
        <div className="bg-white rounded-lg p-6 shadow-sm border border-[#E2E8F0]">
          <h3 className="text-lg font-semibold text-[#1E293B] mb-4">Incident History</h3>

          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-[#E2E8F0]">
                  <th className="text-left py-3 px-4 text-xs font-semibold text-[#475569] uppercase tracking-wider">
                    Date
                  </th>
                  <th className="text-left py-3 px-4 text-xs font-semibold text-[#475569] uppercase tracking-wider">
                    Vendor
                  </th>
                  <th className="text-left py-3 px-4 text-xs font-semibold text-[#475569] uppercase tracking-wider">
                    Duration
                  </th>
                  <th className="text-right py-3 px-4 text-xs font-semibold text-[#475569] uppercase tracking-wider">
                    Entities Affected
                  </th>
                  <th className="text-right py-3 px-4 text-xs font-semibold text-[#475569] uppercase tracking-wider">
                    Users Affected
                  </th>
                  <th className="text-left py-3 px-4 text-xs font-semibold text-[#475569] uppercase tracking-wider">
                    Root Cause
                  </th>
                  <th className="text-left py-3 px-4 text-xs font-semibold text-[#475569] uppercase tracking-wider">
                    Resolution
                  </th>
                </tr>
              </thead>
              <tbody>
                {incidents.map((incident, idx) => (
                  <tr key={idx} className="border-b border-[#E2E8F0] hover:bg-[#F8FAFC]">
                    <td className="py-3 px-4">
                      <span className="text-sm text-[#1E293B]">{incident.date}</span>
                    </td>
                    <td className="py-3 px-4">
                      <span className="text-sm text-[#1E293B]">{incident.vendor}</span>
                    </td>
                    <td className="py-3 px-4">
                      <span className="text-sm text-[#1E293B] font-mono">{incident.duration}</span>
                    </td>
                    <td className="py-3 px-4 text-right">
                      <span className="text-sm text-[#1E293B]">{incident.entitiesAffected}</span>
                    </td>
                    <td className="py-3 px-4 text-right">
                      <span className="text-sm text-[#1E293B]">{incident.usersAffected.toLocaleString()}</span>
                    </td>
                    <td className="py-3 px-4">
                      <span className="text-sm text-[#475569]">{incident.rootCause}</span>
                    </td>
                    <td className="py-3 px-4">
                      <span className="text-sm text-[#475569]">{incident.resolution}</span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
