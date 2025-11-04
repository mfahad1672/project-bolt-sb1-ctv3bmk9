import { UsageStats } from '../types';

const FREE_FILE_SIZE_LIMIT = 5 * 1024 * 1024; // 5MB
const FREE_PAGE_LIMIT = 3;

export const getUsageStats = (): UsageStats => {
  const stored = localStorage.getItem('usageStats');
  if (!stored) {
    const newStats: UsageStats = {
      filesUploaded: 0,
      pagesGenerated: 0,
      lastReset: new Date().toISOString()
    };
    localStorage.setItem('usageStats', JSON.stringify(newStats));
    return newStats;
  }
  
  const stats = JSON.parse(stored);
  
  // Reset monthly if needed
  const lastReset = new Date(stats.lastReset);
  const now = new Date();
  if (now.getMonth() !== lastReset.getMonth() || now.getFullYear() !== lastReset.getFullYear()) {
    const resetStats: UsageStats = {
      filesUploaded: 0,
      pagesGenerated: 0,
      lastReset: now.toISOString()
    };
    localStorage.setItem('usageStats', JSON.stringify(resetStats));
    return resetStats;
  }
  
  return stats;
};

export const updateUsageStats = (updates: Partial<UsageStats>) => {
  const current = getUsageStats();
  const updated = { ...current, ...updates };
  localStorage.setItem('usageStats', JSON.stringify(updated));
};

export const isPremiumUser = (): boolean => {
  return localStorage.getItem('isPremium') === 'true';
};

export const setPremiumUser = (isPremium: boolean) => {
  localStorage.setItem('isPremium', isPremium.toString());
};

export const canUploadFile = (fileSize: number): boolean => {
  if (isPremiumUser()) return true;
  return fileSize <= FREE_FILE_SIZE_LIMIT;
};

export const canGeneratePages = (pageCount: number): boolean => {
  if (isPremiumUser()) return true;
  const stats = getUsageStats();
  return stats.pagesGenerated + pageCount <= FREE_PAGE_LIMIT;
};

export const getFileSizeLimit = (): number => {
  return isPremiumUser() ? Infinity : FREE_FILE_SIZE_LIMIT;
};

export const getPageLimit = (): number => {
  return isPremiumUser() ? Infinity : FREE_PAGE_LIMIT;
};

export const formatFileSize = (bytes: number): string => {
  if (bytes === 0) return '0 Bytes';
  const k = 1024;
  const sizes = ['Bytes', 'KB', 'MB', 'GB'];
  const i = Math.floor(Math.log(bytes) / Math.log(k));
  return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
};