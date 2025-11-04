import React from 'react';
import { InvoiceData, CompanyInfo } from '../types';
import { getTemplateById } from '../utils/templates';

interface InvoiceTemplateProps {
  customer: string;
  items: InvoiceData[];
  companyInfo: CompanyInfo;
  invoiceNumber: string;
  templateId: string;
}

const InvoiceTemplate: React.FC<InvoiceTemplateProps> = ({
  customer,
  items,
  companyInfo,
  invoiceNumber,
  templateId
}) => {
  const template = getTemplateById(templateId);
  const colors = template?.colors || {
    primary: '#2563eb',
    secondary: '#64748b',
    accent: '#0ea5e9'
  };

  const subtotal = items.reduce((sum, item) => sum + item.total, 0);
  const tax = subtotal * 0.1; // 10% tax
  const total = subtotal + tax;
  const invoiceDate = new Date().toLocaleDateString();
  const dueDate = new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toLocaleDateString();

  // Template-specific styling
  const getTemplateStyles = () => {
    switch (templateId) {
      case 'elegant':
        return {
          background: 'linear-gradient(135deg, #f0fdf4 0%, #dcfce7 100%)',
          headerBg: 'linear-gradient(135deg, #059669 0%, #047857 100%)'
        };
      case 'corporate':
        return {
          background: 'linear-gradient(135deg, #faf5ff 0%, #f3e8ff 100%)',
          headerBg: 'linear-gradient(135deg, #7c3aed 0%, #6d28d9 100%)'
        };
      case 'luxury':
        return {
          background: 'linear-gradient(135deg, #fffbeb 0%, #fef3c7 100%)',
          headerBg: 'linear-gradient(135deg, #d97706 0%, #b45309 100%)'
        };
      case 'tech':
        return {
          background: 'linear-gradient(135deg, #fff7ed 0%, #fed7aa 100%)',
          headerBg: 'linear-gradient(135deg, #ea580c 0%, #dc2626 100%)'
        };
      default:
        return {
          background: 'linear-gradient(135deg, #f8fafc 0%, #e2e8f0 100%)',
          headerBg: 'linear-gradient(135deg, #2563eb 0%, #1d4ed8 100%)'
        };
    }
  };

  const templateStyles = getTemplateStyles();

  return (
    <div 
      className="p-8 min-h-[842px] w-[595px] mx-auto shadow-lg" 
      style={{ 
        fontSize: '14px',
        background: templateStyles.background
      }}
    >
      {/* Header */}
      <div 
        className="flex justify-between items-start mb-12 p-6 rounded-lg text-white"
        style={{ background: templateStyles.headerBg }}
      >
        <div className="flex items-center space-x-4">
          {companyInfo.logo && (
            <img 
              src={companyInfo.logo} 
              alt="Company Logo" 
              className="w-16 h-16 object-contain bg-white p-2 rounded-lg"
            />
          )}
          <div>
            <h1 className="text-2xl font-bold text-white">{companyInfo.name}</h1>
            <div className="text-sm text-white opacity-90 mt-1">
              <div>{companyInfo.address}</div>
              <div>{companyInfo.phone} • {companyInfo.email}</div>
            </div>
          </div>
        </div>
        
        <div className="text-right">
          <h2 className="text-3xl font-bold mb-2 text-white">INVOICE</h2>
          <div className="text-sm text-white opacity-90">
            <div className="mb-1">Invoice #: {invoiceNumber}</div>
            <div className="mb-1">Date: {invoiceDate}</div>
            <div>Due Date: {dueDate}</div>
          </div>
        </div>
      </div>

      {/* Customer Info */}
      <div className="mb-8 bg-white p-4 rounded-lg shadow-sm">
        <h3 className="text-sm font-semibold text-gray-500 uppercase tracking-wide mb-2">
          Bill To:
        </h3>
        <div className="text-lg font-medium text-gray-800">{customer}</div>
      </div>

      {/* Items Table */}
      <div className="mb-8 bg-white rounded-lg shadow-sm overflow-hidden">
        <table className="w-full border-collapse">
          <thead>
            <tr style={{ backgroundColor: colors.primary + '20' }}>
              <th className="text-left py-4 px-4 text-sm font-semibold text-gray-700 uppercase tracking-wide">
                Description
              </th>
              <th className="text-right py-4 px-4 text-sm font-semibold text-gray-700 uppercase tracking-wide w-20">
                Qty
              </th>
              <th className="text-right py-4 px-4 text-sm font-semibold text-gray-700 uppercase tracking-wide w-24">
                Rate
              </th>
              <th className="text-right py-4 px-4 text-sm font-semibold text-gray-700 uppercase tracking-wide w-24">
                Amount
              </th>
            </tr>
          </thead>
          <tbody>
            {items.map((item, index) => (
              <tr key={index} className={`border-b border-gray-200 ${index % 2 === 0 ? 'bg-gray-50' : 'bg-white'}`}>
                <td className="py-4 px-4 text-gray-800">
                  <div className="font-medium">{item.item}</div>
                  <div className="text-sm text-gray-500">Date: {item.date}</div>
                </td>
                <td className="py-4 px-4 text-right text-gray-800">{item.quantity}</td>
                <td className="py-4 px-4 text-right text-gray-800">${item.price.toFixed(2)}</td>
                <td className="py-4 px-4 text-right font-medium text-gray-800">${item.total.toFixed(2)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Totals */}
      <div className="flex justify-end mb-12">
        <div className="w-64 bg-white p-4 rounded-lg shadow-sm">
          <div className="flex justify-between py-2 border-b border-gray-200">
            <span className="text-gray-600">Subtotal:</span>
            <span className="font-medium text-gray-800">${subtotal.toFixed(2)}</span>
          </div>
          <div className="flex justify-between py-2 border-b border-gray-200">
            <span className="text-gray-600">Tax (10%):</span>
            <span className="font-medium text-gray-800">${tax.toFixed(2)}</span>
          </div>
          <div className="flex justify-between py-3 border-b-2" style={{ borderColor: colors.primary }}>
            <span className="text-lg font-semibold text-gray-800">Total:</span>
            <span className="text-lg font-bold" style={{ color: colors.primary }}>${total.toFixed(2)}</span>
          </div>
        </div>
      </div>

      {/* Payment Terms */}
      <div className="bg-white p-6 rounded-lg shadow-sm border-l-4" style={{ borderColor: colors.primary }}>
        <h4 className="font-semibold text-gray-800 mb-2">Payment Terms</h4>
        <div className="text-sm text-gray-600 space-y-1">
          <div>• Payment is due within 30 days of invoice date</div>
          <div>• Late payments may incur additional charges</div>
          <div>• Please include invoice number with your payment</div>
        </div>
      </div>

      {/* Footer */}
      <div className="mt-8 text-center text-sm text-gray-500">
        <div>Thank you for your business!</div>
        <div className="mt-1">For questions about this invoice, contact us at {companyInfo.email}</div>
      </div>
    </div>
  );
};

export default InvoiceTemplate;