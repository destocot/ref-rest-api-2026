import { Router } from 'express';

const router = Router();

router.get('/health', (_, res) => res.sendStatus(200));

const apiRouter = Router();

router.use('/api', apiRouter);

export default router;
