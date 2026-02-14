import { useEffect } from 'react'
import { useForm } from 'react-hook-form'
import { z } from 'zod'
import { zodResolver } from '@hookform/resolvers/zod'
import type { Userss } from './users.types'


const userSchema = z.object({
  name: z.string().min(2, 'Name is required'),
  email: z.string().email('Invalid email'),
  role: z.string().min(1, 'Role is required'),
  isActive: z.boolean()
})

type FormValues = z.infer<typeof userSchema>

type Props = {
  show: boolean
  handleClose: () => void
  onSubmit: (data: FormValues) => void
  defaultValues?: Userss
}

export const UsersForm = ({
  show,
  handleClose,
  onSubmit,
  defaultValues
}: Props) => {

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors }
  } = useForm<FormValues>({
    resolver: zodResolver(userSchema),
    defaultValues: {
      name: '',
      email: '',
      role: '',
      isActive: true
    }
  })

  useEffect(() => {
    if (defaultValues) {
      reset({
        name: defaultValues.name,
        email: defaultValues.email,
        role: defaultValues.role,
        isActive: defaultValues.isActive
      })
    } else {
      reset({
        name: '',
        email: '',
        role: '',
        isActive: true
      })
    }
  }, [defaultValues, reset])

  if (!show) return null

  return (
    <div className="modal d-block bg-dark bg-opacity-50">
      <div className="modal-dialog">
        <div className="modal-content p-4">

          <h5 className="mb-3">
            {defaultValues ? 'Edit User' : 'Add User'}
          </h5>

          <form onSubmit={handleSubmit(onSubmit)}>

            <div className="mb-3">
              <label className="form-label">Name</label>
              <input
                className="form-control"
                {...register('name')}
              />
              {errors.name && (
                <small className="text-danger">
                  {errors.name.message}
                </small>
              )}
            </div>

            <div className="mb-3">
              <label className="form-label">Email</label>
              <input
                className="form-control"
                {...register('email')}
              />
              {errors.email && (
                <small className="text-danger">
                  {errors.email.message}
                </small>
              )}
            </div>

            <div className="mb-3">
              <label className="form-label">Role</label>
              <select
                className="form-control"
                {...register('role')}
              >
                <option value="">Select Role</option>
                <option value="admin">Admin</option>
                <option value="manager">Manager</option>
                <option value="sales">Sales</option>
              </select>
              {errors.role && (
                <small className="text-danger">
                  {errors.role.message}
                </small>
              )}
            </div>

            <div className="form-check mb-3">
              <input
                type="checkbox"
                className="form-check-input"
                {...register('isActive')}
              />
              <label className="form-check-label">
                Active
              </label>
            </div>

            <div className="d-flex justify-content-end gap-2">
              <button
                type="button"
                className="btn btn-secondary"
                onClick={handleClose}
              >
                Cancel
              </button>

              <button
                type="submit"
                className="btn btn-primary"
              >
                Save
              </button>
            </div>

          </form>
        </div>
      </div>
    </div>
  )
}
