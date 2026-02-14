import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { salesSchema } from './sales.schema'
import type { SalesFormData } from './sales.schema'
import type { Saless } from './sales.types'

type Props = {
  defaultValues?: Saless
  onSubmit: (data: SalesFormData) => void
  onClose: () => void
}

export const SalesForm = ({ defaultValues, onSubmit, onClose }: Props) => {
  const {
    register,
    handleSubmit,
    formState: { errors }
  } = useForm<SalesFormData>({
    resolver: zodResolver(salesSchema),
    defaultValues
  })

  return (
    <div className="modal d-block bg-dark bg-opacity-50">
      <div className="modal-dialog modal-lg modal-dialog-centered">
        <div className="modal-content p-4 rounded-4">
          <h4 className="mb-3">
            {defaultValues ? 'Update Sale' : 'Create Sale'}
          </h4>

          <form onSubmit={handleSubmit(onSubmit)}>
            <div className="row g-3">

              <div className="col-md-6">
                <label className="form-label">Customer Name</label>
                <input className="form-control" {...register('customerName')} />
                <small className="text-danger">{errors.customerName?.message}</small>
              </div>

              <div className="col-md-6">
                <label className="form-label">Sales Amount</label>
                <input
                  type="number"
                  className="form-control"
                  {...register('salesAmount', { valueAsNumber: true })}
                />
                <small className="text-danger">{errors.salesAmount?.message}</small>
              </div>

              <div className="col-md-6">
                <label className="form-label">Sale Date</label>
                <input
                  type="date"
                  className="form-control"
                  {...register('saleDate')}
                />
                <small className="text-danger">{errors.saleDate?.message}</small>
              </div>

              <div className="col-md-6">
                <label className="form-label">Payment Status</label>
                <select className="form-select" {...register('paymentStatus')}>
                  <option value="">Select</option>
                  <option value="Pending">Pending</option>
                  <option value="Paid">Paid</option>
                  <option value="Cancelled">Cancelled</option>
                </select>
                <small className="text-danger">{errors.paymentStatus?.message}</small>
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
