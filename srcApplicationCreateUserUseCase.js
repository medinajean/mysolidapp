/**
 * CreateUserUseCase
 * Part of Application Layer (Clean Architecture)
 * Contains business logic for creating users
 */
const User = require('../../domain/User');
const { v4: uuidv4 } = require('uuid');

class CreateUserUseCase {
  constructor(userRepository) {
    this.userRepository = userRepository;
  }

  /**
   * Execute: Create a new user
   * @param {Object} data - { name, email, password }
   * @returns {Promise<Object>} { success: boolean, data?: User, error?: string }
   */
  async execute(data) {
    try {
      // Check if email already exists
      const emailExists = await this.userRepository.existsByEmail(data.email);
      if (emailExists) {
        return {
          success: false,
          error: 'Email already registered'
        };
      }

      // Create User entity
      const user = new User(
        uuidv4(),
        data.name,
        data.email,
        data.password // TODO: Hash password in production
      );

      // Validate
      const validation = user.validate();
      if (!validation.isValid) {
        return {
          success: false,
          error: validation.errors.join(', ')
        };
      }

      // Save to repository
      const savedUser = await this.userRepository.create(user);

      return {
        success: true,
        data: savedUser.toJSON()
      };
    } catch (error) {
      return {
        success: false,
        error: error.message
      };
    }
  }
}

module.exports = CreateUserUseCase;
