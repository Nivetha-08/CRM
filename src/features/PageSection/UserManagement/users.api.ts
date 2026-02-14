import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { useApiFetch } from '../../../lib/useApiFetch'   
import type { Userss } from './users.types'

const BASE_URL = 'http://localhost:3001/users'

export const useGetUsers = (
  page: number,
  limit: number,
  search: string,
  sortBy: string,
  order: 'asc' | 'desc'
) => {
  return useQuery({
    queryKey: ['users', page, limit, search, sortBy, order],
    queryFn: async () => {

      const res = await fetch(
        `${BASE_URL}?_page=${page}&_limit=${limit}&q=${search}&_sort=${sortBy}&_order=${order}`
      )

      if (!res.ok) throw new Error('Failed')

      return {
        userData: await res.json(),
        total: Number(res.headers.get('X-Total-Count'))
      }
    },
    placeholderData: (prev) => prev  
  })
  
}

export const useGetAllUsers = () => {
  const { apiFetch } = useApiFetch()

  return useQuery({
    queryKey: ['users'],    
    queryFn: () => apiFetch<Userss[]>(BASE_URL),    
    placeholderData: []   
  })
}

export const useGetUsersById = (id: number) => {
  const { apiFetch } = useApiFetch()

  return useQuery({
    queryKey: ['users', id],
    queryFn: () => apiFetch<Userss>(`${BASE_URL}/${id}`),
    enabled: !!id    
  })
}

export const useCreateUsers = () => {
  const queryClient = useQueryClient()
  const { apiFetch } = useApiFetch()

  return useMutation({
    mutationFn: (data: Omit<Userss, 'id'>) =>
      apiFetch<Userss>(BASE_URL, {
        method: 'POST',
        body: JSON.stringify(data)
      }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['users'] })
    }
  })
}

export const useUpdateUsers = () => {
  const queryClient = useQueryClient()
  const { apiFetch } = useApiFetch()

  return useMutation({
    mutationFn: ({ id, data }: { id: number; data: Userss }) =>
      apiFetch<Userss>(`${BASE_URL}/${id}`, {
        method: 'PUT',
        body: JSON.stringify(data)
      }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['users'] })
    }
  })
}

export const useDeleteUsers = () => {
  const queryClient = useQueryClient()
  const { apiFetch } = useApiFetch()

  return useMutation({
    mutationFn: (id: number) =>
      apiFetch<void>(`${BASE_URL}/${id}`, { method: 'DELETE' }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['customers'] })
    }
  })
}
