export class TodoRepository {
    /**
     * @param {import('mongoose').Model} todoModel
     */
    constructor(todoModel) {
        this.Todo = todoModel;
    }

    async findByUserId(userId) {
        return this.Todo.find({ userId }).sort({ createdAt: -1 });
    }

    async insertMany(todos) {
        return this.Todo.insertMany(todos);
    }

    async create(todoData) {
        const todo = new this.Todo(todoData);
        return todo.save();
    }

    async findByIdAndUserId(id, userId) {
        return this.Todo.findOne({ _id: id, userId });
    }

    async save(todo) {
        return todo.save();
    }

    async deleteByIdAndUserId(id, userId) {
        return this.Todo.findOneAndDelete({ _id: id, userId });
    }
}
