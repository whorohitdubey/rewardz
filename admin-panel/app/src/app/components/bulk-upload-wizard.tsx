import { useState } from 'react';
import { Upload, Check, AlertTriangle, Download, X, ChevronRight } from 'lucide-react';

type WizardStep = 'upload' | 'mapping' | 'validation' | 'confirmation';

interface ValidationError {
  row: number;
  field: string;
  value: string;
  error: string;
}

export function BulkUploadWizard() {
  const [currentStep, setCurrentStep] = useState<WizardStep>('upload');
  const [uploadedFile, setUploadedFile] = useState<File | null>(null);
  const [validationErrors, setValidationErrors] = useState<ValidationError[]>([
    { row: 3, field: 'Cost Price', value: 'abc', error: 'Must be a valid number' },
    { row: 7, field: 'Vendor SKU', value: '', error: 'Required field cannot be empty' },
    { row: 12, field: 'Margin %', value: '-2', error: 'Cannot be negative' },
    { row: 15, field: 'Category', value: 'Electronics & Gadgets', error: 'Category does not exist' },
    { row: 23, field: 'Stock', value: '1000000', error: 'Exceeds maximum allowed value (100,000)' }
  ]);

  const steps = [
    { id: 'upload', label: 'Upload File', icon: '1' },
    { id: 'mapping', label: 'Column Mapping', icon: '2' },
    { id: 'validation', label: 'Validation', icon: '3' },
    { id: 'confirmation', label: 'Confirmation', icon: '4' }
  ];

  const getCurrentStepIndex = () => steps.findIndex(s => s.id === currentStep);

  return (
    <div className="flex-1 bg-[#F8FAFC] overflow-auto">
      <div className="p-8">
        {/* Header */}
        <div className="mb-6">
          <h1 className="text-2xl font-bold text-[#1E293B]">Bulk Upload</h1>
          <p className="text-sm text-[#94A3B8] mt-1">
            Upload and validate multiple products at once
          </p>
        </div>

        {/* Stepper */}
        <div className="bg-white rounded-lg border border-[#E2E8F0] p-6 mb-6">
          <div className="flex items-center justify-between">
            {steps.map((step, idx) => {
              const stepIndex = steps.findIndex(s => s.id === step.id);
              const isActive = currentStep === step.id;
              const isCompleted = getCurrentStepIndex() > stepIndex;

              return (
                <div key={step.id} className="flex items-center flex-1">
                  <div className="flex items-center gap-3">
                    <div className={`
                      w-10 h-10 rounded-full flex items-center justify-center font-semibold
                      ${isCompleted 
                        ? 'bg-[#059669] text-white' 
                        : isActive 
                        ? 'bg-[#1A56DB] text-white' 
                        : 'bg-[#E2E8F0] text-[#94A3B8]'
                      }
                    `}>
                      {isCompleted ? <Check className="w-5 h-5" /> : step.icon}
                    </div>
                    <div>
                      <div className={`text-sm font-medium ${isActive ? 'text-[#1E293B]' : 'text-[#94A3B8]'}`}>
                        {step.label}
                      </div>
                    </div>
                  </div>
                  {idx < steps.length - 1 && (
                    <div className={`flex-1 h-px mx-4 ${isCompleted ? 'bg-[#059669]' : 'bg-[#E2E8F0]'}`} />
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* Step Content */}
        {currentStep === 'upload' && (
          <UploadStep 
            onFileSelect={setUploadedFile}
            onNext={() => setCurrentStep('mapping')}
          />
        )}

        {currentStep === 'mapping' && (
          <MappingStep
            onBack={() => setCurrentStep('upload')}
            onNext={() => setCurrentStep('validation')}
          />
        )}

        {currentStep === 'validation' && (
          <ValidationStep
            errors={validationErrors}
            onBack={() => setCurrentStep('mapping')}
            onNext={() => setCurrentStep('confirmation')}
          />
        )}

        {currentStep === 'confirmation' && (
          <ConfirmationStep
            onBack={() => setCurrentStep('validation')}
            onConfirm={() => alert('Products uploaded!')}
          />
        )}
      </div>
    </div>
  );
}

function UploadStep({ onFileSelect, onNext }: { onFileSelect: (file: File) => void; onNext: () => void; }) {
  const [dragActive, setDragActive] = useState(false);

  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      onFileSelect(e.dataTransfer.files[0]);
    }
  };

  return (
    <div className="bg-white rounded-lg border border-[#E2E8F0] p-8">
      <h2 className="text-lg font-semibold text-[#1E293B] mb-4">Upload Your File</h2>
      
      {/* Download Template */}
      <div className="bg-[#1A56DB]/5 border border-[#1A56DB]/20 rounded-lg p-4 mb-6">
        <div className="flex items-start gap-3">
          <Download className="w-5 h-5 text-[#1A56DB] flex-shrink-0 mt-0.5" />
          <div className="flex-1">
            <h3 className="text-sm font-semibold text-[#1E293B] mb-1">
              First time uploading?
            </h3>
            <p className="text-sm text-[#475569] mb-3">
              Download our CSV template to ensure your data is formatted correctly
            </p>
            <button className="text-sm text-[#1A56DB] hover:underline font-medium flex items-center gap-2">
              <Download className="w-4 h-4" />
              Download Template (CSV)
            </button>
          </div>
        </div>
      </div>

      {/* Upload Area */}
      <div
        onDragEnter={handleDrag}
        onDragLeave={handleDrag}
        onDragOver={handleDrag}
        onDrop={handleDrop}
        className={`
          border-2 border-dashed rounded-lg p-12 text-center transition-colors
          ${dragActive 
            ? 'border-[#1A56DB] bg-[#1A56DB]/5' 
            : 'border-[#E2E8F0] hover:border-[#1A56DB]/50'
          }
        `}
      >
        <Upload className="w-12 h-12 text-[#94A3B8] mx-auto mb-4" />
        <h3 className="text-lg font-semibold text-[#1E293B] mb-2">
          Drop your CSV file here
        </h3>
        <p className="text-sm text-[#475569] mb-4">
          or click to browse your computer
        </p>
        <input
          type="file"
          accept=".csv,.xlsx"
          onChange={(e) => {
            if (e.target.files && e.target.files[0]) {
              onFileSelect(e.target.files[0]);
            }
          }}
          className="hidden"
          id="file-upload"
        />
        <label
          htmlFor="file-upload"
          className="inline-block px-4 py-2 bg-[#1A56DB] text-white rounded cursor-pointer hover:bg-[#1A56DB]/90"
        >
          Choose File
        </label>
        <p className="text-xs text-[#94A3B8] mt-4">
          Supported formats: CSV, XLSX · Max file size: 10 MB
        </p>
      </div>

      {/* Requirements */}
      <div className="mt-6 bg-[#F8FAFC] rounded-lg p-4">
        <h3 className="text-sm font-semibold text-[#1E293B] mb-2">File Requirements</h3>
        <ul className="space-y-1 text-sm text-[#475569]">
          <li>• First row must contain column headers</li>
          <li>• Required columns: Brand, Category, Cost Price, Vendor SKU</li>
          <li>• Use UTF-8 encoding for special characters</li>
          <li>• Maximum 10,000 rows per upload</li>
        </ul>
      </div>

      {/* Actions */}
      <div className="mt-6 flex justify-end">
        <button
          onClick={onNext}
          className="px-6 py-2 bg-[#1A56DB] text-white rounded hover:bg-[#1A56DB]/90 transition-colors flex items-center gap-2"
        >
          Next: Column Mapping
          <ChevronRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}

function MappingStep({ onBack, onNext }: { onBack: () => void; onNext: () => void; }) {
  const csvColumns = ['product_name', 'category_name', 'price', 'sku_code', 'stock_qty', 'margin_percent'];
  const platformFields = ['Brand', 'Category', 'Cost Price', 'Vendor SKU', 'Stock', 'Margin %'];

  return (
    <div className="bg-white rounded-lg border border-[#E2E8F0] p-8">
      <h2 className="text-lg font-semibold text-[#1E293B] mb-4">Map Columns</h2>
      <p className="text-sm text-[#475569] mb-6">
        Match your CSV columns to our platform fields
      </p>

      <div className="space-y-4">
        {platformFields.map((field, idx) => (
          <div key={field} className="grid grid-cols-3 gap-4 items-center">
            <div className="text-sm font-medium text-[#1E293B]">
              {field}
              {['Brand', 'Category', 'Cost Price', 'Vendor SKU'].includes(field) && (
                <span className="text-[#DC2626] ml-1">*</span>
              )}
            </div>
            <div className="text-center text-[#94A3B8]">→</div>
            <select className="px-3 py-2 border border-[#E2E8F0] rounded text-sm">
              <option value="">Select column...</option>
              {csvColumns.map(col => (
                <option key={col} value={col} selected={idx < csvColumns.length}>
                  {col}
                </option>
              ))}
            </select>
          </div>
        ))}
      </div>

      {/* Preview */}
      <div className="mt-6 bg-[#F8FAFC] rounded-lg p-4">
        <h3 className="text-sm font-semibold text-[#1E293B] mb-3">Preview (First 3 Rows)</h3>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-[#E2E8F0]">
                <th className="text-left py-2 text-[#475569]">Brand</th>
                <th className="text-left py-2 text-[#475569]">Category</th>
                <th className="text-right py-2 text-[#475569]">Cost Price</th>
                <th className="text-left py-2 text-[#475569]">SKU</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b border-[#E2E8F0]">
                <td className="py-2">Amazon</td>
                <td className="py-2">E-Commerce</td>
                <td className="py-2 text-right font-mono">980</td>
                <td className="py-2 font-mono text-xs">AMZ-IND-001</td>
              </tr>
              <tr className="border-b border-[#E2E8F0]">
                <td className="py-2">Flipkart</td>
                <td className="py-2">E-Commerce</td>
                <td className="py-2 text-right font-mono">975</td>
                <td className="py-2 font-mono text-xs">FLK-IND-002</td>
              </tr>
              <tr>
                <td className="py-2">Starbucks</td>
                <td className="py-2">Food & Beverage</td>
                <td className="py-2 text-right font-mono">485</td>
                <td className="py-2 font-mono text-xs">SBX-IND-045</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      {/* Actions */}
      <div className="mt-6 flex justify-between">
        <button
          onClick={onBack}
          className="px-6 py-2 text-[#475569] hover:text-[#1E293B] transition-colors"
        >
          Back
        </button>
        <button
          onClick={onNext}
          className="px-6 py-2 bg-[#1A56DB] text-white rounded hover:bg-[#1A56DB]/90 transition-colors flex items-center gap-2"
        >
          Next: Validate Data
          <ChevronRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}

function ValidationStep({ errors, onBack, onNext }: { errors: ValidationError[]; onBack: () => void; onNext: () => void; }) {
  const totalRows = 250;
  const validRows = totalRows - errors.length;

  return (
    <div className="bg-white rounded-lg border border-[#E2E8F0] p-8">
      <h2 className="text-lg font-semibold text-[#1E293B] mb-4">Validation Results</h2>
      
      {/* Summary */}
      <div className="grid grid-cols-3 gap-4 mb-6">
        <div className="bg-[#F8FAFC] rounded-lg p-4 border border-[#E2E8F0]">
          <div className="text-sm text-[#94A3B8] mb-1">Total Rows</div>
          <div className="text-2xl font-bold text-[#1E293B]">{totalRows}</div>
        </div>
        <div className="bg-[#059669]/5 rounded-lg p-4 border border-[#059669]/20">
          <div className="text-sm text-[#94A3B8] mb-1">Valid</div>
          <div className="text-2xl font-bold text-[#059669]">{validRows}</div>
        </div>
        <div className="bg-[#DC2626]/5 rounded-lg p-4 border border-[#DC2626]/20">
          <div className="text-sm text-[#94A3B8] mb-1">Errors</div>
          <div className="text-2xl font-bold text-[#DC2626]">{errors.length}</div>
        </div>
      </div>

      {/* Error List */}
      {errors.length > 0 && (
        <div className="mb-6">
          <div className="flex items-center justify-between mb-3">
            <h3 className="text-sm font-semibold text-[#1E293B]">
              Validation Errors ({errors.length})
            </h3>
            <button className="text-sm text-[#1A56DB] hover:underline flex items-center gap-2">
              <Download className="w-4 h-4" />
              Download Error Report
            </button>
          </div>

          <div className="border border-[#E2E8F0] rounded-lg overflow-hidden">
            <table className="w-full">
              <thead className="bg-[#F8FAFC]">
                <tr className="border-b border-[#E2E8F0]">
                  <th className="text-left py-3 px-4 text-xs font-semibold text-[#475569] uppercase">Row</th>
                  <th className="text-left py-3 px-4 text-xs font-semibold text-[#475569] uppercase">Field</th>
                  <th className="text-left py-3 px-4 text-xs font-semibold text-[#475569] uppercase">Value</th>
                  <th className="text-left py-3 px-4 text-xs font-semibold text-[#475569] uppercase">Error</th>
                </tr>
              </thead>
              <tbody>
                {errors.map((error, idx) => (
                  <tr key={idx} className="border-b border-[#E2E8F0] hover:bg-[#F8FAFC]">
                    <td className="py-3 px-4 font-mono text-sm text-[#1E293B]">{error.row}</td>
                    <td className="py-3 px-4 text-sm text-[#475569]">{error.field}</td>
                    <td className="py-3 px-4 font-mono text-sm text-[#DC2626]">{error.value || '(empty)'}</td>
                    <td className="py-3 px-4 text-sm text-[#DC2626]">
                      <div className="flex items-center gap-2">
                        <AlertTriangle className="w-4 h-4 flex-shrink-0" />
                        {error.error}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Options */}
      <div className="bg-[#D97706]/10 border border-[#D97706]/20 rounded-lg p-4 mb-6">
        <div className="flex items-start gap-3">
          <AlertTriangle className="w-5 h-5 text-[#D97706] flex-shrink-0 mt-0.5" />
          <div className="flex-1">
            <h3 className="text-sm font-semibold text-[#1E293B] mb-2">What would you like to do?</h3>
            <div className="space-y-2">
              <label className="flex items-start gap-2">
                <input type="radio" name="error-action" defaultChecked className="mt-0.5" />
                <div className="text-sm">
                  <div className="font-medium text-[#1E293B]">Skip rows with errors</div>
                  <div className="text-[#475569]">Import {validRows} valid rows and skip {errors.length} rows with errors</div>
                </div>
              </label>
              <label className="flex items-start gap-2">
                <input type="radio" name="error-action" className="mt-0.5" />
                <div className="text-sm">
                  <div className="font-medium text-[#1E293B]">Fix errors and re-upload</div>
                  <div className="text-[#475569]">Download error report, fix the issues, and upload again</div>
                </div>
              </label>
            </div>
          </div>
        </div>
      </div>

      {/* Actions */}
      <div className="flex justify-between">
        <button
          onClick={onBack}
          className="px-6 py-2 text-[#475569] hover:text-[#1E293B] transition-colors"
        >
          Back
        </button>
        <button
          onClick={onNext}
          className="px-6 py-2 bg-[#1A56DB] text-white rounded hover:bg-[#1A56DB]/90 transition-colors flex items-center gap-2"
        >
          Continue with {validRows} Valid Rows
          <ChevronRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}

function ConfirmationStep({ onBack, onConfirm }: { onBack: () => void; onConfirm: () => void; }) {
  return (
    <div className="bg-white rounded-lg border border-[#E2E8F0] p-8">
      <h2 className="text-lg font-semibold text-[#1E293B] mb-4">Confirm Upload</h2>
      
      {/* Summary */}
      <div className="bg-[#F8FAFC] rounded-lg p-6 mb-6">
        <h3 className="text-sm font-semibold text-[#1E293B] mb-4">Upload Summary</h3>
        <div className="space-y-3 text-sm">
          <div className="flex items-center justify-between">
            <span className="text-[#475569]">Products to be created:</span>
            <span className="font-bold text-[#1E293B]">245</span>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-[#475569]">SKU mappings to be updated:</span>
            <span className="font-bold text-[#1E293B]">0</span>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-[#475569]">Rows skipped (errors):</span>
            <span className="font-bold text-[#DC2626]">5</span>
          </div>
          <div className="pt-3 border-t border-[#E2E8F0] flex items-center justify-between">
            <span className="text-[#475569]">Total rows processed:</span>
            <span className="font-bold text-[#1E293B]">250</span>
          </div>
        </div>
      </div>

      {/* What Happens Next */}
      <div className="bg-[#1A56DB]/5 border border-[#1A56DB]/20 rounded-lg p-4 mb-6">
        <h3 className="text-sm font-semibold text-[#1E293B] mb-2">What happens next?</h3>
        <ul className="space-y-1 text-sm text-[#475569]">
          <li>• Products will be created with status "UNPUBLISHED"</li>
          <li>• You can review and edit products in the Product Library</li>
          <li>• Assign products to entities before publishing</li>
          <li>• All changes will be logged in the audit trail</li>
        </ul>
      </div>

      {/* Warning */}
      <div className="bg-[#D97706]/10 border border-[#D97706]/20 rounded-lg p-4 mb-6">
        <div className="flex items-start gap-3">
          <AlertTriangle className="w-5 h-5 text-[#D97706] flex-shrink-0 mt-0.5" />
          <div className="text-sm text-[#475569]">
            <span className="font-medium text-[#1E293B]">Important:</span> This operation cannot be 
            undone. Make sure you have reviewed the validation results before proceeding.
          </div>
        </div>
      </div>

      {/* Actions */}
      <div className="flex justify-between">
        <button
          onClick={onBack}
          className="px-6 py-2 text-[#475569] hover:text-[#1E293B] transition-colors"
        >
          Back
        </button>
        <button
          onClick={onConfirm}
          className="px-6 py-2 bg-[#059669] text-white rounded hover:bg-[#059669]/90 transition-colors flex items-center gap-2"
        >
          <Check className="w-4 h-4" />
          Confirm & Upload
        </button>
      </div>
    </div>
  );
}
