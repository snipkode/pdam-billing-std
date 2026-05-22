import type { Request, Response } from 'express';
import { db } from '../db';
import { stdHeader, stdDetail } from '../db/schema';
import { eq, and } from 'drizzle-orm';

export const getMasterHeaders = async (req: Request, res: Response) => {
  try {
    const headers = await db.select().from(stdHeader);
    res.json(headers);
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
};

export const getMasterDetails = async (req: Request, res: Response) => {
  const { fieldCode } = req.params;
  try {
    const details = await db.select().from(stdDetail).where(
      and(
        eq(stdDetail.fieldCode, fieldCode),
        eq(stdDetail.isActive, 'Y')
      )
    );
    res.json(details);
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
};
