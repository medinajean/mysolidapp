/**
 * UserController
 * Part of Presentation Layer (Clean Architecture)
 * Maps HTTP requests to Use Cases
 */
class UserController {
  constructor(createUserUseCase, getUserUseCase, getAllUsersUseCase, updateUserUseCase, deleteUserUseCase) {
    this.createUserUseCase = createUserUseCase;
    this.getUserUseCase = getUserUseCase;
    this.getAllUsersUseCase = getAllUsersUseCase;
    this.updateUserUseCase = updateUserUseCase;
    this.deleteUserUseCase = deleteUserUseCase;
  }

  /**
   * POST /users
   */
  async create(req, res) {
    const { name, email, password } = req.body;
    const result = await this.createUserUseCase.execute({ name, email, password });

    if (!result.success) {
      return res.status(400).json({ error: result.error });
    }

    res.status(201).json(result.data);
  }

  /**
   * GET /users/:id
   */
  async getById(req, res) {
    const { id } = req.params;
    const result = await this.getUserUseCase.execute(id);

    if (!result.success) {
      return res.status(404).json({ error: result.error });
    }

    res.json(result.data);
  }

  /**
   * GET /users
   */
  async getAll(req, res) {
    const result = await this.getAllUsersUseCase.execute();

    if (!result.success) {
      return res.status(500).json({ error: result.error });
    }

    res.json(result.data);
  }

  /**
   * PUT /users/:id
   */
  async update(req, res) {
    const { id } = req.params;
    const { name, email } = req.body;
    const result = await this.updateUserUseCase.execute(id, { name, email });

    if (!result.success) {
      return res.status(400).json({ error: result.error });
    }

    res.json(result.data);
  }

  /**
   * DELETE /users/:id
   */
  async delete(req, res) {
    const { id } = req.params;
    const result = await this.deleteUserUseCase.execute(id);

    if (!result.success) {
      return res.status(404).json({ error: result.error });
    }

    res.status(204).send();
  }
}

module.exports = UserController;
