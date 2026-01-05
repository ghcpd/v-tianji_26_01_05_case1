import { describe, it, expect, beforeEach } from 'vitest'
import { todoState, todoActions, todoGetters } from '../src/modules/todo/state'
import type { TodoItem } from '../src/modules/todo/state'

describe('Todo State', () => {
  beforeEach(() => {
    todoState.todos = []
    todoState.filter = 'all'
  })

  it('should add a new todo', () => {
    todoActions.addTodo({
      title: 'Test Todo',
      description: 'Test Description',
      completed: false,
    })

    expect(todoState.todos.length).toBe(1)
    expect(todoState.todos[0].title).toBe('Test Todo')
    expect(todoState.todos[0].completed).toBe(false)
  })

  it('should filter active todos', () => {
    todoActions.addTodo({
      title: 'Active Todo',
      description: '',
      completed: false,
    })
    todoActions.addTodo({
      title: 'Completed Todo',
      description: '',
      completed: true,
    })

    todoActions.setFilter('active')
    const filtered = todoGetters.filteredTodos()

    expect(filtered.length).toBe(1)
    expect(filtered[0].title).toBe('Active Todo')
  })
})
