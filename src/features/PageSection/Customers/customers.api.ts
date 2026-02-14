import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { useApiFetch } from '../../../lib/useApiFetch'  
import type { Customers } from './customers.types'
import { useSelector } from 'react-redux'
import type { RootState } from '@/app/store'

const BASE_URL = 'http://localhost:3001/customers'

export const useGetCustomers = (
  page: number,
  limit: number,
  search: string,
  sortBy: string,
  order: 'asc' | 'desc'
) => {
  return useQuery({
    queryKey: ['customers', page, limit, search, sortBy, order],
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

export const useGetAllCustomers = () => {
  const { apiFetch } = useApiFetch()
   const user = useSelector((state: RootState)=> state.auth.user)
  const canReadAll = user?.permissions.includes('CUSTOMERS:READ') || user?.permissions.includes('CUSTOMERS:*')
  const canReadOwn = user?.permissions.includes('CUSTOMERS:READ:OWN') 

  return useQuery({
    queryKey: ['customers'],    
   queryFn: () => {
         if(canReadAll){
           return  apiFetch<Customers[]>(BASE_URL)
         }
         if(canReadOwn){
           return  apiFetch<Customers[]>(`${BASE_URL}?salesRep=${user?.name}`)
         }
         return Promise.resolve([])
       },   
    placeholderData: []   
  })
}

export const useGetCustomersById = (id: number) => {
  const { apiFetch } = useApiFetch()

  return useQuery({
    queryKey: ['customers', id],
    queryFn: () => apiFetch<Customers>(`${BASE_URL}/${id}`),
    enabled: !!id  
  })
}

export const useCreateCustomers = () => {
  const queryClient = useQueryClient()
  const { apiFetch } = useApiFetch()

  return useMutation({
    mutationFn: (data: Omit<Customers, 'id'>) =>
      apiFetch<Customers>(BASE_URL, {
        method: 'POST',
        body: JSON.stringify(data)
      }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['customers'] })
    }
  })
}

export const useUpdateCustomers = () => {
  const queryClient = useQueryClient()
  const { apiFetch } = useApiFetch()

  return useMutation({
    mutationFn: ({ id, data }: { id: number; data: Customers }) =>
      apiFetch<Customers>(`${BASE_URL}/${id}`, {
        method: 'PUT',
        body: JSON.stringify(data)
      }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['customers'] })
    }
  })
}

export const useDeleteCustomers = () => {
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
