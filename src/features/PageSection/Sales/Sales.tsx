import { useState } from 'react'
import {
  useGetAllSales,
  useCreateSales,
  useUpdateSales,
  useDeleteSales
} from './sales.api'

import { SalesTable } from './SalesTable'
import { SalesForm } from './SalesForm'
import type { Saless } from './sales.types'
import type { SalesFormData } from './sales.schema'
import { Can } from '@/auth/Can'

const Sales = () => {
  const { data = [], isLoading, isError } = useGetAllSales()

  const createSale = useCreateSales()
  const updateSale = useUpdateSales()
  const deleteSale = useDeleteSales()

  const [isOpen, setIsOpen] = useState(false)
  const [selectedSale, setSelectedSale] = useState<Saless | null>(null)

  const handleCreate = () => {
    setSelectedSale(null)
    setIsOpen(true)
  }

  const handleEdit = (sale: Saless) => {
    setSelectedSale(sale)
    setIsOpen(true)
  }

  const handleDelete = (id: number) => {
    if (confirm('Are you sure to delete this sale?')) {
      deleteSale.mutate(id)
    }
  }

  const handleSubmit = (formData: SalesFormData) => {
    if (selectedSale) {
      updateSale.mutate({
        id: selectedSale.id,
        data: { ...selectedSale, ...formData }
      })
    } else {
      createSale.mutate(formData)
    }

    setIsOpen(false)
  }

  return (
    <div className="container-fluid py-4">

      <div className="d-flex justify-content-between align-items-center mb-4">
        <h3 className="fw-bold">Sales Management</h3>
        <Can action='SALES:CREATE'>
          <button className="btn btn-primary" onClick={handleCreate}>
          + Add Sale
        </button>
        </Can>
      </div>

      {isLoading && (
        <div className="text-center py-5">
          <div className="spinner-border text-primary" />
        </div>
      )}

      {isError && (
        <div className="alert alert-danger">
          Failed to load sales.
        </div>
      )}

      {!isLoading && !isError && (
        <SalesTable
          data={data}
          onEdit={handleEdit}
          onDelete={handleDelete}
        />
      )}

      {isOpen && (
        <SalesForm
          defaultValues={selectedSale ?? undefined}
          onSubmit={handleSubmit}
          onClose={() => setIsOpen(false)}
        />
      )}
    </div>
  )
}
export default Sales