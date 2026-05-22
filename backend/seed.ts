import { db } from './src/db';
import { stdHeader, stdDetail } from './src/db/schema';

async function seed() {
  console.log('Seeding master data...');

  // Std Header
  await db.insert(stdHeader).values([
    { fieldCode: 'CUST_GRP', fieldName: 'Customer Group', moduleName: 'CUSTOMER' },
    { fieldCode: 'BILL_STS', fieldName: 'Billing Status', moduleName: 'BILLING' },
    { fieldCode: 'PAY_METHOD', fieldName: 'Payment Method', moduleName: 'PAYMENT' },
  ]).onDuplicateKeyUpdate({ set: { fieldName: 'Customer Group' } });

  // Std Detail - Customer Group
  await db.insert(stdDetail).values([
    { fieldCode: 'CUST_GRP', fieldCodeDt: 'R1', description: 'Rumah Tangga A', extNumber1: '1500.00' },
    { fieldCode: 'CUST_GRP', fieldCodeDt: 'R2', description: 'Rumah Tangga B', extNumber1: '2500.00' },
    { fieldCode: 'CUST_GRP', fieldCodeDt: 'B1', description: 'Bisnis Kecil', extNumber1: '5000.00' },
  ]).onDuplicateKeyUpdate({ set: { description: 'Rumah Tangga A' } });

  // Std Detail - Billing Status
  await db.insert(stdDetail).values([
    { fieldCode: 'BILL_STS', fieldCodeDt: 'UNP', description: 'Unpaid' },
    { fieldCode: 'BILL_STS', fieldCodeDt: 'PAD', description: 'Paid' },
    { fieldCode: 'BILL_STS', fieldCodeDt: 'PEN', description: 'Penalty' },
  ]).onDuplicateKeyUpdate({ set: { description: 'Unpaid' } });

  console.log('Seeding completed!');
  process.exit(0);
}

seed().catch((err) => {
  console.error(err);
  process.exit(1);
});
