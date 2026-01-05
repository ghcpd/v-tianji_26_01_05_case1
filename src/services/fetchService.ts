export const fetchService = {
  async getMilestones(roadmapId: string) {
    const response = await fetch(`/api/roadmaps/${roadmapId}/milestones`)
    if (!response.ok) {
      throw new Error('Failed to fetch milestones')
    }
    return response.json()
  },

  async createMilestone(roadmapId: string, data: any) {
    const response = await fetch(`/api/roadmaps/${roadmapId}/milestones`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(data),
    })
    if (!response.ok) {
      throw new Error('Failed to create milestone')
    }
    return response.json()
  },

  async updateMilestone(roadmapId: string, milestoneId: string, data: any) {
    const response = await fetch(`/api/roadmaps/${roadmapId}/milestones/${milestoneId}`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(data),
    })
    if (!response.ok) {
      throw new Error('Failed to update milestone')
    }
    return response.json()
  },
}
