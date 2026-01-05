<template>
  <div id="app" class="min-h-screen bg-gray-50">
    <el-container>
      <el-header class="bg-white shadow-sm">
        <div class="flex items-center justify-between h-full">
          <h1 class="text-2xl font-bold text-gray-800">Roadmap Tracker</h1>
          <el-menu
            mode="horizontal"
            :default-active="activeMenu"
            router
            class="border-0"
          >
            <el-menu-item index="/">
              <el-icon><House /></el-icon>
              <span>Dashboard</span>
            </el-menu-item>
            <el-menu-item index="/todos">
              <el-icon><List /></el-icon>
              <span>Todos</span>
            </el-menu-item>
            <el-menu-item index="/settings">
              <el-icon><Setting /></el-icon>
              <span>Settings</span>
            </el-menu-item>
          </el-menu>
        </div>
      </el-header>
      <el-main>
        <router-view />
      </el-main>
    </el-container>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import { House, List, Setting } from '@element-plus/icons-vue'

const route = useRoute()

const activeMenu = computed(() => route.path)
</script>

<style scoped>
.el-header {
  padding: 0 20px;
}
</style>
