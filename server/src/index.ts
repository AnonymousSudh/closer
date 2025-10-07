import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import { createServer } from 'http';
import { Server } from 'socket.io';
import { sequelize } from './lib/sequelize.js';
import { initModels } from './models/index.js';
import { initSocialModels } from './models/social.js';
import { authRouter } from './routes/auth.js';
import { notificationsRouter } from './routes/notifications.js';
import { appRouter } from './routes/app.js';

const app = express();
app.use(cors());
app.use(express.json());

app.get('/health', (_req, res) => res.json({ ok: true }));
app.use('/auth', authRouter);
app.use('/notifications', notificationsRouter);
app.use('/app', appRouter);

const httpServer = createServer(app);
const io = new Server(httpServer, { cors: { origin: '*' } });

io.on('connection', socket => {
	const userId = socket.handshake.auth?.userId as string | undefined;
	if (userId) socket.join(`user:${userId}`);

	socket.on('typing:start', d => socket.to(`user:${d.peerId}`).emit('typing:start', { peerId: userId }));
	socket.on('typing:stop', d => socket.to(`user:${d.peerId}`).emit('typing:stop', { peerId: userId }));
	socket.on('message:new', d => {
		// Broadcast to receiver room; in production, persist and ack
		io.to(`user:${d.receiverId}`).emit('message:new', {
			id: String(Date.now()),
			matchId: d.matchId,
			senderId: userId,
			receiverId: d.receiverId,
			text: d.text,
			imageUrl: d.imageUrl,
			createdAt: new Date().toISOString(),
			status: 'sent',
		});
	});
});

const PORT = process.env.PORT || 4000;

async function start() {
	await sequelize.authenticate();
	await initModels();
	await initSocialModels();
	await sequelize.sync();
	httpServer.listen(PORT, () => console.log(`server on :${PORT}`));
}

start();

