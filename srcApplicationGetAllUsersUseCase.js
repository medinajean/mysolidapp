/**
 * GetAllUsersUseCase
 * Part of Application Layer (Clean Architecture)
 */
class GetAllUsersUseCase {
  constructor(userRepository) {
    this.userRepository = userRepository;
  }

  /**
   * Execute: Get all users
   * @returns {Promise<Object>} { success: boolean, data?: User[], error?: string }
   */
  async execute() {
    try {
      const users = await this.userRepository.getAll();

      return {
        success: true,
        data: users.map(user => user.toJSON())
      };
    } catch (error) {
      return {
        success: false,
        error: error.message
      };
    }
  }
}

module.exports = GetAllUsersUseCase;
