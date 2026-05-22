import type { Request, Response } from 'express';
import { db } from '../db';
import { customer, billing, stdDetail } from '../db/schema';
import { eq, and } from 'drizzle-orm';
import { v4 as uuidv4 } from 'uuid';

export const getCustomers = async (req: Request, res: Response) => {
  try {
    const customers = await db.select().from(customer);
    res.json(customers);
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
};

export const createCustomer = async (req: Request, res: Response) => {
  const { name, address, customerGroupCode } = req.body;
  try {
    const id = uuidv4();
    await db.insert(customer).values({
      id,
      name,
      address,
      customerGroupCode,
    });
    res.status(201).json({ id, name, address, customerGroupCode });
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
};

export const generateBilling = async (req: Request, res: Response) => {
  const { customerId, period, prevRead, currRead } = req.body;
  try {
    // 1. Get Customer to find Group
    const cust = await db.select().from(customer).where(eq(customer.id, customerId)).limit(1);
    if (cust.length === 0) return res.status(404).json({ error: 'Customer not found' });

    // 2. Lookup tariff in STD_DETAIL (extNumber1)
    const detail = await db.select().from(stdDetail).where(
      and(
        eq(stdDetail.fieldCode, 'CUST_GRP'),
        eq(stdDetail.fieldCodeDt, cust[0].customerGroupCode)
      )
    ).limit(1);

    if (detail.length === 0) return res.status(400).json({ error: 'Customer group config not found' });

    const tariffPerM3 = parseFloat(detail[0].extNumber1 || '0');
    const usage = currRead - prevRead;
    const totalAmount = usage * tariffPerM3;

    const id = uuidv4();
    await db.insert(billing).values({
      id,
      customerId,
      period,
      prevRead,
      currRead,
      usage,
      tariffPerM3,
      totalAmount,
      statusCode: 'UNP', // Default Unpaid
    });

    res.status(201).json({ id, usage, tariffPerM3, totalAmount });
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
};

export const getBillings = async (req: Request, res: Response) => {
  try {
    const billings = await db.select().from(billing);
    res.json(billings);
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
};
