import { Router } from 'express';
import jwt from 'jsonwebtoken';
import { User } from '../models/index.js';

export const authRouter = Router();

authRouter.post('/link-session', async (req, res) => {
	// Accepts Firebase ID token; in production, verify via firebase-admin
	const { idToken } = req.body as { idToken?: string };
	if (!idToken) return res.status(400).json({ error: 'idToken required' });

	// TODO: verify token with Firebase Admin SDK and extract uid + phone
	const fakeUid = 'demo-' + Buffer.from(idToken).toString('hex').slice(0, 16);
	const phone = null;

	let user = await User.findOne({ where: { firebaseUid: fakeUid } });
	if (!user) user = await User.create({ firebaseUid: fakeUid, phoneNumber: phone });

	const sessionToken = jwt.sign({ sub: user.id }, process.env.JWT_SECRET || 'dev_secret', {
		expiresIn: '30d',
	});
	res.json({ sessionToken, user: { id: user.id } });
});

