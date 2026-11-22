require('dotenv').config();

const { sequelize } = require('./config/database');

// Load all models and their associations
require('./models');

const syncDatabase = async () => {
    try {
        await sequelize.authenticate();
        console.log('Database connection established.');

        await sequelize.sync({ alter: true });

        console.log('All database tables synchronized successfully.');
    } catch (error) {
        console.error('Database synchronization failed:', error);
    } finally {
        await sequelize.close();
    }
};

syncDatabase();