import { InvoiceData, ReportData } from '../types';

export const generateReportData = (invoiceData: InvoiceData[]): ReportData => {
  const totalRevenue = invoiceData.reduce((sum, item) => sum + item.total, 0);
  const totalInvoices = invoiceData.length;

  // Customer breakdown
  const customerMap = new Map<string, { total: number; invoices: number }>();
  invoiceData.forEach(item => {
    const existing = customerMap.get(item.customer) || { total: 0, invoices: 0 };
    customerMap.set(item.customer, {
      total: existing.total + item.total,
      invoices: existing.invoices + 1
    });
  });

  const customerBreakdown = Array.from(customerMap.entries()).map(([customer, data]) => ({
    customer,
    total: data.total,
    invoices: data.invoices
  })).sort((a, b) => b.total - a.total);

  // Monthly revenue (mock data for demo)
  const monthlyRevenue = [
    { month: 'Jan', revenue: totalRevenue * 0.15 },
    { month: 'Feb', revenue: totalRevenue * 0.12 },
    { month: 'Mar', revenue: totalRevenue * 0.18 },
    { month: 'Apr', revenue: totalRevenue * 0.14 },
    { month: 'May', revenue: totalRevenue * 0.16 },
    { month: 'Jun', revenue: totalRevenue * 0.25 }
  ];

  // Top items
  const itemMap = new Map<string, { quantity: number; revenue: number }>();
  invoiceData.forEach(item => {
    const existing = itemMap.get(item.item) || { quantity: 0, revenue: 0 };
    itemMap.set(item.item, {
      quantity: existing.quantity + item.quantity,
      revenue: existing.revenue + item.total
    });
  });

  const topItems = Array.from(itemMap.entries()).map(([item, data]) => ({
    item,
    quantity: data.quantity,
    revenue: data.revenue
  })).sort((a, b) => b.revenue - a.revenue).slice(0, 10);

  return {
    totalRevenue,
    totalInvoices,
    customerBreakdown,
    monthlyRevenue,
    topItems
  };
};