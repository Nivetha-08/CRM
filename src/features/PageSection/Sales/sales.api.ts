
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { useApiFetch } from '../../../lib/useApiFetch'   // server state crud logic
import type { Saless } from './sales.types'
import { useSelector } from 'react-redux'
import type { RootState } from '@/app/store'

const BASE_URL = 'http://localhost:3001/sales'

export const useGetSales = (
  page: number,
  limit: number,
  search: string,
  sortBy: string,
  order: 'asc' | 'desc'
) => {
  return useQuery({
    queryKey: ['sales', page, limit, search, sortBy, order],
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

export const useGetAllSales = () => {
  const { apiFetch } = useApiFetch()
  const user = useSelector((state: RootState)=> state.auth.user)
  const canReadAll = user?.permissions.includes('LEADS:READ') || user?.permissions.includes('LEADS:*')
  const canReadOwn = user?.permissions.includes('LEADS:READ:OWN') 

  return useQuery({
    queryKey: ['sales'],    
    queryFn: () => {
          if(canReadAll){
            return  apiFetch<Saless[]>(BASE_URL)
          }
          if(canReadOwn){
            return  apiFetch<Saless[]>(`${BASE_URL}?assignedSalesRep=${user?.name}`)
          }
          return Promise.resolve([])
        },    
    placeholderData: []   
  })
}

export const useGetSalesById = (id: number) => {
  const { apiFetch } = useApiFetch()

  return useQuery({
    queryKey: ['sales', id],
    queryFn: () => apiFetch<Saless>(`${BASE_URL}/${id}`),
    enabled: !!id   
  })
}

export const useCreateSales = () => {
  const queryClient = useQueryClient()
  const { apiFetch } = useApiFetch()

  return useMutation({
    mutationFn: (data: Omit<Saless, 'id'>) =>
      apiFetch<Saless>(BASE_URL, {
        method: 'POST',
        body: JSON.stringify(data)
      }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['sales'] })
    }
  })
}

export const useUpdateSales = () => {
  const queryClient = useQueryClient()
  const { apiFetch } = useApiFetch()

  return useMutation({
    mutationFn: ({ id, data }: { id: number; data: Saless }) =>
      apiFetch<Saless>(`${BASE_URL}/${id}`, {
        method: 'PUT',
        body: JSON.stringify(data)
      }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['sales'] })
    }
  })
}

export const useDeleteSales = () => {
  const queryClient = useQueryClient()
  const { apiFetch } = useApiFetch()

  return useMutation({
    mutationFn: (id: number) =>
      apiFetch<void>(`${BASE_URL}/${id}`, { method: 'DELETE' }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['sales'] })
    }
  })
}
