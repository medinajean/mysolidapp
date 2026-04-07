/**
 * Database Configuration
 * Initializes either PostgreSQL or MongoDB based on DB_TYPE
 */
const { Sequelize } = require('sequelize');
const mongoose = require('mongoose');
const defineUserModel = require('../database/models/PostgreSQL/UserModel');
const UserSchema = require('../database/models/MongoDB/UserSchema');

class DatabaseConfig {
  static async initialize(dbType) {
    if (dbType === 'postgresql') {
      return this.initializePostgreSQL();
    } else if (dbType === 'mongodb') {
      return this.initializeMongoDB();
    } else {
      throw new Error(`Unsupported database type: ${dbType}`);
    }
  }

  static async initializePostgreSQL() {
    const sequelize = new Sequelize(
      process.env.DB_NAME,
      process.env.DB_USER,
      process.env.DB_PASSWORD,
      {
        host: process.env.DB_HOST,
        port: process.env.DB_PORT,
        dialect: 'postgres'
      }
    );

    try {
      await sequelize.authenticate();
      console.log('✓ PostgreSQL connected');
    } catch (error) {
      console.error('PostgreSQL connection error:', error);
      throw error;
    }

    const userModel = defineUserModel(sequelize);
    await sequelize.sync();

    return { sequelize, userModel };
  }

  static async initializeMongoDB() {
    try {
      await mongoose.connect(process.env.MONGODB_URI);
      console.log('✓ MongoDB connected');
    } catch (error) {
      console.error('MongoDB connection error:', error);
      throw error;
    }

    return { mongoose, userModel: UserSchema };
  }
}

module.exports = DatabaseConfig;
