import express from 'express';
import Todo from '../models/Todo.js';
import authMiddleware from '../middleware/auth.js';
import { TodoRepository } from '../repositories/todo.repository.js';
import { TodoService } from '../services/todo.service.js';
import { TodoController } from '../controllers/todo.controller.js';

const router = express.Router();

const todoRepository = new TodoRepository(Todo);
const todoService = new TodoService(todoRepository);
const todoController = new TodoController(todoService);

router.use(authMiddleware);

router.get('/', todoController.getAll);
router.post('/', todoController.create);
router.patch('/:id', todoController.update);
router.delete('/:id', todoController.delete);

export default router;
 