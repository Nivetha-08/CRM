import { z } from 'zod'

export const salesSchema = z.object({
  customerName: z.string().min(3, 'Customer name must be at least 3 characters'),

  salesAmount: z
    .number({ invalid_type_error: 'Sales amount must be a number' })
    .positive('Sales amount must be positive'),

  saleDate: z.string().min(1, 'Sale date is required'),

  paymentStatus: z.string().min(1, 'Payment status is required'),

  assignedSalesRep: z.string().min(2, 'Sales rep is required')
})

export type SalesFormData = z.infer<typeof salesSchema>
