import React, { useCallback, useState } from 'react';
import { Upload, FileText, AlertCircle, X, RefreshCw } from 'lucide-react';
import * as XLSX from 'xlsx';
import { canUploadFile, formatFileSize, getFileSizeLimit, updateUsageStats, getUsageStats } from '../utils/subscription';
import SubscriptionModal from './SubscriptionModal';

interface FileUploadProps {
  onFileUpload: (data: any[]) => void;
  uploadedData?: any[];
  onClearFile?: () => void;
}

const FileUpload: React.FC<FileUploadProps> = ({ onFileUpload, uploadedData, onClearFile }) => {
  const [isDragOver, setIsDragOver] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [showSubscriptionModal, setShowSubscriptionModal] = useState(false);
  const [uploadedFileName, setUploadedFileName] = useState<string>('');

  const processFile = useCallback(async (file: File) => {
    // Check file size limit
    if (!canUploadFile(file.size)) {
      setShowSubscriptionModal(true);
      return;
    }

    setIsProcessing(true);
    setError(null);
    setUploadedFileName(file.name);

    try {
      const buffer = await file.arrayBuffer();
      let data: any[] = [];

      if (file.name.endsWith('.csv')) {
        const text = new TextDecoder().decode(buffer);
        const lines = text.split('\n').filter(line => line.trim());
        const headers = lines[0].split(',').map(h => h.trim().replace(/"/g, ''));
        
        data = lines.slice(1).map(line => {
          const values = line.split(',').map(v => v.trim().replace(/"/g, ''));
          const row: any = {};
          headers.forEach((header, index) => {
            row[header] = values[index] || '';
          });
          return row;
        });
      } else {
        const workbook = XLSX.read(buffer, { type: 'array' });
        const sheetName = workbook.SheetNames[0];
        const worksheet = workbook.Sheets[sheetName];
        data = XLSX.utils.sheet_to_json(worksheet);
      }

      if (data.length === 0) {
        throw new Error('No data found in the file');
      }

      onFileUpload(data);
      
      // Update usage stats
      const stats = getUsageStats();
      updateUsageStats({ filesUploaded: stats.filesUploaded + 1 });
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to process file');
    } finally {
      setIsProcessing(false);
    }
  }, [onFileUpload]);

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragOver(false);
    
    const file = e.dataTransfer.files[0];
    if (file && (file.name.endsWith('.xlsx') || file.name.endsWith('.xls') || file.name.endsWith('.csv'))) {
      processFile(file);
    } else {
      setError('Please upload an Excel (.xlsx, .xls) or CSV file');
    }
  }, [processFile]);

  const handleFileInput = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      processFile(file);
    }
  }, [processFile]);

  const handleClearFile = () => {
    setUploadedFileName('');
    setError(null);
    if (onClearFile) onClearFile();
  };

  return (
    <div className="max-w-2xl mx-auto">
      {/* File Status Bar */}
      {(uploadedData && uploadedData.length > 0) && (
        <div className="mb-6 p-4 bg-green-50 border border-green-200 rounded-lg">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <FileText className="text-green-600" size={20} />
              <div>
                <p className="font-medium text-green-800">{uploadedFileName}</p>
                <p className="text-sm text-green-600">{uploadedData.length} records loaded</p>
              </div>
            </div>
            <div className="flex space-x-2">
              <button
                onClick={handleClearFile}
                className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors duration-200"
                title="Remove file"
              >
                <X size={18} />
              </button>
              <button
                onClick={() => document.getElementById('file-input')?.click()}
                className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors duration-200"
                title="Upload new file"
              >
                <RefreshCw size={18} />
              </button>
            </div>
          </div>
        </div>
      )}

      <div
        className={`
          relative border-2 border-dashed rounded-xl p-12 text-center transition-all duration-300
          ${isDragOver 
            ? 'border-blue-400 bg-blue-50' 
            : 'border-gray-300 bg-white hover:border-blue-300 hover:bg-blue-50'
          }
          ${isProcessing ? 'pointer-events-none opacity-50' : ''}
        `}
        onDrop={handleDrop}
        onDragOver={(e) => {
          e.preventDefault();
          setIsDragOver(true);
        }}
        onDragLeave={() => setIsDragOver(false)}
      >
        {isProcessing ? (
          <div className="space-y-4">
            <div className="animate-spin mx-auto w-12 h-12 border-4 border-blue-500 border-t-transparent rounded-full"></div>
            <p className="text-gray-600">Processing file...</p>
          </div>
        ) : (
          <>
            <Upload className="mx-auto mb-6 text-gray-400" size={48} />
            <h3 className="text-2xl font-semibold text-gray-800 mb-4">
              Upload Your Data File
            </h3>
            <p className="text-gray-600 mb-8">
              Drag and drop your Excel or CSV file here, or click to browse
            </p>
            
            <div className="mb-6 p-3 bg-blue-50 rounded-lg">
              <p className="text-sm text-blue-700">
                <strong>File size limit:</strong> {formatFileSize(getFileSizeLimit())}
              </p>
            </div>
            
            <input
              type="file"
              accept=".xlsx,.xls,.csv"
              onChange={handleFileInput}
              className="hidden"
              id="file-input"
            />
            
            <label
              htmlFor="file-input"
              className="inline-flex items-center px-8 py-4 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors duration-200 cursor-pointer font-medium"
            >
              <FileText className="mr-2" size={20} />
              Choose File
            </label>
          </>
        )}
      </div>

      {error && (
        <div className="mt-6 p-4 bg-red-50 border border-red-200 rounded-lg flex items-start space-x-3">
          <AlertCircle className="text-red-500 flex-shrink-0 mt-0.5" size={20} />
          <div>
            <h4 className="font-medium text-red-800">Upload Error</h4>
            <p className="text-red-600 text-sm mt-1">{error}</p>
          </div>
        </div>
      )}

      <div className="mt-8 p-6 bg-gray-50 rounded-lg">
        <h4 className="font-semibold text-gray-800 mb-3">Supported Formats:</h4>
        <ul className="space-y-2 text-sm text-gray-600">
          <li className="flex items-center">
            <div className="w-2 h-2 bg-green-500 rounded-full mr-3"></div>
            Excel files (.xlsx, .xls)
          </li>
          <li className="flex items-center">
            <div className="w-2 h-2 bg-green-500 rounded-full mr-3"></div>
            CSV files (.csv)
          </li>
        </ul>
      </div>

      <SubscriptionModal
        isOpen={showSubscriptionModal}
        onClose={() => setShowSubscriptionModal(false)}
        reason="fileSize"
        onSuccess={() => {
          setShowSubscriptionModal(false);
          // User can now try uploading again
        }}
      />
    </div>
  );
};

export default FileUpload;