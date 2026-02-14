import { useState } from 'react'
import {
  useGetUsers,
  useCreateUsers,
  useUpdateUsers,
  useDeleteUsers
} from './users.api'
import type { Userss } from './users.types'
import { UsersTable } from './UsersTable'
import { UsersForm } from './UsersForm'
import { Can } from '@/auth/Can'

const Users = () => {

  const [page, setPage] = useState(1)
  const [limit] = useState(5)
  const [search, setSearch] = useState('')
  const [sortBy] = useState('name')
  const [order] = useState<'asc' | 'desc'>('asc')

  const [showModal, setShowModal] = useState(false)
  const [editingUser, setEditingUser] = useState<Userss | undefined>(undefined)

  const { data } = useGetUsers(page, limit, search, sortBy, order)
  const createUser = useCreateUsers()
  const updateUser = useUpdateUsers()
  const deleteUser = useDeleteUsers()

  const users = data?.userData || []
  const total = data?.total || 0
  const totalPages = Math.ceil(total / limit)

  const handleCreate = () => {
    setEditingUser(undefined)
    setShowModal(true)
  }

  const handleEdit = (user: Userss) => {
    setEditingUser(user)
    setShowModal(true)
  }

  const handleDelete = (id: number) => {
    deleteUser.mutate(id)
  }

  const handleSubmit = (formData: {
    name: string
    email: string
    role: string
    isActive: boolean
  }) => {
    if (editingUser) {
      updateUser.mutate({
        id: editingUser.id,
        data: {
          ...editingUser,
          ...formData,
          role:editingUser?.role
        }
      })
    } else {
      createUser.mutate({
        ...formData,
        clerkUserId: crypto.randomUUID(),
        createdAt: new Date().toISOString(),
        permissions: [],
        role:'sales'
      })
    }

    setShowModal(false)
  }

  return (
    <div className="container mt-4">

      <div className="d-flex justify-content-between mb-3">
        <h4>Users Management</h4>
        <Can action='USERS:CREATE'>
          <button className="btn btn-primary" onClick={handleCreate}>
          Add User
        </button>
        </Can>
      </div>

      <div className="mb-3">
        <input
          type="text"
          className="form-control"
          placeholder="Search users..."
          value={search}
          onChange={(e) => {
            setPage(1)
            setSearch(e.target.value)
          }}
        />
      </div>

      <UsersTable
        data={users}
        onEdit={handleEdit}
        onDelete={handleDelete}
      />

      <div className="d-flex justify-content-center mt-3 gap-2">
        <button
          className="btn btn-secondary"
          disabled={page === 1}
          onClick={() => setPage((prev) => prev - 1)}
        >
          Prev
        </button>

        <span className="align-self-center">
          Page {page} of {totalPages}
        </span>

        <button
          className="btn btn-secondary"
          disabled={page === totalPages}
          onClick={() => setPage((prev) => prev + 1)}
        >
          Next
        </button>
      </div>

      {showModal && (
        <UsersForm
          show={showModal}
          handleClose={() => setShowModal(false)}
          onSubmit={handleSubmit}
          defaultValues={editingUser}
        />
      )}
    </div>
  )
}
export default Users