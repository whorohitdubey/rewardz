import { useState } from 'react';
import { AlertTriangle, Check, X, Play, Download, ChevronDown } from 'lucide-react';

interface SKUMismatch {
  id: string;
  brand: string;
  platformSKU: string;
  oldVendorSKU: string;
  newVendorSKU: string;
  detectedAt: string;
  vendor: string;
  testStatus: 'pending' | 'testing' | 'passed' | 'failed';
}

export function SKUManagerScreen() {
  const [mismatches, setMismatches] = useState<SKUMismatch[]>([
    { 
      id: '1', 
      brand: 'Amazon', 
      platformSKU: 'EGV-AMZ-001', 
      oldVendorSKU: 'AMZ-IND-001', 
      newVendorSKU: 'AMZ-IND-001-V2',
      detectedAt: '2 hours ago',
      vendor: 'Woohoo',
      testStatus: 'pending'
    },
    { 
      id: '2', 
      brand: 'Flipkart', 
      platformSKU: 'EGV-FLK-002', 
      oldVendorSKU: 'FLK-IND-002', 
      newVendorSKU: 'FLIP-V3-002',
      detectedAt: '5 hours ago',
      vendor: 'QwikCilver',
      testStatus: 'pending'
    },
    { 
      id: '3', 
      brand: 'Myntra', 
      platformSKU: 'EGV-MYN-112', 
      oldVendorSKU: 'MYN-IND-112', 
      newVendorSKU: 'MYNTRA-2026-112',
      detectedAt: '1 day ago',
      vendor: 'Woohoo',
      testStatus: 'pending'
    }
  ]);

  const [selectedMismatch, setSelectedMismatch] = useState<SKUMismatch | null>(null);
  const [testResults, setTestResults] = useState<{ [key: string]: any }>({});

  const handleTest = (mismatch: SKUMismatch) => {
    setMismatches(prev => prev.map(m => 
      m.id === mismatch.id ? { ...m, testStatus: 'testing' } : m
    ));

    setTimeout(() => {
      const success = Math.random() > 0.3; // 70% success rate
      setMismatches(prev => prev.map(m => 
        m.id === mismatch.id ? { ...m, testStatus: success ? 'passed' : 'failed' } : m
      ));
      if (success) {
        setTestResults(prev => ({
          ...prev,
          [mismatch.id]: {
            voucherCode: 'XXXXX-XXXXX-XXXXX',
            pin: '1234',
            expiryDate: '2027-12-31',
            amount: 500
          }
        }));
      } else {
        setTestResults(prev => ({
          ...prev,
          [mismatch.id]: {
            error: 'SKU_NOT_FOUND',
            message: 'Vendor returned error: SKU not found in catalog'
          }
        }));
      }
    }, 2000);
  };

  const handleAccept = (id: string) => {
    setMismatches(prev => prev.filter(m => m.id !== id));
  };

  const handleReject = (id: string) => {
    setMismatches(prev => prev.filter(m => m.id !== id));
  };

  const handleBulkAccept = () => {
    const passedMismatches = mismatches.filter(m => m.testStatus === 'passed');
    setMismatches(prev => prev.filter(m => m.testStatus !== 'passed'));
  };

  return (
    <div className="flex-1 bg-[#F8FAFC] overflow-auto">
      <div className="p-8">
        {/* Header */}
        <div className="mb-6">
          <h1 className="text-2xl font-bold text-[#1E293B]">SKU Manager</h1>
          <p className="text-sm text-[#94A3B8] mt-1">
            Detect and resolve SKU mismatches between platform and vendors
          </p>
        </div>

        {/* Alert Banner */}
        {mismatches.length > 0 && (
          <div className="bg-[#D97706]/10 border border-[#D97706]/20 rounded-lg p-4 mb-6">
            <div className="flex items-start gap-3">
              <AlertTriangle className="w-5 h-5 text-[#D97706] flex-shrink-0 mt-0.5" />
              <div className="flex-1">
                <h3 className="text-sm font-semibold text-[#1E293B] mb-1">
                  {mismatches.length} Potential SKU Mismatches Detected
                </h3>
                <p className="text-sm text-[#475569] mb-3">
                  These SKU changes were detected from the last vendor sync. Review and test before accepting 
                  to prevent redemption failures.
                </p>
                <div className="flex items-center gap-2">
                  <button 
                    onClick={() => alert('Review all')}
                    className="text-sm text-[#D97706] hover:underline font-medium"
                  >
                    Review All →
                  </button>
                  <span className="text-[#94A3B8]">|</span>
                  <button 
                    onClick={handleBulkAccept}
                    disabled={!mismatches.some(m => m.testStatus === 'passed')}
                    className="text-sm text-[#059669] hover:underline font-medium disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    Accept All Passed
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Mismatch Cards */}
        <div className="space-y-4">
          {mismatches.map(mismatch => (
            <div 
              key={mismatch.id}
              className="bg-white rounded-lg border-2 border-[#D97706] shadow-sm overflow-hidden"
            >
              {/* Card Header */}
              <div className="bg-[#D97706]/5 p-4 border-b border-[#D97706]/20">
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="text-lg font-semibold text-[#1E293B]">{mismatch.brand}</h3>
                    <p className="text-sm text-[#475569] mt-1">
                      Platform SKU: <span className="font-mono">{mismatch.platformSKU}</span> · 
                      Vendor: {mismatch.vendor} · Detected: {mismatch.detectedAt}
                    </p>
                  </div>
                  <div className="flex items-center gap-2">
                    {mismatch.testStatus === 'pending' && (
                      <button
                        onClick={() => handleTest(mismatch)}
                        className="px-3 py-1.5 bg-[#1A56DB] text-white rounded text-sm hover:bg-[#1A56DB]/90 flex items-center gap-2"
                      >
                        <Play className="w-4 h-4" />
                        Test Redemption
                      </button>
                    )}
                    {mismatch.testStatus === 'testing' && (
                      <div className="flex items-center gap-2 text-sm text-[#475569]">
                        <div className="w-4 h-4 border-2 border-[#1A56DB] border-t-transparent rounded-full animate-spin" />
                        Testing...
                      </div>
                    )}
                    {mismatch.testStatus === 'passed' && (
                      <div className="flex items-center gap-2 text-sm text-[#059669] bg-[#059669]/10 px-3 py-1.5 rounded">
                        <Check className="w-4 h-4" />
                        Test Passed
                      </div>
                    )}
                    {mismatch.testStatus === 'failed' && (
                      <div className="flex items-center gap-2 text-sm text-[#DC2626] bg-[#DC2626]/10 px-3 py-1.5 rounded">
                        <X className="w-4 h-4" />
                        Test Failed
                      </div>
                    )}
                  </div>
                </div>
              </div>

              {/* SKU Comparison */}
              <div className="p-4">
                <div className="grid grid-cols-2 gap-4 mb-4">
                  {/* Old SKU */}
                  <div className="bg-[#DC2626]/5 border border-[#DC2626]/20 rounded-lg p-4">
                    <div className="text-xs text-[#94A3B8] mb-2">Previous Vendor SKU</div>
                    <div className="text-lg font-mono font-bold text-[#DC2626] mb-2 line-through">
                      {mismatch.oldVendorSKU}
                    </div>
                    <div className="text-xs text-[#475569]">
                      This SKU was in use until {mismatch.detectedAt}
                    </div>
                  </div>

                  {/* New SKU */}
                  <div className="bg-[#059669]/5 border border-[#059669]/20 rounded-lg p-4">
                    <div className="text-xs text-[#94A3B8] mb-2">New Vendor SKU</div>
                    <div className="text-lg font-mono font-bold text-[#059669] mb-2">
                      {mismatch.newVendorSKU}
                    </div>
                    <div className="text-xs text-[#475569]">
                      Detected in latest sync from {mismatch.vendor}
                    </div>
                  </div>
                </div>

                {/* Test Results */}
                {testResults[mismatch.id] && (
                  <div className={`
                    rounded-lg p-4 mb-4
                    ${mismatch.testStatus === 'passed' 
                      ? 'bg-[#059669]/5 border border-[#059669]/20' 
                      : 'bg-[#DC2626]/5 border border-[#DC2626]/20'
                    }
                  `}>
                    <div className="flex items-start gap-3">
                      {mismatch.testStatus === 'passed' ? (
                        <Check className="w-5 h-5 text-[#059669] flex-shrink-0 mt-0.5" />
                      ) : (
                        <AlertTriangle className="w-5 h-5 text-[#DC2626] flex-shrink-0 mt-0.5" />
                      )}
                      <div className="flex-1">
                        <h4 className="text-sm font-semibold text-[#1E293B] mb-2">
                          Sandbox Test Result
                        </h4>
                        {mismatch.testStatus === 'passed' ? (
                          <div className="text-sm space-y-1">
                            <div className="flex items-center gap-2">
                              <span className="text-[#94A3B8]">Voucher Code:</span>
                              <span className="font-mono text-[#059669]">{testResults[mismatch.id].voucherCode}</span>
                            </div>
                            <div className="flex items-center gap-2">
                              <span className="text-[#94A3B8]">PIN:</span>
                              <span className="font-mono text-[#059669]">{testResults[mismatch.id].pin}</span>
                            </div>
                            <div className="flex items-center gap-2">
                              <span className="text-[#94A3B8]">Amount:</span>
                              <span className="font-mono text-[#059669]">₹{testResults[mismatch.id].amount}</span>
                            </div>
                            <div className="flex items-center gap-2">
                              <span className="text-[#94A3B8]">Expiry:</span>
                              <span className="font-mono text-[#059669]">{testResults[mismatch.id].expiryDate}</span>
                            </div>
                          </div>
                        ) : (
                          <div className="text-sm space-y-1">
                            <div className="flex items-center gap-2">
                              <span className="text-[#94A3B8]">Error Code:</span>
                              <span className="font-mono text-[#DC2626]">{testResults[mismatch.id].error}</span>
                            </div>
                            <div className="text-[#475569] mt-2">{testResults[mismatch.id].message}</div>
                          </div>
                        )}
                        
                        {/* Raw Response */}
                        <details className="mt-3">
                          <summary className="text-xs text-[#1A56DB] cursor-pointer hover:underline">
                            View raw vendor response
                          </summary>
                          <pre className="mt-2 p-3 bg-[#1E293B] text-[#94A3B8] text-xs rounded font-mono overflow-x-auto">
                            {JSON.stringify(testResults[mismatch.id], null, 2)}
                          </pre>
                        </details>
                      </div>
                    </div>
                  </div>
                )}

                {/* Actions */}
                <div className="flex items-center justify-between pt-4 border-t border-[#E2E8F0]">
                  <div className="text-xs text-[#475569]">
                    Accepting this change will update {mismatch.platformSKU} across all entities using this product
                  </div>
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => handleReject(mismatch.id)}
                      className="px-4 py-2 border border-[#DC2626] text-[#DC2626] rounded text-sm hover:bg-[#DC2626]/5 transition-colors"
                    >
                      Reject & Keep Old
                    </button>
                    <button
                      onClick={() => handleAccept(mismatch.id)}
                      disabled={mismatch.testStatus !== 'passed'}
                      className="px-4 py-2 bg-[#059669] text-white rounded text-sm hover:bg-[#059669]/90 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      Accept New SKU
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Empty State */}
        {mismatches.length === 0 && (
          <div className="bg-white rounded-lg border border-[#E2E8F0] p-12 text-center">
            <Check className="w-16 h-16 text-[#059669] mx-auto mb-4" />
            <h3 className="text-lg font-semibold text-[#1E293B] mb-2">
              All SKUs Synchronized
            </h3>
            <p className="text-sm text-[#475569]">
              No mismatches detected. All platform SKUs match vendor SKUs.
            </p>
          </div>
        )}

        {/* Audit Trail */}
        {mismatches.length === 0 && (
          <div className="mt-6 bg-white rounded-lg border border-[#E2E8F0] p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold text-[#1E293B]">Recent SKU Changes</h3>
              <button className="text-sm text-[#1A56DB] hover:underline flex items-center gap-2">
                <Download className="w-4 h-4" />
                Export Audit Log
              </button>
            </div>
            
            <div className="space-y-3">
              {[
                { date: '2 hours ago', brand: 'Amazon', action: 'SKU updated', oldSKU: 'AMZ-IND-001', newSKU: 'AMZ-IND-001-V2', user: 'Priya S.' },
                { date: '5 hours ago', brand: 'Flipkart', action: 'SKU updated', oldSKU: 'FLK-IND-002', newSKU: 'FLIP-V3-002', user: 'System' },
                { date: '1 day ago', brand: 'Myntra', action: 'SKU updated', oldSKU: 'MYN-IND-112', newSKU: 'MYNTRA-2026-112', user: 'Rahul M.' }
              ].map((log, idx) => (
                <div key={idx} className="flex items-center justify-between p-3 bg-[#F8FAFC] rounded text-sm">
                  <div className="flex items-center gap-4">
                    <span className="text-[#94A3B8] w-24">{log.date}</span>
                    <span className="text-[#1E293B] font-medium w-32">{log.brand}</span>
                    <span className="text-[#475569]">{log.action}</span>
                    <span className="font-mono text-[#DC2626] line-through text-xs">{log.oldSKU}</span>
                    <span className="text-[#94A3B8]">→</span>
                    <span className="font-mono text-[#059669] text-xs">{log.newSKU}</span>
                  </div>
                  <span className="text-[#94A3B8]">by {log.user}</span>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
