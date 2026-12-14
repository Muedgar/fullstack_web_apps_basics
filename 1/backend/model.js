class Todo {
    id;
    name;
    isComplete;

    constructor(id, name) {
        this.id = id;
        this.name = name;
    }
}

class Todos {
    todos = [];

    constructor() {
        todos = [];
    }

    getTodoById(id) {
        if (this.id == id) return { name: this.name, isComplete: this.isComplete };
    }

    createTodo(id, name) {
        if (this.id != id) {
            this.id = id;
            this.name = name;
            this.isComplete = false;
        }
    }

    updateTodo() {}

    deleteTodo() {}

    toggleStatus() {
        this.isComplete = !this.isComplete;
    }

}

module.exports = { Todos }