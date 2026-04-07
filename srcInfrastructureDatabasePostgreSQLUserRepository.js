/**
 * PostgreSQLUserRepository - PostgreSQL Implementation
 * Implements IUserRepository for PostgreSQL database
 * Part of Infrastructure Layer
 */
const IUserRepository = require('./IUserRepository');
const User = require('../../domain/User');

class PostgreSQLUserRepository extends IUserRepository {
  constructor(userModel) {
    super();
    this.userModel = userModel; // Sequelize model
  }

  async create(user) {
    try {
      const newUser = await this.userModel.create({
        id: user.id,
        name: user.name,
        email: user.email,
        password: user.password
      });

      return this.mapToUser(newUser);
    } catch (error) {
      throw new Error(`PostgreSQL create error: ${error.message}`);
    }
  }

  async getById(id) {
    try {
      const userRecord = await this.userModel.findByPk(id);
      return userRecord ? this.mapToUser(userRecord) : null;
    } catch (error) {
      throw new Error(`PostgreSQL getById error: ${error.message}`);
    }
  }

  async getAll() {
    try {
      const userRecords = await this.userModel.findAll();
      return userRecords.map(record => this.mapToUser(record));
    } catch (error) {
      throw new Error(`PostgreSQL getAll error: ${error.message}`);
    }
  }

  async update(id, data) {
    try {
      const userRecord = await this.userModel.findByPk(id);
      if (!userRecord) {
        throw new Error('User not found');
      }

      await userRecord.update(data);
      return this.mapToUser(userRecord);
    } catch (error) {
      throw new Error(`PostgreSQL update error: ${error.message}`);
    }
  }

  async delete(id) {
    try {
      const result = await this.userModel.destroy({
        where: { id }
      });
      return result > 0;
    } catch (error) {
      throw new Error(`PostgreSQL delete error: ${error.message}`);
    }
  }

  async existsByEmail(email) {
    try {
      const user = await this.userModel.findOne({
        where: { email }
      });
      return !!user;
    } catch (error) {
      throw new Error(`PostgreSQL existsByEmail error: ${error.message}`);
    }
  }

  /**
   * Map Sequelize model to User entity
   * @param {Object} record - Sequelize instance
   * @returns {User}
   */
  mapToUser(record) {
    const user = new User(
      record.id,
      record.name,
      record.email,
      record.password
    );
    user.createdAt = record.createdAt;
    user.updatedAt = record.updatedAt;
    return user;
  }
}

module.exports = PostgreSQLUserRepository;
