/**
 * DeleteUserUseCase
 * Part of Application Layer (Clean Architecture)
 */
class DeleteUserUseCase {
  constructor(userRepository) {
    this.userRepository = userRepository;
  }

  /**
   * Execute: Delete user by ID
   * @param {string} id
   * @returns {Promise<Object>} { success: boolean, error?: string }
   */
  async execute(id) {
    try {
      // Check if user exists
      const user = await this.userRepository.getById(id);
      if (!user) {
        return {
          success: false,
          error: 'User not found'
        };
      }

      // Delete from repository
      const deleted = await this.userRepository.delete(id);

      if (!deleted) {
        return {
          success: false,
          error: 'Failed to delete user'
        };
      }

      return {
        success: true
      };
    } catch (error) {
      return {
        success: false,
        error: error.message
      };
    }
  }
}

module.exports = DeleteUserUseCase;
