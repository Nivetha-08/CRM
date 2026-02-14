import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { customersSchema, type CustomersFormValues } from './customers.schema'
import type { Customers } from './customers.types'
import { useEffect } from 'react'

type Props = {
  defaultValues?: Customers | null
  onSubmit: (data: CustomersFormValues) => void
  loading?: boolean
  onClose: () => void
  fieldsToShow?: (keyof Customers)[] 
}

export const CustomersForm = ({
  defaultValues,
  onSubmit,
  loading,
  onClose,
  fieldsToShow
}: Props) => {

  const { register, handleSubmit, reset, formState: { errors } } =
    useForm<CustomersFormValues>({
      resolver: zodResolver(customersSchema),
      defaultValues: defaultValues ?? undefined
    })

  useEffect(() => {
    if (defaultValues) reset(defaultValues)
  }, [defaultValues, reset])

  const showField = (field: keyof Customers) => {
    if (!fieldsToShow) return true
    return fieldsToShow.includes(field)
  }

  return (
    <div className="modal d-block bg-dark bg-opacity-50">
      <div className="modal-dialog modal-lg modal-dialog-centered">
        <div className="modal-content p-4">

          <h4 className="mb-3">{defaultValues ? 'Edit Customer' : 'Add Customer'}</h4>

          <form onSubmit={handleSubmit(onSubmit)}>
            <div className="row g-3">

              {showField('name') && (
                <div className="col-12 col-md-6">
                  <input {...register('name')} placeholder="Name" className="form-control" />
                  <small className="text-danger">{errors.name?.message}</small>
                </div>
              )}

              {showField('email') && (
                <div className="col-12 col-md-6">
                  <input {...register('email')} placeholder="Email" className="form-control" />
                  <small className="text-danger">{errors.email?.message}</small>
                </div>
              )}

              {showField('phone') && (
                <div className="col-12 col-md-6">
                  <input {...register('phone')} placeholder="Phone" className="form-control" />
                  <small className="text-danger">{errors.phone?.message}</small>
                </div>
              )}

              {showField('company') && (
                <div className="col-12 col-md-6">
                  <input {...register('company')} placeholder="Company" className="form-control" />
                  <small className="text-danger">{errors.company?.message}</small>
                </div>
              )}

              {showField('address') && (
                <div className="col-12">
                  <input {...register('address')} placeholder="Address" className="form-control" />
                  <small className="text-danger">{errors.address?.message}</small>
                </div>
              )}

              {showField('salesRep') && (
                <div className="col-12 col-md-6">
                  <input {...register('salesRep')} placeholder="Sales Rep" className="form-control" />
                  <small className="text-danger">{errors.salesRep?.message}</small>
                </div>
              )}

            </div>

            <div className="mt-4 d-flex justify-content-end gap-2">
              <button type="button" className="btn btn-secondary" onClick={onClose}>Cancel</button>
              <button type="submit" className="btn btn-primary" disabled={loading}>
                {loading ? 'Saving...' : 'Save'}
              </button>
            </div>
          </form>

        </div>
      </div>
    </div>
  )
}
