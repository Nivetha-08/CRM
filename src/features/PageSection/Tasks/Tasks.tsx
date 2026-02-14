import { useState } from 'react'
import {
  useGetAllTasks,
  useCreateTasks,
  useUpdateTasks,
  useDeleteTasks
} from './tasks.api'

import { TasksTable } from './TasksTable'
import { TasksForm } from './TasksForm'
import type { Taskss } from './tasks.types'
import type { TasksFormData } from './tasks.schema'
import { Can } from '@/auth/Can'

const Tasks = () => {
  const { data = [], isLoading, isError } = useGetAllTasks()

  const createTask = useCreateTasks()
  const updateTask = useUpdateTasks()
  const deleteTask = useDeleteTasks()

  const [isOpen, setIsOpen] = useState(false)
  const [selectedTask, setSelectedTask] = useState<Taskss | null>(null)

  const handleCreate = () => {
    setSelectedTask(null)
    setIsOpen(true)
  }

  const handleEdit = (task: Taskss) => {
    setSelectedTask(task)
    setIsOpen(true)
  }

  const handleDelete = (id: number) => {
    if (confirm('Are you sure you want to delete this task?')) {
      deleteTask.mutate(id)
    }
  }

  const handleSubmit = (formData: TasksFormData) => {
    if (selectedTask) {
      updateTask.mutate({
        id: selectedTask.id,
        data: { ...selectedTask, ...formData }
      })
    } else {
      createTask.mutate(formData)
    }

    setIsOpen(false)
  }

  return (
    <div className="container-fluid py-4">

      <div className="d-flex justify-content-between align-items-center mb-4">
        <h3 className="fw-bold">Tasks Management</h3>
        <Can action='TASKS:CREATE'>
          <button className="btn btn-primary" onClick={handleCreate}>
          + Add Task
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
          Failed to load tasks.
        </div>
      )}

      {!isLoading && !isError && (
        <TasksTable
          data={data}
          onEdit={handleEdit}
          onDelete={handleDelete}
        />
      )}

      {isOpen && (
        <TasksForm
          defaultValues={selectedTask ?? undefined}
          onSubmit={handleSubmit}
          onClose={() => setIsOpen(false)}
        />
      )}
    </div>
  )
}
export default Tasks