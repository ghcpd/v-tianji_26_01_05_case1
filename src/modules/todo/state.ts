import { reactive } from 'vue'

export interface TodoItem {
  id: string
  title: string
  description: string
  completed: boolean
  createdAt: string
  dueDate?: string
}

interface TodoState {
  todos: TodoItem[]
  filter: 'all' | 'active' | 'completed'
}

export const todoState = reactive<TodoState>({
  todos: [],
  filter: 'all',
})

export const todoActions = {
  addTodo(todo: Omit<TodoItem, 'id' | 'createdAt'>) {
    const newTodo: TodoItem = {
      ...todo,
      id: `todo-${Date.now()}-${Math.random()}`,
      createdAt: new Date().toISOString(),
    }
    todoState.todos.push(newTodo)
  },

  removeTodo(id: string) {
    const index = todoState.todos.findIndex(t => t.id === id)
    if (index !== -1) {
      todoState.todos.splice(index, 1)
    }
  },

  toggleTodo(id: string) {
    const todo = todoState.todos.find(t => t.id === id)
    if (todo) {
      todo.completed = !todo.completed
    }
  },

  setFilter(filter: 'all' | 'active' | 'completed') {
    todoState.filter = filter
  },
}

export const todoGetters = {
  filteredTodos(): TodoItem[] {
    switch (todoState.filter) {
      case 'active':
        return todoState.todos.filter(t => !t.completed)
      case 'completed':
        return todoState.todos.filter(t => t.completed)
      default:
        return todoState.todos
    }
  },

  activeCount(): number {
    return todoState.todos.filter(t => !t.completed).length
  },
}
