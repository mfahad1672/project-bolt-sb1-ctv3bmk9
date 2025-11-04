import React, { useState } from 'react';
import { Download, FileText, Package, Eye, CheckCircle, X } from 'lucide-react';
import { InvoiceData, CompanyInfo } from '../types';
import InvoiceTemplate from './InvoiceTemplate';
import jsPDF from 'jspdf';
import html2canvas from 'html2canvas';
import { canGeneratePages, updateUsageStats, getUsageStats } from '../utils/subscription';
import { saveInvoiceHistory } from '../utils/history';
import SubscriptionModal from './SubscriptionModal';

interface InvoicePreviewProps {
  invoiceData: InvoiceData[];
  companyInfo: CompanyInfo;
  selectedTemplate: string;
}

const InvoicePreview: React.FC<InvoicePreviewProps> = ({ invoiceData, companyInfo, selectedTemplate }) => {
  const [isGenerating, setIsGenerating] = useState(false);
  const [selectedCustomers, setSelectedCustomers] = useState<string[]>([]);
  const [previewCustomer, setPreviewCustomer] = useState<string | null>(null);
  const [showSubscriptionModal, setShowSubscriptionModal] = useState(false);

  // Group data by customer
  const groupedData = invoiceData.reduce((acc, item) => {
    if (!acc[item.customer]) {
      acc[item.customer] = [];
    }
    acc[item.customer].push(item);
    return acc;
  }, {} as Record<string, InvoiceData[]>);

  const customers = Object.keys(groupedData);

  const generateSinglePDF = async (customer: string, items: InvoiceData[]) => {
    if (!canGeneratePages(1)) {
      setShowSubscriptionModal(true);
      return;
    }

    setIsGenerating(true);
    
    try {
      const total = items.reduce((sum, item) => sum + item.total, 0);
      const element = document.getElementById(`invoice-${customer.replace(/\s+/g, '-')}`);
      if (!element) return;

      const canvas = await html2canvas(element, {
        scale: 2,
        useCORS: true,
        allowTaint: true,
        backgroundColor: '#ffffff'
      });
      
      const imgData = canvas.getImageData(0, 0, canvas.width, canvas.height);
      const pdf = new jsPDF('p', 'mm', 'a4');
      
      const pdfWidth = pdf.internal.pageSize.getWidth();
      const pdfHeight = (canvas.height * pdfWidth) / canvas.width;
      
      pdf.addImage(canvas.toDataURL('image/png'), 'PNG', 0, 0, pdfWidth, pdfHeight);
      pdf.save(`Invoice-${customer}.pdf`);
      
      // Update usage stats
      const stats = getUsageStats();
      updateUsageStats({ pagesGenerated: stats.pagesGenerated + 1 });
      
      // Save to history
      saveInvoiceHistory(customer, total, items.length, selectedTemplate);
    } catch (error) {
      console.error('Error generating PDF:', error);
    } finally {
      setIsGenerating(false);
    }
  };

  const generateBatchPDF = async () => {
    if (!canGeneratePages(selectedCustomers.length)) {
      setShowSubscriptionModal(true);
      return;
    }

    setIsGenerating(true);
    
    const pdf = new jsPDF('p', 'mm', 'a4');
    let isFirstPage = true;
    
    for (const customer of selectedCustomers) {
      const element = document.getElementById(`invoice-${customer.replace(/\s+/g, '-')}`);
      if (!element) continue;

      if (!isFirstPage) {
        pdf.addPage();
      }
      isFirstPage = false;

      try {
        const canvas = await html2canvas(element, {
          scale: 2,
          useCORS: true,
          allowTaint: true,
          backgroundColor: '#ffffff'
        });
        
        const pdfWidth = pdf.internal.pageSize.getWidth();
        const pdfHeight = (canvas.height * pdfWidth) / canvas.width;
        
        pdf.addImage(canvas.toDataURL('image/png'), 'PNG', 0, 0, pdfWidth, pdfHeight);
      } catch (error) {
        console.error(`Error generating PDF for ${customer}:`, error);
      }
    }
    
    pdf.save('Batch-Invoices.pdf');
    
    // Update usage stats
    const stats = getUsageStats();
    updateUsageStats({ pagesGenerated: stats.pagesGenerated + selectedCustomers.length });
    
    // Save to history for each customer
    selectedCustomers.forEach(customer => {
      const items = groupedData[customer];
      const total = items.reduce((sum, item) => sum + item.total, 0);
      saveInvoiceHistory(customer, total, items.length, selectedTemplate);
    });
    
    setIsGenerating(false);
  };

  const toggleCustomerSelection = (customer: string) => {
    setSelectedCustomers(prev => 
      prev.includes(customer) 
        ? prev.filter(c => c !== customer)
        : [...prev, customer]
    );
  };

  const selectAllCustomers = () => {
    setSelectedCustomers(customers);
  };

  const clearSelection = () => {
    setSelectedCustomers([]);
  };

  return (
    <div className="max-w-7xl mx-auto space-y-6">
      <div className="text-center">
        <h2 className="text-2xl font-bold text-gray-800 mb-2">
          Your Invoices Are Ready!
        </h2>
        <p className="text-gray-600">
          {customers.length} invoice{customers.length !== 1 ? 's' : ''} generated • Select and download individual or batch PDFs
        </p>
      </div>

      {/* Batch Actions */}
      <div className="bg-white rounded-lg shadow-sm p-4 border border-gray-200">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <CheckCircle className="text-green-500" size={20} />
            <span className="font-medium text-gray-800">
              {selectedCustomers.length} of {customers.length} selected
            </span>
            <button
              onClick={selectAllCustomers}
              className="px-3 py-1 text-xs bg-blue-100 text-blue-700 rounded hover:bg-blue-200 transition-colors duration-200"
            >
              Select All
            </button>
            <button
              onClick={clearSelection}
              className="px-3 py-1 text-xs bg-gray-100 text-gray-700 rounded hover:bg-gray-200 transition-colors duration-200"
            >
              Clear
            </button>
          </div>
          
          <button
            onClick={generateBatchPDF}
            disabled={selectedCustomers.length === 0 || isGenerating}
            className={`
              inline-flex items-center px-4 py-2 rounded-lg font-medium transition-all duration-200 text-sm
              ${selectedCustomers.length > 0 && !isGenerating
                ? 'bg-green-600 text-white hover:bg-green-700' 
                : 'bg-gray-300 text-gray-500 cursor-not-allowed'
              }
            `}
          >
            <Package className="mr-2" size={16} />
            {isGenerating ? 'Generating...' : 'Download Batch PDF'}
          </button>
        </div>
      </div>

      {/* Invoice Cards */}
      <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-4">
        {customers.map((customer) => {
          const items = groupedData[customer];
          const total = items.reduce((sum, item) => sum + item.total, 0);
          const isSelected = selectedCustomers.includes(customer);
          
          return (
            <div key={customer} className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden hover:shadow-md transition-shadow duration-200">
              <div className="p-4">
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center space-x-3">
                    <input
                      type="checkbox"
                      checked={isSelected}
                      onChange={() => toggleCustomerSelection(customer)}
                      className="w-4 h-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
                    />
                    <div>
                      <h3 className="font-semibold text-gray-800 text-sm">{customer}</h3>
                      <p className="text-xs text-gray-500">{items.length} items • ${total.toFixed(2)}</p>
                    </div>
                  </div>
                </div>
                
                <div className="flex space-x-2">
                  <button
                    onClick={() => setPreviewCustomer(customer)}
                    className="flex-1 inline-flex items-center justify-center px-3 py-2 bg-gray-100 text-gray-700 rounded text-xs hover:bg-gray-200 transition-colors duration-200"
                  >
                    <Eye className="mr-1" size={14} />
                    Preview
                  </button>
                  <button
                    onClick={() => generateSinglePDF(customer, items)}
                    disabled={isGenerating}
                    className="flex-1 inline-flex items-center justify-center px-3 py-2 bg-blue-600 text-white rounded text-xs hover:bg-blue-700 transition-colors duration-200 disabled:opacity-50"
                  >
                    <Download className="mr-1" size={14} />
                    PDF
                  </button>
                </div>
                
                {/* Mini Preview */}
                <div className="mt-3 p-2 bg-gray-50 rounded text-xs">
                  <div className="space-y-1">
                    {items.slice(0, 2).map((item, idx) => (
                      <div key={idx} className="flex justify-between text-gray-600">
                        <span className="truncate mr-2">{item.item}</span>
                        <span>${item.total.toFixed(2)}</span>
                      </div>
                    ))}
                    {items.length > 2 && (
                      <div className="text-gray-500 text-center">
                        +{items.length - 2} more items
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Statistics */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-white p-6 rounded-xl shadow-md border border-gray-100">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-500 mb-1">Total Invoices</p>
              <p className="text-2xl font-bold text-gray-800">{customers.length}</p>
            </div>
            <FileText className="text-blue-500" size={32} />
          </div>
        </div>

        <div className="bg-white p-6 rounded-xl shadow-md border border-gray-100">
          <div>
            <p className="text-sm text-gray-500 mb-1">Total Items</p>
            <p className="text-2xl font-bold text-gray-800">{invoiceData.length}</p>
          </div>
        </div>

        <div className="bg-white p-6 rounded-xl shadow-md border border-gray-100">
          <div>
            <p className="text-sm text-gray-500 mb-1">Total Value</p>
            <p className="text-2xl font-bold text-green-600">
              ${invoiceData.reduce((sum, item) => sum + item.total, 0).toFixed(2)}
            </p>
          </div>
        </div>
      </div>

      {/* Preview Modal */}
      {previewCustomer && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-xl max-w-4xl w-full max-h-[90vh] overflow-y-auto">
            <div className="p-4 border-b border-gray-200 flex items-center justify-between">
              <h3 className="text-lg font-semibold text-gray-800">Invoice Preview - {previewCustomer}</h3>
              <button
                onClick={() => setPreviewCustomer(null)}
                className="p-2 hover:bg-gray-100 rounded-lg transition-colors duration-200"
              >
                <X size={24} className="text-gray-500" />
              </button>
            </div>
            <div className="p-4">
              <InvoiceTemplate
                customer={previewCustomer}
                items={groupedData[previewCustomer]}
                companyInfo={companyInfo}
                invoiceNumber={`INV-${Date.now()}-${customers.indexOf(previewCustomer) + 1}`}
                templateId={selectedTemplate}
              />
            </div>
          </div>
        </div>
      )}

      {/* Hidden invoice templates for PDF generation */}
      <div className="hidden">
        {customers.map((customer) => (
          <div key={`pdf-${customer}`} id={`invoice-${customer.replace(/\s+/g, '-')}`}>
            <InvoiceTemplate
              customer={customer}
              items={groupedData[customer]}
              companyInfo={companyInfo}
              invoiceNumber={`INV-${Date.now()}-${customers.indexOf(customer) + 1}`}
              templateId={selectedTemplate}
            />
          </div>
        ))}
      </div>

      <SubscriptionModal
        isOpen={showSubscriptionModal}
        onClose={() => setShowSubscriptionModal(false)}
        reason="pageLimit"
        onSuccess={() => {
          setShowSubscriptionModal(false);
          // User can now try generating again
        }}
      />
    </div>
  );
};

export default InvoicePreview;