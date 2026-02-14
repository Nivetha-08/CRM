import { z } from 'zod'

export const usersSchema = z.object({
  name: z.string().min(3, 'Name must be at least 3 characters'),

  email: z.string().email('Invalid email'),

  role: z.string().min(1, 'Role is required'),

  isActive: z.boolean()
})

export type UsersFormData = z.infer<typeof usersSchema>
