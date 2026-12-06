
require('dotenv').config();

const createConfig = () => {
  const config = process.env.DATABASE_URL
    ? {
        use_env_variable: 'DATABASE_URL',
        dialect: 'postgres',
        seederStorage: 'sequelize',
      }
    : {
        username: process.env.DB_USER,
        password: process.env.DB_PASSWORD,
        database: process.env.DB_NAME,
        host: process.env.DB_HOST,
        port: process.env.DB_PORT || 5432,
        dialect: 'postgres',
        seederStorage: 'sequelize',
      };

  if (process.env.DB_SSL === 'true') {
    config.dialectOptions = {
      ssl: {
        require: true,
        rejectUnauthorized: true,
      },
    };
  }

  return config;
};

module.exports = {
  development: createConfig(),
  test: createConfig(),
  production: createConfig(),
};
