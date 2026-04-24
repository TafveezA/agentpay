import { Router } from 'express';
import { handlePrompt } from '../controllers/orchestratorController.js';
import { getAgents, getTransactions } from '../controllers/dataController.js';

const router = Router();

router.post('/orchestrate', handlePrompt);
router.get('/agents', getAgents);
router.get('/transactions', getTransactions);

export default router;
