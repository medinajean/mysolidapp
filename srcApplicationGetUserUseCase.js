/**
 * GetUserUseCase
 * Part of Application Layer (Clean Architecture)
 * Contains business logic for fetching users
 */
class GetUserUseCase {
  constructor(userRepository) {
    this.userRepository = userRepository;
  }

  /**
   * Execute: Get user by ID
   * @param {string} id
   * @returns {Promise<Object>} { success: boolean, data?: User, error?: string }
   */
  async execute(id) {
    try {
      const user = await this.userRepository.getById(id);
      
      if (!user) {
        return {
          success: false,
          error: 'User not found'
        };
      }

      return {
        success: true,
        data: user.toJSON()
      };
    } catch (error) {
      return {
        success: false,
        error: error.message
      };
    }
  }
}

module.exports = GetUserUseCase;
