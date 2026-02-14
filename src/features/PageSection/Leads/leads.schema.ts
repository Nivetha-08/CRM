import { z } from 'zod'

export const leadsSchema = z.object({
  leadName: z.string().min(3, 'Lead name must be at least 3 characters'),
  contactNumber: z
    .string()
    .min(10, 'Contact number must be 10 digits')
    .max(15, 'Too long'),
  email: z.string().email('Invalid email'),
  source: z.string().min(2, 'Source is required'),
  status: z.string().min(2, 'Status is required'),
  assignedSalesRep: z.string().min(2, 'Sales Rep is required')
})

export type LeadsFormData = z.infer<typeof leadsSchema>
