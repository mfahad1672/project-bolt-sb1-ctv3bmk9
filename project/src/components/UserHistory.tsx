import React, { useState } from 'react';
import { FileText, BarChart3, Download, Calendar, DollarSign, Users } from 'lucide-react';
import { getInvoiceHistory, getReportHistory, updateInvoiceStatus } from '../utils/history';
import { InvoiceHistory, ReportHistory } from '../types';

const UserHistory: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'invoices' | 'reports'>('invoices');
  const invoiceHistory = getInvoiceHistory();
  const reportHistory = getReportHistory();

  const handleDownload = (id: string, type: 'invoice' | 'report') => {
    if (type === 'invoice') {
      updateInvoiceStatus(id, 'downloaded');
    }
    // Mock download
    console.log(`Downloading ${type} ${id}`);
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  return (
    <div className="max-w-6xl mx-auto space-y-6">
      <div className="text-center">
        <h2 className="text-3xl font-bold text-gray-800 mb-2">Your History</h2>
        <p className="text-gray-600">View and manage your generated invoices and reports</p>
      </div>

      {/* Tab Navigation */}
      <div className="bg-white rounded-xl shadow-md border border-gray-100">
        <div className="flex border-b border-gray-200">
          <button
            onClick={() => setActiveTab('invoices')}
            className={`flex-1 py-4 px-6 text-center font-medium transition-colors duration-200 ${
              activeTab === 'invoices'
                ? 'text-blue-600 border-b-2 border-blue-600 bg-blue-50'
                : 'text-gray-600 hover:text-blue-600 hover:bg-blue-50'
            }`}
          >
            <FileText className="inline mr-2" size={20} />
            Invoices ({invoiceHistory.length})
          </button>
          <button
            onClick={() => setActiveTab('reports')}
            className={`flex-1 py-4 px-6 text-center font-medium transition-colors duration-200 ${
              activeTab === 'reports'
                ? 'text-green-600 border-b-2 border-green-600 bg-green-50'
                : 'text-gray-600 hover:text-green-600 hover:bg-green-50'
            }`}
          >
            <BarChart3 className="inline mr-2" size={20} />
            Reports ({reportHistory.length})
          </button>
        </div>

        <div className="p-6">
          {activeTab === 'invoices' ? (
            <div className="space-y-4">
              {invoiceHistory.length === 0 ? (
                <div className="text-center py-12">
                  <FileText className="mx-auto mb-4 text-gray-400" size={48} />
                  <h3 className="text-lg font-medium text-gray-800 mb-2">No invoices yet</h3>
                  <p className="text-gray-600">Generate your first invoice to see it here</p>
                </div>
              ) : (
                invoiceHistory.map((invoice) => (
                  <div key={invoice.id} className="flex items-center justify-between p-4 border border-gray-200 rounded-lg hover:border-blue-300 transition-colors duration-200">
                    <div className="flex items-center space-x-4">
                      <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                        <FileText className="text-blue-600" size={24} />
                      </div>
                      <div>
                        <h4 className="font-medium text-gray-800">{invoice.customerName}</h4>
                        <div className="flex items-center space-x-4 text-sm text-gray-500">
                          <span className="flex items-center">
                            <Calendar className="mr-1" size={14} />
                            {formatDate(invoice.createdAt)}
                          </span>
                          <span className="flex items-center">
                            <DollarSign className="mr-1" size={14} />
                            ${invoice.totalAmount.toFixed(2)}
                          </span>
                          <span className="flex items-center">
                            <Users className="mr-1" size={14} />
                            {invoice.itemCount} items
                          </span>
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center space-x-3">
                      <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                        invoice.status === 'downloaded' 
                          ? 'bg-green-100 text-green-800' 
                          : 'bg-yellow-100 text-yellow-800'
                      }`}>
                        {invoice.status}
                      </span>
                      <button
                        onClick={() => handleDownload(invoice.id, 'invoice')}
                        className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors duration-200"
                      >
                        <Download size={18} />
                      </button>
                    </div>
                  </div>
                ))
              )}
            </div>
          ) : (
            <div className="space-y-4">
              {reportHistory.length === 0 ? (
                <div className="text-center py-12">
                  <BarChart3 className="mx-auto mb-4 text-gray-400" size={48} />
                  <h3 className="text-lg font-medium text-gray-800 mb-2">No reports yet</h3>
                  <p className="text-gray-600">Generate your first report to see it here</p>
                </div>
              ) : (
                reportHistory.map((report) => (
                  <div key={report.id} className="flex items-center justify-between p-4 border border-gray-200 rounded-lg hover:border-green-300 transition-colors duration-200">
                    <div className="flex items-center space-x-4">
                      <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
                        <BarChart3 className="text-green-600" size={24} />
                      </div>
                      <div>
                        <h4 className="font-medium text-gray-800">{report.reportType}</h4>
                        <div className="flex items-center space-x-4 text-sm text-gray-500">
                          <span className="flex items-center">
                            <Calendar className="mr-1" size={14} />
                            {formatDate(report.createdAt)}
                          </span>
                          <span className="flex items-center">
                            <DollarSign className="mr-1" size={14} />
                            ${report.totalRevenue.toFixed(2)} revenue
                          </span>
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center space-x-3">
                      <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                        report.status === 'downloaded' 
                          ? 'bg-green-100 text-green-800' 
                          : 'bg-yellow-100 text-yellow-800'
                      }`}>
                        {report.status}
                      </span>
                      <button
                        onClick={() => handleDownload(report.id, 'report')}
                        className="p-2 text-green-600 hover:bg-green-50 rounded-lg transition-colors duration-200"
                      >
                        <Download size={18} />
                      </button>
                    </div>
                  </div>
                ))
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default UserHistory;