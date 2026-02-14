import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { leadsSchema } from './leads.schema'
import type { LeadsFormData } from './leads.schema'
import type { Leadss } from './leads.types'

type Props = {
  defaultValues?: Leadss
  onSubmit: (data: LeadsFormData) => void
  onClose: () => void
}

export const LeadsForm = ({ defaultValues, onSubmit, onClose }: Props) => {
  const {
    register,
    handleSubmit,
    formState: { errors }
  } = useForm<LeadsFormData>({
    resolver: zodResolver(leadsSchema),
    defaultValues
  })

  return (
    <div className="modal d-block bg-dark bg-opacity-50">
      <div className="modal-dialog modal-lg modal-dialog-centered">
        <div className="modal-content p-4 rounded-4">
          <h4 className="mb-3">
            {defaultValues ? 'Update Lead' : 'Create Lead'}
          </h4>

          <form onSubmit={handleSubmit(onSubmit)}>
            <div className="row g-3">

              <div className="col-md-6">
                <label className="form-label">Lead Name</label>
                <input
                  className="form-control"
                  {...register('leadName')}
                />
                <small className="text-danger">{errors.leadName?.message}</small>
              </div>

              <div className="col-md-6">
                <label className="form-label">Contact Number</label>
                <input
                  className="form-control"
                  {...register('contactNumber')}
                />
                <small className="text-danger">{errors.contactNumber?.message}</small>
              </div>

              <div className="col-md-6">
                <label className="form-label">Email</label>
                <input
                  className="form-control"
                  {...register('email')}
                />
                <small className="text-danger">{errors.email?.message}</small>
              </div>

              <div className="col-md-6">
                <label className="form-label">Source</label>
                <input
                  className="form-control"
                  {...register('source')}
                />
                <small className="text-danger">{errors.source?.message}</small>
              </div>

              <div className="col-md-6">
                <label className="form-label">Status</label>
                <select className="form-select" {...register('status')}>
                  <option value="">Select</option>
                  <option value="New">New</option>
                  <option value="Contacted">Contacted</option>
                  <option value="Qualified">Qualified</option>
                  <option value="Closed">Closed</option>
                </select>
                <small className="text-danger">{errors.status?.message}</small>
              </div>

              <div className="col-md-6">
                <label className="form-label">Assigned Sales Rep</label>
                <input
                  className="form-control"
                  {...register('assignedSalesRep')}
                />
                <small className="text-danger">{errors.assignedSalesRep?.message}</small>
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
