<template>
  <div class="p-6">
    <div class="mb-6">
      <h2 class="text-3xl font-bold text-gray-800 mb-2">Todo List</h2>
      <p class="text-gray-600">Manage your tasks and track progress</p>
    </div>

    <div class="mb-6">
      <el-card>
        <template #header>
          <div class="flex items-center justify-between">
            <span class="font-semibold">Add New Todo</span>
            <el-button-group>
              <el-button
                :type="todoState.filter === 'all' ? 'primary' : ''"
                @click="todoActions.setFilter('all')"
              >
                All ({{ todoState.todos.length }})
              </el-button>
              <el-button
                :type="todoState.filter === 'active' ? 'primary' : ''"
                @click="todoActions.setFilter('active')"
              >
                Active ({{ todoGetters.activeCount() }})
              </el-button>
              <el-button
                :type="todoState.filter === 'completed' ? 'primary' : ''"
                @click="todoActions.setFilter('completed')"
              >
                Completed
              </el-button>
            </el-button-group>
          </div>
        </template>

        <el-form @submit.prevent="handleAddTodo">
          <el-form-item label="Title">
            <el-input v-model="newTodo.title" placeholder="Enter todo title" />
          </el-form-item>
          <el-form-item label="Description">
            <el-input
              v-model="newTodo.description"
              type="textarea"
              :rows="3"
              placeholder="Enter description"
            />
          </el-form-item>
          <el-form-item>
            <el-button type="primary" native-type="submit">Add Todo</el-button>
          </el-form-item>
        </el-form>
      </el-card>
    </div>

    <div class="space-y-4">
      <el-card
        v-for="todo in todoGetters.filteredTodos()"
        :key="todo.id"
        class="hover:shadow-lg transition-shadow"
      >
        <div class="flex items-start justify-between">
          <div class="flex items-start space-x-4 flex-1">
            <el-checkbox
              :model-value="todo.completed"
              @change="() => todoActions.toggleTodo(todo.id)"
            />
            <div class="flex-1">
              <h3
                :class="[
                  'text-lg font-semibold mb-2',
                  todo.completed ? 'line-through text-gray-400' : 'text-gray-800'
                ]"
              >
                {{ todo.title }}
              </h3>
              <p class="text-gray-600 mb-2">{{ todo.description }}</p>
              <p class="text-xs text-gray-400">
                Created: {{ formatDate(todo.createdAt) }}
              </p>
            </div>
          </div>
          <el-button
            type="danger"
            :icon="Delete"
            circle
            @click="() => todoActions.removeTodo(todo.id)"
          />
        </div>
      </el-card>

      <div v-if="todoGetters.filteredTodos().length === 0" class="text-center py-12">
        <p class="text-gray-500">No todos found</p>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { Delete } from '@element-plus/icons-vue'
import { format } from 'date-fns'
import { todoState, todoActions, todoGetters, type TodoItem } from '@/modules/todo/state'

const newTodo = ref({
  title: '',
  description: '',
})

const handleAddTodo = () => {
  if (newTodo.value.title.trim()) {
    todoActions.addTodo({
      title: newTodo.value.title,
      description: newTodo.value.description,
      completed: false,
    })
    newTodo.value = { title: '', description: '' }
  }
}

const formatDate = (dateString: string) => {
  return format(new Date(dateString), 'MMM dd, yyyy HH:mm')
}
</script>
