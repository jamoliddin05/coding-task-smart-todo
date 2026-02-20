export class TodoController {
    /**
     * @param {import('../services/todo.service.js').TodoService} todoService
     */
    constructor(todoService) {
        this.todoService = todoService;
    }

    getAll = async (req, res) => {
        try {
            res.json(await this.todoService.getUserTodos(req.user._id));
        } catch (error) {
            res.status(500).json({ message: error.message });
        }
    }

    create = async (req, res) => {
        try {
            if (Array.isArray(req.body)) return res.status(201).json(await this.todoService.createMultiple(req.body, req.user._id));
            if (!req.body.title) return res.status(400).json({ message: 'Title is required' });
            res.status(201).json(await this.todoService.createTodo(req.body.title, req.user._id));
        } catch (error) {
            res.status(500).json({ message: error.message });
        }
    }

    update = async (req, res) => {
        try {
            res.json(await this.todoService.updateTodo(req.params.id, req.user._id, req.body));
        } catch (error) {
            res.status(error.message === 'Todo not found' ? 404 : 500).json({ message: error.message });
        }
    }

    delete = async (req, res) => {
        try {
            await this.todoService.deleteTodo(req.params.id, req.user._id);
            res.json({ message: 'Todo deleted successfully' });
        } catch (error) {
            res.status(error.message === 'Todo not found' ? 404 : 500).json({ message: error.message });
        }
    }
}
 