import { ref } from 'vue'
import api from 'src/plugins/axios'
import { useRouter } from 'vue-router'
import type { User, LoginResponse } from 'src/types/auth'

const user = ref<User | null>(JSON.parse(localStorage.getItem('user') || 'null'))

export function useAuth() {
  const router = useRouter()
  const loading = ref(false)
  const errorMessage = ref('')

  async function login(email: string, password: string): Promise<void> {
    loading.value = true
    errorMessage.value = ''

    try {
      const { data } = await api.post<LoginResponse>('/login', {email, password})
      localStorage.setItem('token', data.token)
      localStorage.setItem('user', JSON.stringify(data.user))
      user.value = data.user
      router.push('/dashboard')
    } catch (err: any) {
      errorMessage.value = err.response?.data?.message || 'Login Gagal'
    } finally {
      loading.value = false
    }
  }

  async function logout(): Promise<void> {
    try {
      await api.post('/logout')
    } finally {
      localStorage.removeItem('token')
      localStorage.removeItem('user')
      user.value = null
      router.push('/login')
    }
  }

  return { user, loading, errorMessage, login, logout}
}