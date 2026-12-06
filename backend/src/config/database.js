const Sequelize = require('sequelize');

const ssl = process.env.DB_SSL === 'true'
    ? { require: true, rejectUnauthorized: true }
    : undefined;

const sequelizeOptions = {
    dialect: 'postgres',
    logging: process.env.NODE_ENV === 'development' ? console.log : false,
    dialectOptions: ssl ? { ssl } : {},
    pool: {
        max: 5,
        min: 0,
        acquire: 30000,
        idle: 10000
    },
    timezone: '+00:00',
    define: {
        timestamps: false,
        underscored: true,
        freezeTableName: true
    }
};

let sequelize;

if (process.env.DATABASE_URL) {
    sequelize = new Sequelize(process.env.DATABASE_URL, sequelizeOptions);
} else {
    const requiredDatabaseVariables = [
        'DB_NAME',
        'DB_USER',
        'DB_PASSWORD',
        'DB_HOST'
    ];
    const missingVariables = requiredDatabaseVariables.filter(
        variable => !process.env[variable]
    );

    if (missingVariables.length > 0) {
        throw new Error(
            `Missing database configuration: ${missingVariables.join(', ')}. Set DATABASE_URL or all DB_* variables.`
        );
    }

    sequelize = new Sequelize(
        process.env.DB_NAME,
        process.env.DB_USER,
        process.env.DB_PASSWORD,
        {
            ...sequelizeOptions,
            host: process.env.DB_HOST,
            port: Number(process.env.DB_PORT || 5432)
        }
    );
}

const conectDB = async () => {
    await sequelize.authenticate();
    console.log('PostgreSQL connected successfully.');
    if (process.env.NODE_ENV === 'development') {
        await sequelize.sync({
            alter: true
        });
    }
};

module.exports = {
    sequelize,
    conectDB
};