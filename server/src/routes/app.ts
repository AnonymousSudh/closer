import { Router } from 'express';
import { requireAuth } from '../middleware/auth.js';
import { User } from '../models/index.js';
import { Like, Match, Message, Profile } from '../models/social.js';

export const appRouter = Router();

appRouter.use(requireAuth);

appRouter.get('/me', async (req, res) => {
	const user = await User.findByPk(req.userId!);
	res.json({ user });
});

appRouter.get('/profile', async (req, res) => {
	const profile = await Profile.findByPk(req.userId!);
	res.json({ profile });
});

appRouter.put('/profile', async (req, res) => {
	const payload = req.body;
	const profile = await Profile.upsert({ userId: req.userId!, photos: [], interests: [], name: 'Me', ...payload });
	res.json({ profile: payload });
});

appRouter.get('/feed', async (req, res) => {
	// naive: return random 20 profiles excluding self
	const items = await Profile.findAll({ limit: 20 });
	res.json({ items: items.filter(p => p.userId !== req.userId) });
});

appRouter.post('/swipe/like', async (req, res) => {
	const { targetUserId } = req.body as { targetUserId: string };
	await Like.create({ likerId: req.userId!, likedId: targetUserId });
	const mutual = await Like.findOne({ where: { likerId: targetUserId, likedId: req.userId! } });
	if (mutual) {
		const match = await Match.create({ userAId: req.userId!, userBId: targetUserId });
		// TODO: notify via socket + FCM
		return res.json({ matched: true, matchId: match.id });
	}
	res.json({ matched: false });
});

appRouter.post('/swipe/dislike', async (req, res) => {
	res.json({ ok: true });
});

appRouter.get('/matches', async (req, res) => {
	const uid = req.userId!;
	const items = await Match.findAll();
	const filtered = items.filter(m => m.userAId === uid || m.userBId === uid);
	res.json({ items: filtered });
});

appRouter.get('/messages/:matchId', async (req, res) => {
	const { matchId } = req.params;
	const items = await Message.findAll({ where: { matchId }, order: [['createdAt', 'DESC']], limit: 50 });
	res.json({ items });
});

appRouter.post('/messages', async (req, res) => {
	const { matchId, receiverId, text, imageUrl } = req.body as {
		matchId: string;
		receiverId: string;
		text?: string;
		imageUrl?: string;
	};
	const msg = await Message.create({ matchId, senderId: req.userId!, receiverId, text, imageUrl });
	res.json({ message: msg });
});

