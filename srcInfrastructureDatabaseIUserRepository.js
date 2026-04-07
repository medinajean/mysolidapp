/**
 * IUserRepository - Interface/Contract
 * Part of Infrastructure Layer (Clean Architecture)
 * 
 * This is the abstraction that Repositories must implement
 * Following Dependency Inversion Principle (DIP)
 */
class IUserRepository {
  /**
   * Create a new user
   * @param {User} user
   * @returns {Promise<User>}
   */
  async create(user) {
    throw new Error('Method not implemented: create');
  }

  /**
   * Get user by ID
   * @param {string} id
   * @returns {Promise<User|null>}
   */
  async getById(id) {
    throw new Error('Method not implemented: getById');
  }

  /**
   * Get all users
   * @returns {Promise<User[]>}
   */
  async getAll() {
    throw new Error('Method not implemented: getAll');
  }

  /**
   * Update user
   * @param {string} id
   * @param {Object} data - { name, email }
   * @returns {Promise<User>}
   */
  async update(id, data) {
    throw new Error('Method not implemented: update');
  }

  /**
   * Delete user by ID
   * @param {string} id
   * @returns {Promise<boolean>}
   */
  async delete(id) {
    throw new Error('Method not implemented: delete');
  }

  /**
   * Check if user exists by email
   * @param {string} email
   * @returns {Promise<boolean>}
   */
  async existsByEmail(email) {
    throw new Error('Method not implemented: existsByEmail');
  }
}

module.exports = IUserRepository;
