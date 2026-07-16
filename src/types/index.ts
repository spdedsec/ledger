export type TransactionType = 'income' | 'expense';

export interface Transaction {
  id?: number;
  title: string;
  amount: number;
  category: string;
  date: string;
  paymentMethod: string;
  account: string;
  notes?: string;
  type: TransactionType;
  createdAt: string;
}

export interface Category {
  id?: number;
  name: string;
  icon: string;
  color: string;
  type: TransactionType;
}

export interface Budget {
  id?: number;
  category: string;
  amount: number;
  month: string;
}

export interface ThemeMode extends 'light' | 'dark' | 'system' {}
