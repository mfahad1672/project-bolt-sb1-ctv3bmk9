import React, { useState } from 'react';
import { BarChart3, Download, TrendingUp, Users, Package, DollarSign, FileText, Calendar } from 'lucide-react';
import { InvoiceData, ReportData } from '../types';
import { generateReportData } from '../utils/reports';
import { canGeneratePages, updateUsageStats, getUsageStats } from '../utils/subscription';
import { saveReportHistory } from '../utils/history';
import SubscriptionModal from './SubscriptionModal';
import jsPDF from 'jspdf';

interface ReportGeneratorProps {
  invoiceData: InvoiceData[];
}

const ReportGenerator: React.FC<ReportGeneratorProps> = ({ invoiceData }) => {
  const [reportData, setReportData] = useState<ReportData | null>(null);
  const [showSubscriptionModal, setShowSubscriptionModal] = useState(false);
  const [isGenerating, setIsGenerating] = useState(false);

  const generateReport = () => {
    if (!canGeneratePages(1)) {
      setShowSubscriptionModal(true);
      return;
    }

    setIsGenerating(true);
    
    // Simulate report generation
    setTimeout(() => {
      const data = generateReportData(invoiceData);
      setReportData(data);
      
      // Update usage stats
      const stats = getUsageStats();
      updateUsageStats({ pagesGenerated: stats.pagesGenerated + 1 });
      
      // Save to history
      saveReportHistory('Business Analytics Report', data.totalRevenue);
      
      setIsGenerating(false);
    }, 1500);
  };

  const downloadReportPDF = () => {
    if (!reportData) return;

    // Get the report element for PDF generation
    const reportElement = document.getElementById('business-report');
    if (reportElement) {
      // Use html2canvas for better visual PDF
      import('html2canvas').then(html2canvas => {
        html2canvas.default(reportElement, {
          scale: 2,
          useCORS: true,
          allowTaint: true,
          backgroundColor: '#ffffff'
        }).then(canvas => {
          const pdf = new jsPDF('p', 'mm', 'a4');
          const pdfWidth = pdf.internal.pageSize.getWidth();
          const pdfHeight = (canvas.height * pdfWidth) / canvas.width;
          
          pdf.addImage(canvas.toDataURL('image/png'), 'PNG', 0, 0, pdfWidth, pdfHeight);
          pdf.save('business-report.pdf');
        });
      });
      return;
    }

    const pdf = new jsPDF();
    const pageWidth = pdf.internal.pageSize.getWidth();
    let yPosition = 20;

    // Title
    pdf.setFontSize(20);
    pdf.setFont('helvetica', 'bold');
    pdf.text('Business Report', pageWidth / 2, yPosition, { align: 'center' });
    yPosition += 20;

    // Summary
    pdf.setFontSize(14);
    pdf.setFont('helvetica', 'bold');
    pdf.text('Summary', 20, yPosition);
    yPosition += 10;

    pdf.setFontSize(12);
    pdf.setFont('helvetica', 'normal');
    pdf.text(`Total Revenue: $${reportData.totalRevenue.toFixed(2)}`, 20, yPosition);
    yPosition += 8;
    pdf.text(`Total Invoices: ${reportData.totalInvoices}`, 20, yPosition);
    yPosition += 15;

    // Top Customers
    pdf.setFontSize(14);
    pdf.setFont('helvetica', 'bold');
    pdf.text('Top Customers', 20, yPosition);
    yPosition += 10;

    pdf.setFontSize(10);
    reportData.customerBreakdown.slice(0, 10).forEach((customer, index) => {
      pdf.text(
        `${index + 1}. ${customer.customer}: $${customer.total.toFixed(2)} (${customer.invoices} invoices)`,
        20,
        yPosition
      );
      yPosition += 6;
    });

    yPosition += 10;

    // Top Items
    pdf.setFontSize(14);
    pdf.setFont('helvetica', 'bold');
    pdf.text('Top Items/Services', 20, yPosition);
    yPosition += 10;

    pdf.setFontSize(10);
    reportData.topItems.slice(0, 10).forEach((item, index) => {
      pdf.text(
        `${index + 1}. ${item.item}: $${item.revenue.toFixed(2)} (${item.quantity} units)`,
        20,
        yPosition
      );
      yPosition += 6;
    });

    pdf.save('business-report.pdf');
  };

  if (!reportData) {
    return (
      <div className="max-w-4xl mx-auto space-y-8 bg-gradient-to-br from-blue-50 via-white to-purple-50 min-h-screen p-6">
        <div className="text-center">
          <h2 className="text-3xl font-bold text-gray-800 mb-4">
            Generate Business Report
          </h2>
          <p className="text-gray-600">
            Get insights into your business performance with detailed analytics
          </p>
        </div>

        <div className="bg-white rounded-xl shadow-lg p-8 border border-gray-100 text-center relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-blue-500/5 to-purple-500/5"></div>
          <div className="relative">
            <div className="w-20 h-20 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full flex items-center justify-center mx-auto mb-6">
              <BarChart3 className="text-white" size={40} />
            </div>
          </div>
          <h3 className="text-xl font-semibold text-gray-800 mb-4">
            Ready to Generate Your Report
          </h3>
          <p className="text-gray-600 mb-8">
            Analyze your invoice data to get valuable business insights including revenue trends, 
            top customers, and performance metrics.
          </p>
          
          <button
            onClick={generateReport}
            disabled={isGenerating}
            className={`
              inline-flex items-center px-8 py-4 rounded-lg font-medium transition-all duration-200 shadow-lg hover:shadow-xl
              ${isGenerating
                ? 'bg-gray-300 text-gray-500 cursor-not-allowed'
                : 'bg-gradient-to-r from-blue-600 to-purple-600 text-white hover:from-blue-700 hover:to-purple-700'
              }
            `}
          >
            {isGenerating ? (
              <>
                <div className="animate-spin w-5 h-5 border-2 border-gray-400 border-t-transparent rounded-full mr-2"></div>
                Generating Report...
              </>
            ) : (
              <>
                <BarChart3 className="mr-2" size={20} />
                Generate Report
              </>
            )}
          </button>
        </div>

        <SubscriptionModal
          isOpen={showSubscriptionModal}
          onClose={() => setShowSubscriptionModal(false)}
          reason="pageLimit"
          onSuccess={() => {
            setShowSubscriptionModal(false);
            generateReport();
          }}
        />
      </div>
    );
  }

  return (
    <div id="business-report" className="max-w-6xl mx-auto space-y-8 bg-gradient-to-br from-blue-50 via-white to-purple-50 min-h-screen p-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-3xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent mb-2">
            Business Analytics Report
          </h2>
          <div className="flex items-center space-x-4 text-sm text-gray-600">
            <div className="flex items-center">
              <Calendar className="mr-1" size={16} />
              Generated on {new Date().toLocaleDateString()}
            </div>
            <div className="flex items-center">
              <FileText className="mr-1" size={16} />
              {reportData.totalInvoices} invoices analyzed
            </div>
          </div>
        </div>
        <button
          onClick={downloadReportPDF}
          className="inline-flex items-center px-6 py-3 bg-gradient-to-r from-green-600 to-emerald-600 text-white rounded-lg hover:from-green-700 hover:to-emerald-700 transition-all duration-200 font-medium shadow-lg hover:shadow-xl"
        >
          <Download className="mr-2" size={20} />
          Download PDF
        </button>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="bg-gradient-to-br from-green-500 to-emerald-600 p-6 rounded-xl shadow-lg text-white relative overflow-hidden">
          <div className="absolute inset-0 bg-white/10 backdrop-blur-sm"></div>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-green-100 mb-1">Total Revenue</p>
              <p className="text-2xl font-bold text-white">
                ${reportData.totalRevenue.toFixed(2)}
              </p>
            </div>
            <DollarSign className="text-green-200" size={32} />
          </div>
        </div>

        <div className="bg-gradient-to-br from-blue-500 to-blue-600 p-6 rounded-xl shadow-lg text-white relative overflow-hidden">
          <div className="absolute inset-0 bg-white/10 backdrop-blur-sm"></div>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-blue-100 mb-1">Total Invoices</p>
              <p className="text-2xl font-bold text-white">{reportData.totalInvoices}</p>
            </div>
            <BarChart3 className="text-blue-200" size={32} />
          </div>
        </div>

        <div className="bg-gradient-to-br from-purple-500 to-purple-600 p-6 rounded-xl shadow-lg text-white relative overflow-hidden">
          <div className="absolute inset-0 bg-white/10 backdrop-blur-sm"></div>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-purple-100 mb-1">Customers</p>
              <p className="text-2xl font-bold text-white">
                {reportData.customerBreakdown.length}
              </p>
            </div>
            <Users className="text-purple-200" size={32} />
          </div>
        </div>

        <div className="bg-gradient-to-br from-orange-500 to-orange-600 p-6 rounded-xl shadow-lg text-white relative overflow-hidden">
          <div className="absolute inset-0 bg-white/10 backdrop-blur-sm"></div>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-orange-100 mb-1">Avg Invoice</p>
              <p className="text-2xl font-bold text-white">
                ${(reportData.totalRevenue / reportData.totalInvoices).toFixed(2)}
              </p>
            </div>
            <TrendingUp className="text-orange-200" size={32} />
          </div>
        </div>
      </div>

      {/* Charts and Tables */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Top Customers */}
        <div className="bg-white rounded-xl shadow-lg p-6 border border-gray-100 relative overflow-hidden">
          <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-blue-500 to-purple-500"></div>
          <h3 className="text-lg font-semibold text-gray-800 mb-4 flex items-center">
            <Users className="mr-2 text-blue-500" size={20} />
            Top Customers
          </h3>
          <div className="space-y-3">
            {reportData.customerBreakdown.slice(0, 8).map((customer, index) => (
              <div key={index} className="flex items-center justify-between p-3 bg-gradient-to-r from-blue-50 to-purple-50 rounded-lg border border-blue-100">
                <div>
                  <p className="font-medium text-gray-800">{customer.customer}</p>
                  <p className="text-sm text-gray-500">{customer.invoices} invoices</p>
                </div>
                <p className="font-semibold text-blue-600">${customer.total.toFixed(2)}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Top Items */}
        <div className="bg-white rounded-xl shadow-lg p-6 border border-gray-100 relative overflow-hidden">
          <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-green-500 to-emerald-500"></div>
          <h3 className="text-lg font-semibold text-gray-800 mb-4 flex items-center">
            <Package className="mr-2 text-green-500" size={20} />
            Top Items/Services
          </h3>
          <div className="space-y-3">
            {reportData.topItems.slice(0, 8).map((item, index) => (
              <div key={index} className="flex items-center justify-between p-3 bg-gradient-to-r from-green-50 to-emerald-50 rounded-lg border border-green-100">
                <div>
                  <p className="font-medium text-gray-800">{item.item}</p>
                  <p className="text-sm text-gray-500">{item.quantity} units</p>
                </div>
                <p className="font-semibold text-green-600">${item.revenue.toFixed(2)}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Monthly Revenue Chart */}
      <div className="bg-white rounded-xl shadow-lg p-6 border border-gray-100 relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-purple-500 to-pink-500"></div>
        <h3 className="text-lg font-semibold text-gray-800 mb-4 flex items-center">
          <TrendingUp className="mr-2 text-purple-500" size={20} />
          Monthly Revenue Trend
        </h3>
        <div className="flex items-end space-x-4 h-64">
          {reportData.monthlyRevenue.map((month, index) => {
            const maxRevenue = Math.max(...reportData.monthlyRevenue.map(m => m.revenue));
            const height = (month.revenue / maxRevenue) * 200;
            
            return (
              <div key={index} className="flex-1 flex flex-col items-center">
                <div
                  className="w-full bg-gradient-to-t from-purple-500 to-pink-400 rounded-t-lg transition-all duration-500 hover:from-purple-600 hover:to-pink-500 shadow-lg"
                  style={{ height: `${height}px` }}
                />
                <p className="text-sm text-gray-600 mt-2">{month.month}</p>
                <p className="text-xs text-gray-500">${month.revenue.toFixed(0)}</p>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default ReportGenerator;