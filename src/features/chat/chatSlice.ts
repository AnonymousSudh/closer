import { createSlice, PayloadAction } from '@reduxjs/toolkit';

export type MessageStatus = 'queued' | 'sent' | 'delivered' | 'read' | 'failed';

export type ChatMessage = {
	id: string;
	matchId: string;
	senderId: string;
	receiverId: string;
	text?: string;
	imageUrl?: string;
	createdAt: string;
	status: MessageStatus;
};

export type ChatState = {
	byMatchId: Record<string, ChatMessage[]>;
	isTyping: Record<string, boolean>;
	online: Record<string, boolean>;
};

const initialState: ChatState = {
	byMatchId: {},
	isTyping: {},
	online: {},
};

const chatSlice = createSlice({
	name: 'chat',
	initialState,
	reducers: {
		appendMessage(state, action: PayloadAction<ChatMessage>) {
			const msg = action.payload;
			if (!state.byMatchId[msg.matchId]) state.byMatchId[msg.matchId] = [];
			state.byMatchId[msg.matchId].push(msg);
		},
		updateMessageStatus(
			state,
			action: PayloadAction<{ matchId: string; messageId: string; status: MessageStatus }>,
		) {
			const { matchId, messageId, status } = action.payload;
			const list = state.byMatchId[matchId];
			if (!list) return;
			const idx = list.findIndex(m => m.id === messageId);
			if (idx >= 0) list[idx].status = status;
		},
		setTyping(state, action: PayloadAction<{ peerId: string; typing: boolean }>) {
			state.isTyping[action.payload.peerId] = action.payload.typing;
		},
		setOnline(state, action: PayloadAction<{ peerId: string; online: boolean }>) {
			state.online[action.payload.peerId] = action.payload.online;
		},
		clearChat(state) {
			state.byMatchId = {};
			state.isTyping = {};
			state.online = {};
		},
	},
});

export const { appendMessage, updateMessageStatus, setTyping, setOnline, clearChat } = chatSlice.actions;
export default chatSlice.reducer;

