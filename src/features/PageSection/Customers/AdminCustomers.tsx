import { useState } from 'react'
import {
  useGetAllCustomers,
  useCreateCustomers,
  useUpdateCustomers,
  useDeleteCustomers
} from './customers.api'

import { CustomersForm } from './CustomersForm'
import { CustomersTable } from './CustomersTable'
import type { CreateCustomer, Customers } from './customers.types'
import { Can } from '@/auth/Can'

 const AdminCustomers = () => {

  const { data = [] } = useGetAllCustomers()
  const createMutation = useCreateCustomers()
  const updateMutation = useUpdateCustomers()
  const deleteMutation = useDeleteCustomers()

  const [open, setOpen] = useState(false)
  const [selected, setSelected] = useState<Customers| null>(null)

  const handleCreate = (formData: CreateCustomer) => {
    createMutation.mutate(
      { ...formData, createdAt: new Date().toISOString() },
      { onSuccess: () => setOpen(false) }
    )
  }

  const handleUpdate = (formData: CreateCustomer) => {
    if (!selected) return
    updateMutation.mutate(
      { id: selected.id!, data: { ...selected, ...formData } },
      { onSuccess: () => setOpen(false) }
    )
  }

  const handleDelete = (id: number) => {
    if (confirm('Are you sure?')) {
      deleteMutation.mutate(id)
    }
  }

  return (
    <div className="container-fluid py-4">

      <div className="d-flex justify-content-between align-items-center mb-3">
        <h3>Customers</h3>

        <Can action='CUSTOMERS:CREATE'>
          <button
          className="btn btn-primary"
          onClick={() => {
            setSelected(null)
            setOpen(true)
          }}>
          Add Customer
        </button>
        </Can>
        
      </div>

      <CustomersTable
        data={data}
        onEdit={(row) => {
          setSelected(row)
          setOpen(true)
        }}
        onDelete={handleDelete}
        userRole="admin"
      />

      {open && (
        <CustomersForm
          defaultValues={selected}
          onSubmit={selected ? handleUpdate : handleCreate}
          loading={createMutation.isPending || updateMutation.isPending}
          onClose={() => setOpen(false)}
        />
      )}

    </div>
  )
}
export default AdminCustomers
