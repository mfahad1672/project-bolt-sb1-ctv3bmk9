import { InvoiceTemplate } from '../types';

export const invoiceTemplates: InvoiceTemplate[] = [
  {
    id: 'classic',
    name: 'Classic Blue',
    description: 'Clean and professional with blue accents',
    isPremium: false,
    previewImage: 'https://images.pexels.com/photos/6863183/pexels-photo-6863183.jpeg?auto=compress&cs=tinysrgb&w=300&h=200',
    colors: {
      primary: '#2563eb',
      secondary: '#64748b',
      accent: '#0ea5e9'
    }
  },
  {
    id: 'modern',
    name: 'Modern Gray',
    description: 'Minimalist design with gray tones',
    isPremium: false,
    previewImage: 'https://images.pexels.com/photos/6863332/pexels-photo-6863332.jpeg?auto=compress&cs=tinysrgb&w=300&h=200',
    colors: {
      primary: '#374151',
      secondary: '#6b7280',
      accent: '#9ca3af'
    }
  },
  {
    id: 'elegant',
    name: 'Elegant Green',
    description: 'Sophisticated with green highlights',
    isPremium: true,
    previewImage: 'https://images.pexels.com/photos/6863515/pexels-photo-6863515.jpeg?auto=compress&cs=tinysrgb&w=300&h=200',
    colors: {
      primary: '#059669',
      secondary: '#047857',
      accent: '#10b981'
    }
  },
  {
    id: 'corporate',
    name: 'Corporate Purple',
    description: 'Professional corporate styling',
    isPremium: true,
    previewImage: 'https://images.pexels.com/photos/6863184/pexels-photo-6863184.jpeg?auto=compress&cs=tinysrgb&w=300&h=200',
    colors: {
      primary: '#7c3aed',
      secondary: '#6d28d9',
      accent: '#8b5cf6'
    }
  },
  {
    id: 'luxury',
    name: 'Luxury Gold',
    description: 'Premium design with gold accents',
    isPremium: true,
    previewImage: 'https://images.pexels.com/photos/6863186/pexels-photo-6863186.jpeg?auto=compress&cs=tinysrgb&w=300&h=200',
    colors: {
      primary: '#d97706',
      secondary: '#b45309',
      accent: '#f59e0b'
    }
  },
  {
    id: 'tech',
    name: 'Tech Orange',
    description: 'Modern tech-inspired design',
    isPremium: true,
    previewImage: 'https://images.pexels.com/photos/6863187/pexels-photo-6863187.jpeg?auto=compress&cs=tinysrgb&w=300&h=200',
    colors: {
      primary: '#ea580c',
      secondary: '#dc2626',
      accent: '#f97316'
    }
  }
];

export const getFreeTemplates = (): InvoiceTemplate[] => {
  return invoiceTemplates.filter(template => !template.isPremium);
};

export const getPremiumTemplates = (): InvoiceTemplate[] => {
  return invoiceTemplates.filter(template => template.isPremium);
};

export const getTemplateById = (id: string): InvoiceTemplate | undefined => {
  return invoiceTemplates.find(template => template.id === id);
};