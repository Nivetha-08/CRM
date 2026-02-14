import {
  useReactTable,
  getCoreRowModel,
  getPaginationRowModel,
  flexRender,
  createColumnHelper
} from '@tanstack/react-table'
import type { Saless } from './sales.types'
import { Can } from '@/auth/Can'

type Props = {
  data: Saless[]
  onEdit: (sale: Saless) => void
  onDelete: (id: number) => void
}

const columnHelper = createColumnHelper<Saless>()

export const SalesTable = ({ data, onEdit, onDelete }: Props) => {
  const columns = [
    columnHelper.accessor('customerName', {
      header: 'Customer'
    }),
    columnHelper.accessor('salesAmount', {
      header: 'Amount'
    }),
    columnHelper.accessor('saleDate', {
      header: 'Date'
    }),
    columnHelper.accessor('paymentStatus', {
      header: 'Payment'
    }),
    columnHelper.accessor('assignedSalesRep', {
      header: 'Sales Rep'
    }),
    columnHelper.display({
      id: 'actions',
      header: 'Actions',
      cell: ({ row }) => (
        <div className="d-flex gap-2">
          <Can action='SALES:UPDATE' record={{ salesRep: row.original.assignedSalesRep }}>
              <button
            className="btn btn-sm btn-warning"
            onClick={() => onEdit(row.original)}
          >
            Edit
          </button>
          </Can>
          
          <Can action='SALES:DELETE' record={{ salesRep: row.original.assignedSalesRep }}>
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
