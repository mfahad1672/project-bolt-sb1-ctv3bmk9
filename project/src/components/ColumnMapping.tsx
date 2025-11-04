import React, { useState } from 'react';
import { ArrowRight, CheckCircle } from 'lucide-react';
import { ColumnMapping as ColumnMappingType } from '../types';

interface ColumnMappingProps {
  data: any[];
  onMappingComplete: (mapping: ColumnMappingType) => void;
}

const ColumnMapping: React.FC<ColumnMappingProps> = ({ data, onMappingComplete }) => {
  const [mapping, setMapping] = useState<ColumnMappingType>({
    customer: '',
    item: '',
    quantity: '',
    price: '',
    date: ''
  });

  const columns = data.length > 0 ? Object.keys(data[0]) : [];
  
  const requiredFields = [
    { key: 'customer', label: 'Customer Name', description: 'Customer or client name' },
    { key: 'item', label: 'Item/Service', description: 'Product or service description' },
    { key: 'quantity', label: 'Quantity', description: 'Number of items or hours' },
    { key: 'price', label: 'Price', description: 'Unit price or rate' },
    { key: 'date', label: 'Date', description: 'Invoice or service date' },
  ];

  const handleMappingChange = (field: keyof ColumnMappingType, value: string) => {
    setMapping(prev => ({ ...prev, [field]: value }));
  };

  const isComplete = Object.values(mapping).every(value => value !== '');

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      <div className="text-center">
        <h2 className="text-3xl font-bold text-gray-800 mb-4">
          Map Your Columns
        </h2>
        <p className="text-gray-600">
          Match your spreadsheet columns with the required invoice fields
        </p>
      </div>

      <div className="bg-white rounded-xl shadow-md p-8 border border-gray-100">
        <div className="space-y-6">
          {requiredFields.map((field) => (
            <div key={field.key} className="flex items-center space-x-6 p-4 border border-gray-200 rounded-lg hover:border-blue-300 transition-colors duration-200">
              <div className="flex-1">
                <h3 className="font-medium text-gray-800 mb-1">{field.label}</h3>
                <p className="text-sm text-gray-500">{field.description}</p>
              </div>
              
              <ArrowRight className="text-gray-400 flex-shrink-0" size={20} />
              
              <div className="flex-1">
                <select
                  value={mapping[field.key as keyof ColumnMappingType]}
                  onChange={(e) => handleMappingChange(field.key as keyof ColumnMappingType, e.target.value)}
                  className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-200"
                >
                  <option value="">Select a column...</option>
                  {columns.map((column) => (
                    <option key={column} value={column}>
                      {column}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          ))}
        </div>

        {/* Sample Data Preview */}
        {isComplete && (
          <div className="mt-8 p-6 bg-gray-50 rounded-lg">
            <h4 className="font-medium text-gray-800 mb-4">Preview Mapped Data:</h4>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-gray-300">
                    {requiredFields.map((field) => (
                      <th key={field.key} className="text-left py-2 px-3 font-medium text-gray-700">
                        {field.label}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {data.slice(0, 3).map((row, index) => (
                    <tr key={index} className="border-b border-gray-200">
                      {requiredFields.map((field) => (
                        <td key={field.key} className="py-2 px-3 text-gray-600">
                          {String(row[mapping[field.key as keyof ColumnMappingType]] || '').substring(0, 20)}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>

      <div className="text-center">
        <button
          onClick={() => onMappingComplete(mapping)}
          disabled={!isComplete}
          className={`
            inline-flex items-center px-8 py-4 rounded-lg font-medium transition-all duration-200 shadow-md
            ${isComplete 
              ? 'bg-blue-600 text-white hover:bg-blue-700 hover:shadow-lg' 
              : 'bg-gray-300 text-gray-500 cursor-not-allowed'
            }
          `}
        >
          <CheckCircle className="mr-2" size={20} />
          Complete Mapping
        </button>
      </div>
    </div>
  );
};

export default ColumnMapping;