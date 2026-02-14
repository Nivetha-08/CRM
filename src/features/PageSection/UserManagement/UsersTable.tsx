import {
  useReactTable,
  getCoreRowModel,
  flexRender,
  createColumnHelper
} from '@tanstack/react-table'
import type { Userss } from './users.types'
import { Can } from '@/auth/Can'

type Props = {
  data: Userss[]
  onEdit: (user: Userss) => void
  onDelete: (id: number) => void
}

const columnHelper = createColumnHelper<Userss>()

export const UsersTable = ({ data, onEdit, onDelete }: Props) => {
  const columns = [
    columnHelper.accessor('name', {
      header: 'Name'
    }),
    columnHelper.accessor('email', {
      header: 'Email'
    }),
    columnHelper.accessor('role', {
      header: 'Role'
    }),
    columnHelper.accessor('isActive', {
      header: 'Status',
      cell: ({ getValue }) =>
        getValue() ? (
          <span className="badge bg-success">Active</span>
        ) : (
          <span className="badge bg-danger">Inactive</span>
        )
    }),
    columnHelper.display({
      id: 'actions',
      header: 'Actions',
      cell: ({ row }) => (
        <div className="d-flex gap-2">
          <Can action='USERS:UPDATE'>
            <button
            className="btn btn-sm btn-warning"
            onClick={() => onEdit(row.original)}
          >
            Edit
          </button>
          </Can>
          <Can action='USERS:DELETE'>
            <button
            className="btn btn-sm btn-danger"
            onClick={() => onDelete(row.original.id)}
          >
            Delete
          </button>
          </Can>
          
        </div>
      )
    })
  ]

  const table = useReactTable({
    data,
    columns,
    getCoreRowModel: getCoreRowModel()
  })

  return (
    <div className="table-responsive">
      <table className="table table-bordered table-hover align-middle">
        <thead className="table-light">
          {table.getHeaderGroups().map(headerGroup => (
            <tr key={headerGroup.id}>
              {headerGroup.headers.map(header => (
                <th key={header.id}>
                  {flexRender(header.column.columnDef.header, header.getContext())}
                </th>
              ))}
            </tr>
          ))}
        </thead>

        <tbody>
          {table.getRowModel().rows.map(row => (
            <tr key={row.id}>
              {row.getVisibleCells().map(cell => (
                <td key={cell.id}>
                  {flexRender(cell.column.columnDef.cell, cell.getContext())}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
