
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { useApiFetch } from '../../../lib/useApiFetch' 
import type { Taskss } from './tasks.types'
import { useSelector } from 'react-redux'
import type { RootState } from '@/app/store'

const BASE_URL = 'http://localhost:3001/tasks'

export const useGetTasks = (
  page: number,
  limit: number,
  search: string,
  sortBy: string,
  order: 'asc' | 'desc'
) => {
  return useQuery({
    queryKey: ['tasks', page, limit, search, sortBy, order],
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

export const useGetAllTasks = () => {
  const { apiFetch } = useApiFetch()
  const user = useSelector((state: RootState)=> state.auth.user)
  const canReadAll = user?.permissions.includes('TASKS:READ') || user?.permissions.includes('TASKS:*')
  const canReadOwn = user?.permissions.includes('TASKS:READ:OWN') 

  return useQuery({
    queryKey: ['tasks'],   
    queryFn: () => {
          if(canReadAll){
            return  apiFetch<Taskss[]>(BASE_URL)
          }
          if(canReadOwn){
            return  apiFetch<Taskss[]>(`${BASE_URL}?assignedUser=${user?.name}`)
          }
          return Promise.resolve([])
        },   
    placeholderData: []   
  })
}

export const useGetTasksById = (id: number) => {
  const { apiFetch } = useApiFetch()

  return useQuery({
    queryKey: ['tasks', id],
    queryFn: () => apiFetch<Taskss>(`${BASE_URL}/${id}`),
    enabled: !!id  
  })
}

export const useCreateTasks = () => {
  const queryClient = useQueryClient()
  const { apiFetch } = useApiFetch()

  return useMutation({
    mutationFn: (data: Omit<Taskss, 'id'>) =>
      apiFetch<Taskss>(BASE_URL, {
        method: 'POST',
        body: JSON.stringify(data)
      }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['tasks'] })
    }
  })
}

export const useUpdateTasks = () => {
  const queryClient = useQueryClient()
  const { apiFetch } = useApiFetch()

  return useMutation({
    mutationFn: ({ id, data }: { id: number; data: Taskss }) =>
      apiFetch<Taskss>(`${BASE_URL}/${id}`, {
        method: 'PUT',
        body: JSON.stringify(data)
      }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['tasks'] })
    }
  })
}

export const useDeleteTasks = () => {
  const queryClient = useQueryClient()
  const { apiFetch } = useApiFetch()

  return useMutation({
    mutationFn: (id: number) =>
      apiFetch<void>(`${BASE_URL}/${id}`, { method: 'DELETE' }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['tasks'] })
    }
  })
}
