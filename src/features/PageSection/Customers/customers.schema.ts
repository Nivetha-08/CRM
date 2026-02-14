import { z } from 'zod'

export const customersSchema = z.object({
  name: z.string().min(3, 'Name must be at least 3 characters'),
  email: z.string().email('Invalid email'),
  phone: z.string().min(10, 'Phone must be at least 10 digits'),
  company: z.string().min(2, 'Company name required'),
  address: z.string().min(5, 'Address required'),
  salesRep: z.string().min(2, 'Sales rep required'),
})

export type CustomersFormValues = z.infer<typeof customersSchema>
