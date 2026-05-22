import { mysqlTable, varchar, char, decimal, timestamp, primaryKey, float } from 'drizzle-orm/mysql-core';

// Audit helper
const auditFields = {
  createdAt: timestamp('created_at').defaultNow().notNull(),
  createdBy: varchar('created_by', { length: 100 }).default('SYSTEM').notNull(),
  updatedAt: timestamp('updated_at').onUpdateNow(),
  updatedBy: varchar('updated_by', { length: 100 }),
};

// Generic Master Management
export const stdHeader = mysqlTable('std_header', {
  fieldCode: varchar('field_code', { length: 50 }).primaryKey(),
  fieldName: varchar('field_name', { length: 150 }).notNull(),
  moduleName: varchar('module_name', { length: 100 }),
  isActive: char('is_active', { length: 1 }).default('Y').notNull(),
  ...auditFields,
});

export const stdDetail = mysqlTable('std_detail', {
  fieldCode: varchar('field_code', { length: 50 }).notNull(),
  fieldCodeDt: varchar('field_code_dt', { length: 50 }).notNull(),
  description: varchar('description', { length: 255 }).notNull(),
  isActive: char('is_active', { length: 1 }).default('Y').notNull(),
  extNumber1: decimal('ext_number_1', { precision: 15, scale: 2 }),
  extNumber2: decimal('ext_number_2', { precision: 15, scale: 2 }),
  extString1: varchar('ext_string_1', { length: 255 }),
  extString2: varchar('ext_string_2', { length: 255 }),
  ...auditFields,
}, (table) => ({
  pk: primaryKey({ columns: [table.fieldCode, table.fieldCodeDt] }),
}));

// PDAM Entities
export const customer = mysqlTable('customer', {
  id: varchar('id', { length: 36 }).primaryKey(),
  name: varchar('name', { length: 255 }).notNull(),
  address: varchar('address', { length: 255 }).notNull(),
  customerGroupCode: varchar('customer_group_code', { length: 50 }).notNull(),
  ...auditFields,
});

export const billing = mysqlTable('billing', {
  id: varchar('id', { length: 36 }).primaryKey(),
  customerId: varchar('customer_id', { length: 36 }).notNull(),
  period: varchar('period', { length: 6 }).notNull(), // YYYYMM
  prevRead: float('prev_read').notNull(),
  currRead: float('curr_read').notNull(),
  usage: float('usage').notNull(),
  tariffPerM3: float('tariff_per_m3').notNull(),
  totalAmount: float('total_amount').notNull(),
  statusCode: varchar('status_code', { length: 50 }).notNull(),
  ...auditFields,
});
