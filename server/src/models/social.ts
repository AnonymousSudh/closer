import { DataTypes, Model, Optional } from 'sequelize';
import { sequelize } from '../lib/sequelize.js';
import type { ProfileAttributes, LikeAttributes, MatchAttributes, MessageAttributes } from './domain.js';

export class Profile extends Model<ProfileAttributes, Partial<ProfileAttributes>> implements ProfileAttributes {
	declare userId: string;
	declare name: string;
	declare bio?: string;
	declare age?: number;
	declare gender?: string;
	declare photos: string[];
	declare interests: string[];
	declare lat?: number;
	declare lng?: number;
	declare preferredDistanceKm?: number;
	declare minAge?: number;
	declare maxAge?: number;
	declare showDistance?: boolean;
}

export class Like extends Model<LikeAttributes, Optional<LikeAttributes, 'id'>> implements LikeAttributes {
	declare id: string;
	declare likerId: string;
	declare likedId: string;
	declare readonly createdAt: Date;
}

export class Match extends Model<MatchAttributes, Optional<MatchAttributes, 'id'>> implements MatchAttributes {
	declare id: string;
	declare userAId: string;
	declare userBId: string;
	declare readonly createdAt: Date;
}

export class Message extends Model<MessageAttributes, Optional<MessageAttributes, 'id'>> implements MessageAttributes {
	declare id: string;
	declare matchId: string;
	declare senderId: string;
	declare receiverId: string;
	declare text?: string;
	declare imageUrl?: string;
	declare readonly createdAt: Date;
}

export async function initSocialModels() {
	Profile.init(
		{
			userId: { type: DataTypes.UUID, primaryKey: true },
			name: { type: DataTypes.STRING, allowNull: false },
			bio: { type: DataTypes.TEXT },
			age: { type: DataTypes.INTEGER },
			gender: { type: DataTypes.STRING },
			photos: { type: DataTypes.JSON, allowNull: false, defaultValue: [] },
			interests: { type: DataTypes.JSON, allowNull: false, defaultValue: [] },
			lat: { type: DataTypes.FLOAT },
			lng: { type: DataTypes.FLOAT },
			preferredDistanceKm: { type: DataTypes.INTEGER },
			minAge: { type: DataTypes.INTEGER },
			maxAge: { type: DataTypes.INTEGER },
			showDistance: { type: DataTypes.BOOLEAN, defaultValue: true },
		},
		{ sequelize, tableName: 'profiles' },
	);

	Like.init(
		{
			id: { type: DataTypes.UUID, defaultValue: DataTypes.UUIDV4, primaryKey: true },
			likerId: { type: DataTypes.UUID, allowNull: false },
			likedId: { type: DataTypes.UUID, allowNull: false },
		},
		{ sequelize, tableName: 'likes' },
	);

	Match.init(
		{
			id: { type: DataTypes.UUID, defaultValue: DataTypes.UUIDV4, primaryKey: true },
			userAId: { type: DataTypes.UUID, allowNull: false },
			userBId: { type: DataTypes.UUID, allowNull: false },
		},
		{ sequelize, tableName: 'matches' },
	);

	Message.init(
		{
			id: { type: DataTypes.UUID, defaultValue: DataTypes.UUIDV4, primaryKey: true },
			matchId: { type: DataTypes.UUID, allowNull: false },
			senderId: { type: DataTypes.UUID, allowNull: false },
			receiverId: { type: DataTypes.UUID, allowNull: false },
			text: { type: DataTypes.TEXT },
			imageUrl: { type: DataTypes.STRING },
		},
		{ sequelize, tableName: 'messages' },
	);
}

