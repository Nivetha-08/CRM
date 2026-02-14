
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { useApiFetch } from '../../../lib/useApiFetch'   
import type { Leadss } from './leads.types'
import { useSelector } from 'react-redux'
import type { RootState } from '@/app/store'

const BASE_URL = 'http://localhost:3001/leads'

export const useGetLeads = (
  page: number,
  limit: number,
  search: string,
  sortBy: string,
  order: 'asc' | 'desc'
) => {
  return useQuery({
    queryKey: ['leads', page, limit, search, sortBy, order],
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

export const useGetAllLeads = () => {
  const { apiFetch } = useApiFetch()
  const user = useSelector((state: RootState)=> state.auth.user)
  const canReadAll = user?.permissions.includes('LEADS:READ') || user?.permissions.includes('LEADS:*')
  const canReadOwn = user?.permissions.includes('LEADS:READ:OWN') 

  return useQuery({
    queryKey: ['leads'],   
    queryFn: () => {
      if(canReadAll){
        return  apiFetch<Leadss[]>(BASE_URL)
      }
      if(canReadOwn){
        return  apiFetch<Leadss[]>(`${BASE_URL}?assignedSalesRep=${user?.name}`)
      }
      return Promise.resolve([])
    },   
    placeholderData: []  
  })
}

export const useGetLeadsById = (id: number) => {
  const { apiFetch } = useApiFetch()

  return useQuery({
    queryKey: ['leads', id],
    queryFn: () => apiFetch<Leadss>(`${BASE_URL}/${id}`),
    enabled: !!id   
  })
}

export const useCreateLeads = () => {
  const queryClient = useQueryClient()
  const { apiFetch } = useApiFetch()

  return useMutation({
    mutationFn: (data: Omit<Leadss, 'id'>) =>
      apiFetch<Leadss>(BASE_URL, {
        method: 'POST',
        body: JSON.stringify(data)
      }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['leads'] })
    }
  })
}

export const useUpdateLeads = () => {
  const queryClient = useQueryClient()
  const { apiFetch } = useApiFetch()

  return useMutation({
    mutationFn: ({ id, data }: { id: number; data: Leadss }) =>
      apiFetch<Leadss>(`${BASE_URL}/${id}`, {
        method: 'PUT',
        body: JSON.stringify(data)
      }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['leads'] })
    }
  })
}

export const useDeleteLeads = () => {
  const queryClient = useQueryClient()
  const { apiFetch } = useApiFetch()

  return useMutation({
    mutationFn: (id: number) =>
      apiFetch<void>(`${BASE_URL}/${id}`, { method: 'DELETE' }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['leads'] })
    }
  })
}
