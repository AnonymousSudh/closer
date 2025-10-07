export type ProfileAttributes = {
	userId: string;
	name: string;
	bio?: string;
	age?: number;
	gender?: string;
	photos: string[];
	interests: string[];
	lat?: number;
	lng?: number;
	preferredDistanceKm?: number;
	minAge?: number;
	maxAge?: number;
	showDistance?: boolean;
};

export type LikeAttributes = { id: string; likerId: string; likedId: string; createdAt?: Date };
export type MatchAttributes = { id: string; userAId: string; userBId: string; createdAt?: Date };
export type MessageAttributes = {
	id: string;
	matchId: string;
	senderId: string;
	receiverId: string;
	text?: string;
	imageUrl?: string;
	createdAt?: Date;
};

