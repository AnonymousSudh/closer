import { Router } from 'express';

export const notificationsRouter = Router();

notificationsRouter.post('/register', async (req, res) => {
	// Persist token against user in DB (omitted for brevity)
	res.json({ ok: true });
});

