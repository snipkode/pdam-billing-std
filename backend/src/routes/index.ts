import { Router } from 'express';
import { getMasterHeaders, getMasterDetails } from '../controllers/masterController';
import { getCustomers, createCustomer, generateBilling, getBillings } from '../controllers/pdamController';

const router = Router();

// Master Data
router.get('/master', getMasterHeaders);
router.get('/master/:fieldCode', getMasterDetails);

// PDAM Entities
router.get('/customers', getCustomers);
router.post('/customers', createCustomer);
router.get('/billings', getBillings);
router.post('/billings', generateBilling);

export default router;
