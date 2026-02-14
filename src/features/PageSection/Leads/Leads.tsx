import { useState } from 'react'
import {
  useGetAllLeads,
  useCreateLeads,
  useUpdateLeads,
  useDeleteLeads
} from './leads.api'

import { LeadsTable } from './LeadsTable'
import { LeadsForm } from './LeadsForm'
import type { Leadss } from './leads.types'
import type { LeadsFormData } from './leads.schema'
import { Can } from '@/auth/Can'

const Leads = () => {
  const { data = [], isLoading, isError } = useGetAllLeads()

  const createLead = useCreateLeads()
  const updateLead = useUpdateLeads()
  const deleteLead = useDeleteLeads()

  const [isOpen, setIsOpen] = useState(false)
  const [selectedLead, setSelectedLead] = useState<Leadss | null>(null)

  const handleCreate = () => {
    setSelectedLead(null)
    setIsOpen(true)
  }

  const handleEdit = (lead: Leadss) => {
    setSelectedLead(lead)
    setIsOpen(true)
  }

  const handleDelete = (id: number) => {
    if (confirm('Are you sure you want to delete this lead?')) {
      deleteLead.mutate(id)
    }
  }

  const handleSubmit = (formData: LeadsFormData) => {
    if (selectedLead) {
      updateLead.mutate({
        id: selectedLead.id,
        data: { ...selectedLead, ...formData }
      })
    } else {
      createLead.mutate(formData)
    }

    setIsOpen(false)
  }

  return (
    <div className="container-fluid py-4">

      <div className="d-flex justify-content-between align-items-center mb-4">
        <h3 className="fw-bold">Leads Management</h3>
        <Can action='LEADS:CREATE'>
          <button className="btn btn-primary" onClick={handleCreate}>
          + Add Lead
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
          Failed to load leads.
        </div>
      )}

      {!isLoading && !isError && (
        <LeadsTable
          data={data}
          onEdit={handleEdit}
          onDelete={handleDelete}
        />
      )}

      {isOpen && (
        <LeadsForm
          defaultValues={selectedLead ?? undefined}
          onSubmit={handleSubmit}
          onClose={() => setIsOpen(false)}
        />
      )}
    </div>
  )
}

export default Leads