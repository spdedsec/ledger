import Dexie, { Table } from 'dexie';
import type { Budget, Category, RecurringItem, Transaction } from '../types';

export class LedgerDB extends Dexie {
  transactions!: Table<Transaction, number>;
  categories!: Table<Category, number>;
  budgets!: Table<Budget, number>;
  recurring!: Table<RecurringItem, number>;

  constructor() {
    super('ledger-db');
    this.version(1).stores({
      transactions: '++id, title, amount, category, date, paymentMethod, account, type, createdAt',
      categories: '++id, name, icon, color, type',
      budgets: '++id, category, amount, month',
      recurring: '++id, title, amount, category, nextDue, frequency',
    });
  }
}

export const db = new LedgerDB();
