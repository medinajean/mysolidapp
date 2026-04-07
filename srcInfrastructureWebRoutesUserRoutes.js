/**
 * User Routes
 * Part of Presentation Layer (Clean Architecture)
 */
const express = require('express');

function createUserRoutes(userController) {
  const router = express.Router();

  router.post('/users', (req, res) => userController.create(req, res));
  router.get('/users/:id', (req, res) => userController.getById(req, res));
  router.get('/users', (req, res) => userController.getAll(req, res));
  router.put('/users/:id', (req, res) => userController.update(req, res));
  router.delete('/users/:id', (req, res) => userController.delete(req, res));

  return router;
}

module.exports = createUserRoutes;
