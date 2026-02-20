export class TodoService {
    /**
     * @param {import('../repositories/todo.repository.js').TodoRepository} todoRepository
     */
    constructor(todoRepository) {
        this.todoRepository = todoRepository;
    }

    async getUserTodos(userId) {
        return this.todoRepository.findByUserId(userId);
    }

    async createMultiple(dataArray, userId) {
        const todosToInsert = dataArray.map(item => ({
            title: item.title,
            userId,
            completed: item.completed || false
        }));
        return this.todoRepository.insertMany(todosToInsert);
    }

    async createTodo(title, userId) {
        return this.todoRepository.create({ title, userId });
    }

    async updateTodo(id, userId, updates) {
        const todo = await this.todoRepository.findByIdAndUserId(id, userId);
        if (!todo) throw new Error('Todo not found');
        if (updates.completed !== undefined) todo.completed = updates.completed;
        if (updates.title !== undefined) todo.title = updates.title;
        return this.todoRepository.save(todo);
    }

    async deleteTodo(id, userId) {
        const todo = await this.todoRepository.deleteByIdAndUserId(id, userId);
        if (!todo) throw new Error('Todo not found');
        return todo;
    }
}
 