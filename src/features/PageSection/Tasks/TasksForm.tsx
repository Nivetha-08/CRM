import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { tasksSchema } from './tasks.schema'
import type { TasksFormData } from './tasks.schema'
import type { Taskss } from './tasks.types'

type Props = {
  defaultValues?: Taskss
  onSubmit: (data: TasksFormData) => void
  onClose: () => void
}

export const TasksForm = ({ defaultValues, onSubmit, onClose }: Props) => {
  const {
    register,
    handleSubmit,
    formState: { errors }
  } = useForm<TasksFormData>({
    resolver: zodResolver(tasksSchema),
    defaultValues
  })

  return (
    <div className="modal d-block bg-dark bg-opacity-50">
      <div className="modal-dialog modal-lg modal-dialog-centered">
        <div className="modal-content p-4 rounded-4">
          <h4 className="mb-3">
            {defaultValues ? 'Update Task' : 'Create Task'}
          </h4>

          <form onSubmit={handleSubmit(onSubmit)}>
            <div className="row g-3">

              <div className="col-md-6">
                <label className="form-label">Title</label>
                <input className="form-control" {...register('title')} />
                <small className="text-danger">{errors.title?.message}</small>
              </div>

              <div className="col-md-6">
                <label className="form-label">Due Date</label>
                <input
                  type="date"
                  className="form-control"
                  {...register('dueDate')}
                />
                <small className="text-danger">{errors.dueDate?.message}</small>
              </div>

              <div className="col-12">
                <label className="form-label">Description</label>
                <textarea
                  rows={3}
                  className="form-control"
                  {...register('description')}
                />
                <small className="text-danger">{errors.description?.message}</small>
              </div>

              <div className="col-md-6">
                <label className="form-label">Priority</label>
                <select className="form-select" {...register('priority')}>
                  <option value="">Select</option>
                  <option value="Low">Low</option>
                  <option value="Medium">Medium</option>
                  <option value="High">High</option>
                </select>
                <small className="text-danger">{errors.priority?.message}</small>
              </div>

              <div className="col-md-6">
                <label className="form-label">Status</label>
                <select className="form-select" {...register('status')}>
                  <option value="">Select</option>
                  <option value="Pending">Pending</option>
                  <option value="In Progress">In Progress</option>
                  <option value="Completed">Completed</option>
                </select>
                <small className="text-danger">{errors.status?.message}</small>
              </div>

              <div className="col-md-6">
                <label className="form-label">Assigned User</label>
                <input
                  className="form-control"
                  {...register('assignedUser')}
                />
                <small className="text-danger">{errors.assignedUser?.message}</small>
              </div>

            </div>

            <div className="d-flex justify-content-end gap-2 mt-4">
              <button type="button" className="btn btn-secondary" onClick={onClose}>
                Cancel
              </button>
              <button type="submit" className="btn btn-primary">
                {defaultValues ? 'Update' : 'Create'}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  )
}
