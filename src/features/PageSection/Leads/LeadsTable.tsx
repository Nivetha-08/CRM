import {
  useReactTable,
  getCoreRowModel,
  getPaginationRowModel,
  flexRender,
  createColumnHelper
} from '@tanstack/react-table'
import type { Leadss } from './leads.types'
import { Can } from '@/auth/Can'

type Props = {
  data: Leadss[]
  onEdit: (lead: Leadss) => void
  onDelete: (id: number) => void
}

const columnHelper = createColumnHelper<Leadss>()

export const LeadsTable = ({ data, onEdit, onDelete }: Props) => {
  const columns = [
    columnHelper.accessor('leadName', { header: 'Lead Name' }),
    columnHelper.accessor('contactNumber', { header: 'Contact' }),
    columnHelper.accessor('email', { header: 'Email' }),
    columnHelper.accessor('source', { header: 'Source' }),
    columnHelper.accessor('status', { header: 'Status' }),
    columnHelper.accessor('assignedSalesRep', { header: 'Sales Rep' }),
    columnHelper.display({
      id: 'actions',
      header: 'Actions',
      cell: ({ row }) => (
        <div className="d-flex gap-2">
          <Can action='LEADS:UPDATE' record={{ salesRep: row.original.assignedSalesRep }}>
          <button
            className="btn btn-sm btn-warning"
            onClick={() => onEdit(row.original)}
          >
            Edit
          </button>
          </Can>
          <Can action='LEADS:DELETE' record={{ salesRep: row.original.assignedSalesRep }}>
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

      <div className="d-flex justify-content-center align-items-center gap-3 mt-3 flex-wrap">

        <button
          className="btn btn-sm btn-secondary"
          onClick={() => table.previousPage()}
          disabled={!table.getCanPreviousPage()}
        >
          Previous
        </button>

        <span>
          Page{" "}
          <strong>
            {table.getState().pagination.pageIndex + 1} of{" "}
            {table.getPageCount()}
          </strong>
        </span>

        <select
          className="form-select form-select-sm"
          style={{ width: '80px' }}
          value={table.getState().pagination.pageSize}
          onChange={e => {
            table.setPageSize(Number(e.target.value))
          }}
        >
          {[5, 10, 20, 50].map(size => (
            <option key={size} value={size}>
              {size}
            </option>
          ))}
        </select>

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

