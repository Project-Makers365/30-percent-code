const { Sequelize } = require('sequelize');
const env = require('./env');

const baseDefineConfig = {
  define: {
    underscored: true,
    freezeTableName: true,
    timestamps: true,
  },
};

const dbConfig = env.db.dialect === 'sqlite'
  ? {
    dialect: 'sqlite',
    storage: env.db.storage,
    logging: env.db.logging,
    ...baseDefineConfig,
  }
  : {
    host: env.db.host,
    port: env.db.port,
    database: env.db.database,
    username: env.db.username,
    password: env.db.password,
    dialect: env.db.dialect,
    logging: env.db.logging,
    ...baseDefineConfig,
  };

const sequelize = new Sequelize({
  ...dbConfig,
});

module.exports = sequelize;
