import {
  useReactTable,
  getCoreRowModel,
  getPaginationRowModel,
  flexRender,
  createColumnHelper
} from '@tanstack/react-table'
import type { Taskss } from './tasks.types'
import { Can } from '@/auth/Can'

type Props = {
  data: Taskss[]
  onEdit: (task: Taskss) => void
  onDelete: (id: number) => void
}

const columnHelper = createColumnHelper<Taskss>()

export const TasksTable = ({ data, onEdit, onDelete }: Props) => {
  const columns = [
    columnHelper.accessor('title', {
      header: 'Title'
    }),
    columnHelper.accessor('description', {
      header: 'Description'
    }),
    columnHelper.accessor('dueDate', {
      header: 'Due Date'
    }),
    columnHelper.accessor('priority', {
      header: 'Priority'
    }),
    columnHelper.accessor('status', {
      header: 'Status'
    }),
    columnHelper.accessor('assignedUser', {
      header: 'Assigned User'
    }),
    columnHelper.display({
      id: 'actions',
      header: 'Actions',
      cell: ({ row }) => (
        <div className="d-flex gap-2">
          <Can action='TASKS:UPDATE' record={{ salesRep: row.original.assignedUser }}>
            <button
            className="btn btn-sm btn-warning"
            onClick={() => onEdit(row.original)}
          >
            Edit
          </button>
          </Can>
          <Can action='TASKS:DELETE' record={{ salesRep: row.original.assignedUser }}>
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
    getCoreRowModel: getCoreRowModel(),
    getPaginationRowModel: getPaginationRowModel(),
    initialState: {
      pagination: {
        pageSize: 5,
      },
    },
  })

  return (
    <div className="table-responsive">
      <table className="table table-bordered table-hover align-middle">
        <thead className="table-light">
          {table.getHeaderGroups().map(headerGroup => (
            <tr key={headerGroup.id}>
              {headerGroup.headers.map(header => (
                <th key={header.id}>
                  {flexRender(
                    header.column.columnDef.header,
                    header.getContext()
                  )}
                </th>
              ))}
            </tr>
          ))}
        </thead>

        <tbody>
          {table.getPaginationRowModel().rows.map(row => (
            <tr key={row.id}>
              {row.getVisibleCells().map(cell => (
                <td key={cell.id}>
                  {flexRender(
                    cell.column.columnDef.cell,
                    cell.getContext()
                  )}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>

      {/* ✅ Centered Flex Pagination */}
      <div className="d-flex justify-content-center align-items-center gap-3 mt-3 flex-wrap">

        {/* Previous */}
        <button
          className="btn btn-sm btn-secondary"
          onClick={() => table.previousPage()}
          disabled={!table.getCanPreviousPage()}
        >
          Previous
        </button>

        {/* Page Info */}
        <span>
          Page{" "}
          <strong>
            {table.getState().pagination.pageIndex + 1} of{" "}
            {table.getPageCount()}
          </strong>
        </span>

        {/* Rows Dropdown */}
        <select
          className="form-select form-select-sm"
          style={{ width: '80px' }}
          value={table.getState().pagination.pageSize}
          onChange={e => table.setPageSize(Number(e.target.value))}
        >
          {[5, 10, 20, 50].map(size => (
            <option key={size} value={size}>
              {size}
            </option>
          ))}
        </select>

        {/* Next */}
        <button
          className="btn btn-sm btn-secondary"
          onClick={() => table.nextPage()}
          disabled={!table.getCanNextPage()}
        >
          Next
        </button>

      </div>
    </div>
  )
}
