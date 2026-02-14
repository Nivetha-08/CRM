export const useApiFetch = () => {

  const apiFetch = async <T>(
    url: string,
    options?: RequestInit    
  ): Promise<T> => {

    const controller = new AbortController()

    const res = await fetch(url, {
      ...options,
      signal: controller.signal,
      headers: {
        'Content-Type': 'application/json',
        ...options?.headers
      }
    })

    if (!res.ok) {
      throw new Error('API Error')
    }

    return res.json()
  }

  return { apiFetch }
}