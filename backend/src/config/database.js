
const { Client } = require('pg');
const Sequelize = require('sequelize');

const createDB = async () => {
    const client = new Client( {
        host: process.env.DB_HOST,
        port: process.env.DB_PORT,
        user: process.env.DB_USER,
        password: process.env.DB_PASSWORD
    });

    await client.connect();

    try {
        await client.query(`CREATE DATABASE ${process.env.DB_NAME}`);
        console.log(`Database ${process.env.DB_NAME} created successfully.`);        
    } catch (err) {
        if (err.code === '42P04') {
            console.log(`Database ${process.env.DB_NAME} already exists.`);
        } else {
            console.error('Error creating database:', err);
            throw err;
        }
    }

    await client.end();
}


const sequelize = new Sequelize(
    process.env.DB_NAME,
    process.env.DB_USER,
    process.env.DB_PASSWORD,
    {
        host: process.env.DB_HOST,
        port: process.env.DB_PORT,
        dialect: 'postgres',
        logging: process.env.NODE_ENV === 'development' ? console.log : false,    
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
    }
);

const conectDB = async () => {

    try {
        await createDB();
        await sequelize.authenticate();
        console.log('PostgreSQL connected successfully.');
        if (process.env.NODE_ENV === 'development') {
            await sequelize.sync({
                alter: true
            });
        }

    }catch (err){
        console.error('Server error:', err);
        process.exit(1);
    }
}


module.exports = {
    sequelize,
    conectDB
};