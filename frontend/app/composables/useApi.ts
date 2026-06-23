export const useApi = () => {
  const config = useRuntimeConfig()
  const baseURL = config.public.apiBase

  const getToken = () => {
    if (import.meta.client) {
      return localStorage.getItem('token')
    }
    return null
  }

  const apiFetch = async <T>(path: string, options: any = {}): Promise<T> => {
    const token = getToken()
    return await $fetch<T>(path, {
      baseURL,
      ...options,
      headers: {
        ...(options.headers || {}),
        ...(token ? { Authorization: `Bearer ${token}` } : {})
      }
    })
  }

  return { apiFetch }
}