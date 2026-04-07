/**
 * DatabaseFactory - Factory Pattern
 * Selects and instantiates the correct Repository implementation
 * Demonstrates Dependency Inversion Principle
 */
const PostgreSQLUserRepository = require('./PostgreSQLUserRepository');
const MongoDBUserRepository = require('./MongoDBUserRepository');

class DatabaseFactory {
  /**
   * Create repository based on database type
   * @param {string} dbType - 'postgresql' or 'mongodb'
   * @param {Object} model - Sequelize model or Mongoose schema
   * @returns {IUserRepository}
   */
  static createUserRepository(dbType, model) {
    if (dbType === 'postgresql') {
      return new PostgreSQLUserRepository(model);
    } else if (dbType === 'mongodb') {
      return new MongoDBUserRepository(model);
    } else {
      throw new Error(`Unsupported database type: ${dbType}`);
    }
  }
}

module.exports = DatabaseFactory;
