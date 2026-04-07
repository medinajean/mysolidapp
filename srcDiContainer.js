/**
 * Dependency Injection Container
 * Resolves and injects all dependencies
 * This is where everything comes together
 */
const DatabaseFactory = require('../infrastructure/database/DatabaseFactory');
const DatabaseConfig = require('../infrastructure/config/Database');
const CreateUserUseCase = require('../application/CreateUserUseCase');
const GetUserUseCase = require('../application/GetUserUseCase');
const GetAllUsersUseCase = require('../application/GetAllUsersUseCase');
const UpdateUserUseCase = require('../application/UpdateUserUseCase');
const DeleteUserUseCase = require('../application/DeleteUserUseCase');
const UserController = require('../infrastructure/web/controllers/UserController');

class Container {
  constructor() {
    this.services = {};
  }

  /**
   * Register and initialize all dependencies
   */
  async register(dbType) {
    // 1. Initialize database
    const dbConfig = await DatabaseConfig.initialize(dbType);
    this.services.dbConfig = dbConfig;

    // 2. Create repository using Factory
    const userRepository = DatabaseFactory.createUserRepository(
      dbType,
      dbConfig.userModel
    );
    this.services.userRepository = userRepository;

    // 3. Create Use Cases with repository dependency
    this.services.createUserUseCase = new CreateUserUseCase(userRepository);
    this.services.getUserUseCase = new GetUserUseCase(userRepository);
    this.services.getAllUsersUseCase = new GetAllUsersUseCase(userRepository);
    this.services.updateUserUseCase = new UpdateUserUseCase(userRepository);
    this.services.deleteUserUseCase = new DeleteUserUseCase(userRepository);

    // 4. Create Controller with Use Cases dependencies
    this.services.userController = new UserController(
      this.services.createUserUseCase,
      this.services.getUserUseCase,
      this.services.getAllUsersUseCase,
      this.services.updateUserUseCase,
      this.services.deleteUserUseCase
    );
  }

  /**
   * Get a service from the container
   */
  get(serviceName) {
    if (!this.services[serviceName]) {
      throw new Error(`Service ${serviceName} not found in container`);
    }
    return this.services[serviceName];
  }

  /**
   * Get all services
   */
  getAll() {
    return this.services;
  }
}

module.exports = Container;
