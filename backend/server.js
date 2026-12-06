require('dotenv').config();
const app = require('./src/app');
const { conectDB, sequelize } = require('./src/config/database');
const seedGosecoEntrances = require('./src/seeders/seedGosecoEntrances');

const PORT = Number(process.env.PORT || 5000);

const startServer = async () => {
    try {
        await conectDB();
        await seedGosecoEntrances();
        app.listen(PORT, '0.0.0.0', () => {
            console.log(`Server is running on port ${PORT}`);
        }).on('error', error => {
            console.error('Error starting HTTP server:', error);
            process.exitCode = 1;
        });
    } catch (error) {
        console.error('Error starting server:', error);
        process.exitCode = 1;
    }
};

startServer();
