import { Request, Response, NextFunction } from 'express';
import jwt from 'jsonwebtoken';

declare global {
	// eslint-disable-next-line @typescript-eslint/no-namespace
	namespace Express {
		interface Request {
			userId?: string;
		}
	}
}

export function requireAuth(req: Request, res: Response, next: NextFunction) {
	const auth = req.headers.authorization;
	if (!auth) return res.status(401).json({ error: 'Unauthorized' });
	const [, token] = auth.split(' ');
	try {
		const payload = jwt.verify(token, process.env.JWT_SECRET || 'dev_secret') as { sub: string };
		req.userId = payload.sub;
		return next();
	} catch {
		return res.status(401).json({ error: 'Invalid token' });
	}
}

