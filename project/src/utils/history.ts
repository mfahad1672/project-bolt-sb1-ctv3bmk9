import { InvoiceHistory, ReportHistory } from '../types';
import { getCurrentUser } from './auth';

export const saveInvoiceHistory = (customerName: string, totalAmount: number, itemCount: number, templateUsed: string) => {
  const user = getCurrentUser();
  if (!user) return;

  const history: InvoiceHistory = {
    id: `inv-${Date.now()}`,
    userId: user.id,
    customerName,
    totalAmount,
    itemCount,
    createdAt: new Date().toISOString(),
    templateUsed,
    status: 'generated'
  };

  const existing = getInvoiceHistory();
  const updated = [history, ...existing].slice(0, 50); // Keep last 50
  localStorage.setItem(`invoiceHistory_${user.id}`, JSON.stringify(updated));
};

export const getInvoiceHistory = (): InvoiceHistory[] => {
  const user = getCurrentUser();
  if (!user) return [];

  const stored = localStorage.getItem(`invoiceHistory_${user.id}`);
  return stored ? JSON.parse(stored) : [];
};

export const saveReportHistory = (reportType: string, totalRevenue: number) => {
  const user = getCurrentUser();
  if (!user) return;

  const history: ReportHistory = {
    id: `rep-${Date.now()}`,
    userId: user.id,
    reportType,
    totalRevenue,
    createdAt: new Date().toISOString(),
    status: 'generated'
  };

  const existing = getReportHistory();
  const updated = [history, ...existing].slice(0, 50); // Keep last 50
  localStorage.setItem(`reportHistory_${user.id}`, JSON.stringify(updated));
};

export const getReportHistory = (): ReportHistory[] => {
  const user = getCurrentUser();
  if (!user) return [];

  const stored = localStorage.getItem(`reportHistory_${user.id}`);
  return stored ? JSON.parse(stored) : [];
};

export const updateInvoiceStatus = (id: string, status: 'generated' | 'downloaded') => {
  const user = getCurrentUser();
  if (!user) return;

  const history = getInvoiceHistory();
  const updated = history.map(item => 
    item.id === id ? { ...item, status } : item
  );
  localStorage.setItem(`invoiceHistory_${user.id}`, JSON.stringify(updated));
};