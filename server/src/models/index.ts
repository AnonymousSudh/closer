import { DataTypes, Model, Optional } from 'sequelize';
import { sequelize } from '../lib/sequelize.js';

export type UserAttributes = {
	id: string;
	firebaseUid: string;
	phoneNumber: string | null;
	createdAt?: Date;
	updatedAt?: Date;
};

type Creation = Optional<UserAttributes, 'id' | 'phoneNumber'>;

export class User extends Model<UserAttributes, Creation> implements UserAttributes {
	declare id: string;
	declare firebaseUid: string;
	declare phoneNumber: string | null;
	declare readonly createdAt: Date;
	declare readonly updatedAt: Date;
}

export async function initModels() {
	User.init(
		{
			id: { type: DataTypes.UUID, defaultValue: DataTypes.UUIDV4, primaryKey: true },
			firebaseUid: { type: DataTypes.STRING, unique: true, allowNull: false },
			phoneNumber: { type: DataTypes.STRING, allowNull: true },
		},
		{ sequelize, tableName: 'users' },
	);
}

