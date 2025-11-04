export interface InvoiceData {
  customer: string;
  item: string;
  quantity: number;
  price: number;
  date: string;
  total: number;
}

export interface CompanyInfo {
  name: string;
  address: string;
  phone: string;
  email: string;
  logo: string;
}

export interface ColumnMapping {
  customer: string;
  item: string;
  quantity: string;
  price: string;
  date: string;
}

export interface InvoiceTemplate {
  id: string;
  name: string;
  description: string;
  isPremium: boolean;
  previewImage: string;
  colors: {
    primary: string;
    secondary: string;
    accent: string;
  };
}

export interface SubscriptionPlan {
  id: string;
  name: string;
  price: number;
  yearlyPrice: number;
  features: string[];
  isPopular?: boolean;
}

export interface UsageStats {
  filesUploaded: number;
  pagesGenerated: number;
  lastReset: string;
}

export interface ReportData {
  totalRevenue: number;
  totalInvoices: number;
  customerBreakdown: { customer: string; total: number; invoices: number }[];
  monthlyRevenue: { month: string; revenue: number }[];
  topItems: { item: string; quantity: number; revenue: number }[];
}

export interface User {
  id: string;
  email: string;
  name: string;
  isPremium: boolean;
  subscriptionId?: string;
  createdAt: string;
  lastLogin: string;
}

export interface InvoiceHistory {
  id: string;
  userId: string;
  customerName: string;
  totalAmount: number;
  itemCount: number;
  createdAt: string;
  templateUsed: string;
  status: 'generated' | 'downloaded';
}

export interface ReportHistory {
  id: string;
  userId: string;
  reportType: string;
  totalRevenue: number;
  createdAt: string;
  status: 'generated' | 'downloaded';
}

export interface ContactMessage {
  id: string;
  name: string;
  email: string;
  subject: string;
  message: string;
  status: 'new' | 'in-progress' | 'resolved';
  createdAt: string;
  adminNotes?: string;
}

export interface AdminStats {
  totalUsers: number;
  premiumUsers: number;
  totalRevenue: number;
  monthlySignups: number;
  totalInvoices: number;
  totalReports: number;
}