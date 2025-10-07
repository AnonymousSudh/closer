import { Sequelize } from 'sequelize';

const usePostgres = !!process.env.DATABASE_URL;

export const sequelize = usePostgres
	? new Sequelize(process.env.DATABASE_URL as string, {
		dialect: 'postgres',
		logging: false,
	})
	: new Sequelize({ dialect: 'sqlite', storage: './dev.sqlite', logging: false });

