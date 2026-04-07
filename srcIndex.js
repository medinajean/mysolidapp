/**
 * Entry Point - Bootstraps the application
 */
require('dotenv').config();

const Container = require('./di/Container');
const createApp = require('./app');

async function main() {
  try {
    // 1. Determine database type from environment
    const dbType = process.env.DB_TYPE || 'postgresql';
    console.log(`\n🚀 Starting application with DB_TYPE: ${dbType}\n`);

    // 2. Initialize DI Container (registers all dependencies)
    const container = new Container();
    await container.register(dbType);
    console.log('✓ Dependencies injected\n');

    // 3. Get controller from container
    const userController = container.get('userController');

    // 4. Create Express app
    const app = createApp(userController);

    // 5. Start server
    const PORT = process.env.PORT || 3000;
    app.listen(PORT, () => {
      console.log(`✓ Server listening on port ${PORT}`);
      console.log(`✓ Health check: http://localhost:${PORT}/health`);
      console.log(`\nAPI Endpoints:`);
      console.log(`  POST   /api/users              - Create user`);
      console.log(`  GET    /api/users              - Get all users`);
      console.log(`  GET    /api/users/:id          - Get user by ID`);
      console.log(`  PUT    /api/users/:id          - Update user`);
      console.log(`  DELETE /api/users/:id          - Delete user\n`);
    });
  } catch (error) {
    console.error('❌ Failed to start application:', error.message);
    process.exit(1);
  }
}

main();
