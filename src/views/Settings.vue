<template>
  <div class="p-6">
    <div class="mb-6">
      <h2 class="text-3xl font-bold text-gray-800 mb-2">Settings</h2>
      <p class="text-gray-600">Configure your application preferences</p>
    </div>

    <div class="max-w-2xl">
      <el-card class="mb-6">
        <template #header>
          <span class="font-semibold">User Profile</span>
        </template>
        <el-form label-width="120px">
          <el-form-item label="Display Name">
            <el-input v-model="profile.name" placeholder="Enter display name" />
          </el-form-item>
          <el-form-item label="Email">
            <el-input v-model="profile.email" type="email" placeholder="Enter email" />
          </el-form-item>
          <el-form-item>
            <el-button type="primary">Save Changes</el-button>
          </el-form-item>
        </el-form>
      </el-card>

      <el-card class="mb-6">
        <template #header>
          <span class="font-semibold">Notifications</span>
        </template>
        <el-form label-width="120px">
          <el-form-item label="Email Notifications">
            <el-switch v-model="notifications.email" />
          </el-form-item>
          <el-form-item label="Milestone Reminders">
            <el-switch v-model="notifications.milestones" />
          </el-form-item>
          <el-form-item label="Weekly Reports">
            <el-switch v-model="notifications.reports" />
          </el-form-item>
        </el-form>
      </el-card>

      <el-card>
        <template #header>
          <span class="font-semibold">Appearance</span>
        </template>
        <el-form label-width="120px">
          <el-form-item label="Theme">
            <el-radio-group v-model="appearance.theme">
              <el-radio label="light">Light</el-radio>
              <el-radio label="dark">Dark</el-radio>
              <el-radio label="auto">Auto</el-radio>
            </el-radio-group>
          </el-form-item>
          <el-form-item label="Language">
            <el-select v-model="appearance.language" placeholder="Select language">
              <el-option label="English" value="en" />
              <el-option label="Chinese" value="zh" />
            </el-select>
          </el-form-item>
        </el-form>
      </el-card>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'

const profile = ref({
  name: '',
  email: '',
})

const notifications = ref({
  email: true,
  milestones: true,
  reports: false,
})

const appearance = ref({
  theme: 'light',
  language: 'en',
})
</script>
