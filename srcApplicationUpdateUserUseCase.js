/**
 * UpdateUserUseCase
 * Part of Application Layer (Clean Architecture)
 */
class UpdateUserUseCase {
  constructor(userRepository) {
    this.userRepository = userRepository;
  }

  /**
   * Execute: Update user
   * @param {string} id
   * @param {Object} data - { name?, email? }
   * @returns {Promise<Object>} { success: boolean, data?: User, error?: string }
   */
  async execute(id, data) {
    try {
      // Check if user exists
      const user = await this.userRepository.getById(id);
      if (!user) {
        return {
          success: false,
          error: 'User not found'
        };
      }

      // Update user entity
      user.update(data);

      // Validate
      const validation = user.validate();
      if (!validation.isValid) {
        return {
          success: false,
          error: validation.errors.join(', ')
        };
      }

      // Save to repository
      const updatedUser = await this.userRepository.update(id, data);

      return {
        success: true,
        data: updatedUser.toJSON()
      };
    } catch (error) {
      return {
        success: false,
        error: error.message
      };
    }
  }
}

module.exports = UpdateUserUseCase;
