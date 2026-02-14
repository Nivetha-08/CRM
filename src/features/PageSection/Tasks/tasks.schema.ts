import { z } from 'zod'

export const tasksSchema = z.object({
  title: z.string().min(3, 'Title must be at least 3 characters'),

  description: z.string().min(5, 'Description must be at least 5 characters'),

  dueDate: z.string().min(1, 'Due date is required'),

  priority: z.string().min(1, 'Priority is required'),

  status: z.string().min(1, 'Status is required'),

  assignedUser: z.string().min(2, 'Assigned user is required')
})

export type TasksFormData = z.infer<typeof tasksSchema>
