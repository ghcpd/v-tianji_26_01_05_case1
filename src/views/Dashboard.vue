<template>
  <div class="p-6">
    <div class="mb-6">
      <h2 class="text-3xl font-bold text-gray-800 mb-2">Dashboard</h2>
      <p class="text-gray-600">Overview of your roadmaps and milestones</p>
    </div>

    <div class="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
      <div class="bg-white rounded-lg shadow p-6">
        <div class="flex items-center justify-between">
          <div>
            <p class="text-sm text-gray-600 mb-1">Total Roadmaps</p>
            <p class="text-3xl font-bold text-gray-800">{{ stats.totalRoadmaps }}</p>
          </div>
          <el-icon class="text-4xl text-blue-500"><Document /></el-icon>
        </div>
      </div>

      <div class="bg-white rounded-lg shadow p-6">
        <div class="flex items-center justify-between">
          <div>
            <p class="text-sm text-gray-600 mb-1">Active Milestones</p>
            <p class="text-3xl font-bold text-gray-800">{{ stats.activeMilestones }}</p>
          </div>
          <el-icon class="text-4xl text-green-500"><Flag /></el-icon>
        </div>
      </div>

      <div class="bg-white rounded-lg shadow p-6">
        <div class="flex items-center justify-between">
          <div>
            <p class="text-sm text-gray-600 mb-1">Completion Rate</p>
            <p class="text-3xl font-bold text-gray-800">{{ stats.completionRate }}%</p>
          </div>
          <el-icon class="text-4xl text-purple-500"><TrendCharts /></el-icon>
        </div>
      </div>
    </div>

    <div class="bg-white rounded-lg shadow p-6">
      <h3 class="text-xl font-semibold mb-4">Recent Activity</h3>
      <el-timeline>
        <el-timeline-item
          v-for="activity in recentActivities"
          :key="activity.id"
          :timestamp="activity.timestamp"
          placement="top"
        >
          <el-card>
            <h4>{{ activity.title }}</h4>
            <p>{{ activity.description }}</p>
          </el-card>
        </el-timeline-item>
      </el-timeline>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { Document, Flag, TrendCharts } from '@element-plus/icons-vue'
import { apiService } from '@/services/api'

interface Activity {
  id: string
  title: string
  description: string
  timestamp: string
}

const stats = ref({
  totalRoadmaps: 0,
  activeMilestones: 0,
  completionRate: 0,
})

const recentActivities = ref<Activity[]>([])

onMounted(async () => {
  try {
    const roadmaps = await apiService.getRoadmaps()
    stats.value.totalRoadmaps = roadmaps.length || 0
    stats.value.activeMilestones = roadmaps.reduce((acc: number, r: any) => acc + (r.milestones?.length || 0), 0)
    stats.value.completionRate = 65
  } catch (error) {
    console.error('Failed to load dashboard data:', error)
  }

  recentActivities.value = [
    {
      id: '1',
      title: 'New roadmap created',
      description: 'Q1 2024 Product Roadmap',
      timestamp: '2024-01-15 10:30',
    },
    {
      id: '2',
      title: 'Milestone updated',
      description: 'API Integration milestone progress updated',
      timestamp: '2024-01-14 15:20',
    },
  ]
})
</script>
