export const defaultCategories: Array<{ name: string; icon: string; color: string; type: 'income' | 'expense' }> = [
  { name: 'Food', icon: '🍽️', color: '#f59e0b', type: 'expense' },
  { name: 'Travel', icon: '✈️', color: '#38bdf8', type: 'expense' },
  { name: 'Shopping', icon: '🛍️', color: '#ec4899', type: 'expense' },
  { name: 'Health', icon: '🩺', color: '#10b981', type: 'expense' },
  { name: 'Rent', icon: '🏠', color: '#8b5cf6', type: 'expense' },
  { name: 'Salary', icon: '💼', color: '#14b8a6', type: 'income' },
  { name: 'Bills', icon: '🧾', color: '#ef4444', type: 'expense' },
  { name: 'Entertainment', icon: '🎉', color: '#f97316', type: 'expense' },
  { name: 'Education', icon: '🎓', color: '#6366f1', type: 'expense' },
  { name: 'Investment', icon: '📈', color: '#84cc16', type: 'income' },
  { name: 'Fuel', icon: '⛽', color: '#64748b', type: 'expense' },
  { name: 'Subscriptions', icon: '🔁', color: '#a855f7', type: 'expense' },
  { name: 'Others', icon: '📦', color: '#94a3b8', type: 'expense' },
];

export const paymentMethods = ['Cash', 'Card', 'UPI', 'Bank Transfer', 'Wallet'];
export const accounts = ['Main', 'Savings', 'Credit Card'];
