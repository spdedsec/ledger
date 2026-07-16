import { db } from '../database/db';
import { defaultCategories } from '../constants';

export async function seedData() {
  const existing = await db.categories.count();
  if (existing > 0) return;

  await db.categories.bulkAdd(defaultCategories as any);
}
