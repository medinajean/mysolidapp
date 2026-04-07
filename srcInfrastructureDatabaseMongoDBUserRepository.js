/**
 * MongoDBUserRepository - MongoDB Implementation
 * Implements IUserRepository for MongoDB database
 * Part of Infrastructure Layer
 */
const IUserRepository = require('./IUserRepository');
const User = require('../../domain/User');

class MongoDBUserRepository extends IUserRepository {
  constructor(userSchema) {
    super();
    this.userSchema = userSchema; // Mongoose model
  }

  async create(user) {
    try {
      const newUser = new this.userSchema({
        _id: user.id,
        name: user.name,
        email: user.email,
        password: user.password
      });

      await newUser.save();
      return this.mapToUser(newUser);
    } catch (error) {
      throw new Error(`MongoDB create error: ${error.message}`);
    }
  }

  async getById(id) {
    try {
      const userRecord = await this.userSchema.findById(id);
      return userRecord ? this.mapToUser(userRecord) : null;
    } catch (error) {
      throw new Error(`MongoDB getById error: ${error.message}`);
    }
  }

  async getAll() {
    try {
      const userRecords = await this.userSchema.find();
      return userRecords.map(record => this.mapToUser(record));
    } catch (error) {
      throw new Error(`MongoDB getAll error: ${error.message}`);
    }
  }

  async update(id, data) {
    try {
      const userRecord = await this.userSchema.findByIdAndUpdate(
        id,
        data,
        { new: true }
      );

      if (!userRecord) {
        throw new Error('User not found');
      }

      return this.mapToUser(userRecord);
    } catch (error) {
      throw new Error(`MongoDB update error: ${error.message}`);
    }
  }

  async delete(id) {
    try {
      const result = await this.userSchema.findByIdAndDelete(id);
      return !!result;
    } catch (error) {
      throw new Error(`MongoDB delete error: ${error.message}`);
    }
  }

  async existsByEmail(email) {
    try {
      const user = await this.userSchema.findOne({ email });
      return !!user;
    } catch (error) {
      throw new Error(`MongoDB existsByEmail error: ${error.message}`);
    }
  }

  /**
   * Map Mongoose model to User entity
   * @param {Object} record - Mongoose instance
   * @returns {User}
   */
  mapToUser(record) {
    const user = new User(
      record._id.toString(),
      record.name,
      record.email,
      record.password
    );
    user.createdAt = record.createdAt;
    user.updatedAt = record.updatedAt;
    return user;
  }
}

module.exports = MongoDBUserRepository;
