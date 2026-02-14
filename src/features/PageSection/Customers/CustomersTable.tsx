import {
  useReactTable,
  getCoreRowModel,
  getPaginationRowModel,
  flexRender,
  createColumnHelper,
} from '@tanstack/react-table'
import { useState } from 'react'
import type { Customers } from './customers.types'
import { PermissionGate } from '@/auth/PermissionGate'
import { Can } from '@/auth/Can'

type Props = {
  data: Customers[]
  onEdit: (row: Customers) => void
  onDelete: (id: number) => void
  onAdd?: () => void // Add button click handler
  userRole: 'admin' | 'manager' | 'sales' // user role
  columnsToShow?: (keyof Customers)[]
}

export const CustomersTable = ({
  data,
  onEdit,
  onDelete,
  onAdd,
  userRole,
  columnsToShow,
}: Props) => {
  const [pageSize, setPageSize] = useState(5)
  const [pageIndex, setPageIndex] = useState(0)

  const columnHelper = createColumnHelper<Customers>()

  const allColumns = [
    columnHelper.accessor('name', { header: 'Name' }),
    columnHelper.accessor('email', { header: 'Email' }),
    columnHelper.accessor('phone', { header: 'Phone' }),
    columnHelper.accessor('company', { header: 'Company' }),
    columnHelper.accessor('salesRep', { header: 'Sales Rep' }),
    columnHelper.display({
      id: 'actions',
      header: 'Actions',
      cell: ({ row }) => (
        <div className="d-flex gap-2 flex-wrap">
          <Can action='CUSTOMERS:UPDATE' record={{ salesRep: row.original.salesRep }}>
            <button
            className="btn btn-sm btn-warning"
            onClick={() => onEdit(row.original)}
          >
            Edit
          </button>
          </Can>
          <Can action='CUSTOMERS:DELETE' record={{ salesRep: row.original.salesRep }}>
            <button
            className="btn btn-sm btn-danger"
            onClick={() => onDelete(row.original.id)}
          >
            Delete
          </button>
          </Can>
          
        </div>
      ),
    }),
  ]

  const columns =
    columnsToShow && columnsToShow.length > 0
      ? allColumns
          .filter(
            (col) =>
              'accessorKey' in col &&
              columnsToShow.includes(col.accessorKey as keyof Customers)
          )
          .concat(allColumns.filter((col) => col.id === 'actions'))
      : allColumns

  const table = useReactTable({
    data,
    columns,
    pageCount: Math.ceil(data.length / pageSize),
    state: { pagination: { pageIndex, pageSize } },
    onPaginationChange: (updater) => {
      const newState =
        typeof updater === 'function' ? updater({ pageIndex, pageSize }) : updater
      setPageIndex(newState.pageIndex)
      setPageSize(newState.pageSize)
    },
    getCoreRowModel: getCoreRowModel(),
    getPaginationRowModel: getPaginationRowModel(),
  })

  return (
    <div className="table-responsive">

      {(userRole === 'admin' || userRole === 'sales') && onAdd && (
        <div className="mb-2 d-flex justify-content-end">
          <PermissionGate permission='CUSTOMERS:CREATE'>
            <button className="btn btn-primary btn-sm" onClick={onAdd}>
            Add Customer
          </button>
          </PermissionGate>
        </div>
      )}

      <div className="overflow-x-auto">
        <table className="table table-bordered table-hover align-middle text-truncate">
          <thead className="table-light">
            {table.getHeaderGroups().map((headerGroup) => (
              <tr key={headerGroup.id}>
                {headerGroup.headers.map((header) => (
                  <th key={header.id}>
                    {flexRender(header.column.columnDef.header, header.getContext())}
                  </th>
                ))}
              </tr>
            ))}
          </thead>
          <tbody>

            {table.getPaginationRowModel().rows.map((row) => (
              <tr key={row.id}>
                {row.getVisibleCells().map((cell) => (
                  <td key={cell.id} className="text-truncate" style={{ maxWidth: '150px' }}>
                    {flexRender(cell.column.columnDef.cell, cell.getContext())}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="d-flex flex-wrap justify-content-center align-items-center gap-2 mt-3">
        <div className="d-flex gap-1">
          <button
            className="btn btn-sm btn-secondary"
            onClick={() => table.previousPage()}
            disabled={!table.getCanPreviousPage()}
          >
            Previous
          </button>
        </div>

        <div className="d-flex align-items-center gap-2 flex-wrap">
          <span className="text-center">
            Page <strong>{table.getState().pagination.pageIndex + 1}</strong> of{' '}
            {table.getPageCount()}
          </span>

          <select
            className="form-select form-select-sm w-auto"
            value={table.getState().pagination.pageSize}
            onChange={(e) => table.setPageSize(Number(e.target.value))}
          >
            {[5, 10, 20].map((size) => (
              <option key={size} value={size}>
                Show {size}
              </option>
            ))}
          </select>
        </div>

        <div className="d-flex gap-1">
          <button
            className="btn btn-sm btn-secondary"
            onClick={() => table.nextPage()}
            disabled={!table.getCanNextPage()}
          >
            Next
          </button>
        </div>
      </div>
    </div>
  )
}

