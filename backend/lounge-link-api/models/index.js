const { Sequelize } = require('sequelize');
const config = require('../config/config');

const env = process.env.NODE_ENV || 'development';
const dbConfig = config[env];

const sequelize = new Sequelize(
  dbConfig.database,
  dbConfig.username,
  dbConfig.password,
  {
    host: dbConfig.host,
    dialect: dbConfig.dialect,
    logging: false,
  }
);

const db = {
  User: require('./user')(sequelize, Sequelize),
  Lounge: require('./lounge')(sequelize, Sequelize),
  Reservation: require('./reservation')(sequelize, Sequelize),
  MenuItem: require('./menuItem')(sequelize, Sequelize),
  Order: require('./order')(sequelize, Sequelize),
  OrderItem: require('./orderItem')(sequelize, Sequelize),
  Event: require('./event')(sequelize, Sequelize),
  sequelize,
  Sequelize
};

// Define relationships
Object.keys(db).forEach(modelName => {
  if (db[modelName].associate) {
    db[modelName].associate(db);
  }
});

module.exports = db;
