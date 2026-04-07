/**
 * Express Application Configuration
 * Sets up middleware and routes
 */
const express = require('express');
const createUserRoutes = require('./infrastructure/web/routes/UserRoutes');

function createApp(userController) {
  const app = express();

  // Middleware
  app.use(express.json());
  app.use(express.urlencoded({ extended: true }));

  // Health check
  app.get('/health', (req, res) => {
    res.json({ status: 'OK', message: 'Backend is running' });
  });

  // Routes
  const userRoutes = createUserRoutes(userController);
  app.use('/api', userRoutes);

  // Error handling middleware
  app.use((err, req, res, next) => {
    console.error(err);
    res.status(500).json({ error: 'Internal server error' });
  });

  // 404 handler
  app.use((req, res) => {
    res.status(404).json({ error: 'Not found' });
  });

  return app;
}

module.exports = createApp;
