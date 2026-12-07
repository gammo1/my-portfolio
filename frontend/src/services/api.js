
const API_BASE_URL =
  import.meta.env.VITE_API_BASE_URL || "http://127.0.0.1:8000/api";
export async function getProjects() {
  const response = await fetch(`${API_BASE_URL}/projects/`)

  if (!response.ok) {
    throw new Error('Failed to fetch projects')
  }

  return response.json()
}

export async function getAchievements() {
  const response = await fetch(`${API_BASE_URL}/achievements/`)

  if (!response.ok) {
    throw new Error('Failed to fetch achievements')
  }

  return response.json()
}

export async function getResume() {
  const response = await fetch(`${API_BASE_URL}/resume/`)

  if (!response.ok) {
    throw new Error('Failed to fetch resume')
  }

  return response.json()
}
