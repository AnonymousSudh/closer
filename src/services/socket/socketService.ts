import io, { Socket } from 'socket.io-client';
import { store } from '../../app/store';
import { appendMessage, setOnline, setTyping, updateMessageStatus } from '../../features/chat/chatSlice';

class SocketService {
	private socket: Socket | null = null;

	connect() {
		const token = store.getState().auth.sessionToken;
		if (this.socket) return;
		this.socket = io(process.env.EXPO_PUBLIC_API_URL || 'http://10.0.2.2:4000', {
			transports: ['websocket'],
			auth: { token },
		});
		this.registerHandlers();
	}

	disconnect() {
		this.socket?.disconnect();
		this.socket = null;
	}

	sendMessage(payload: {
		matchId: string;
		receiverId: string;
		text?: string;
		imageUrl?: string;
	}) {
		this.socket?.emit('message:new', payload);
	}

	private registerHandlers() {
		if (!this.socket) return;
		this.socket.on('presence', ({ peerId, online }) => store.dispatch(setOnline({ peerId, online })));
		this.socket.on('typing:start', ({ peerId }) => store.dispatch(setTyping({ peerId, typing: true })));
		this.socket.on('typing:stop', ({ peerId }) => store.dispatch(setTyping({ peerId, typing: false })));
		this.socket.on('message:new', (msg: any) => store.dispatch(appendMessage(msg)));
		this.socket.on('message:delivered', (d: any) =>
			store.dispatch(updateMessageStatus({ matchId: d.matchId, messageId: d.messageId, status: 'delivered' })),
		);
		this.socket.on('message:read', (d: any) =>
			store.dispatch(updateMessageStatus({ matchId: d.matchId, messageId: d.messageId, status: 'read' })),
		);
	}
}

export const socketService = new SocketService();

