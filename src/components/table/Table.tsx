import { Fragment, useMemo, useRef } from 'react'
import type { ReactNode } from 'react'
import {
  flexRender,
  getCoreRowModel,
  getExpandedRowModel,
  getPaginationRowModel,
  getSortedRowModel,
  useReactTable,
} from '@tanstack/react-table'
import type { Column, ColumnDef, Row, RowData, TableOptions } from '@tanstack/react-table'
import type { SxProps } from '@mui/material'
import ArrowBackIcon from '@mui/icons-material/ArrowBack'
import ArrowForwardIcon from '@mui/icons-material/ArrowForward'
import KeyboardArrowDownIcon from '@mui/icons-material/KeyboardArrowDown'
import KeyboardArrowUpIcon from '@mui/icons-material/KeyboardArrowUp'
import {
  Box,
  Button,
  Checkbox,
  IconButton,
  Pagination,
  Table as MuiTable,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  TableSortLabel,
} from '@mui/material'

type TableProps<TData extends RowData> = Omit<
  TableOptions<TData>,
  'getCoreRowModel' | 'getSortedRowModel' | 'getPaginationRowModel' | 'getExpandedRowModel'
> & {
  enablePagination?: boolean
  enableRowActions?: boolean
  renderRowActionMenuItems?: (row: Row<TData>) => ReactNode
  enableRowExpand?: boolean
  renderRowExpandComponent?: (row: Row<TData>) => ReactNode
}

function getPinnedStyles<TData>(column: Column<TData>): SxProps {
  const isPinned = column.getIsPinned()
  if (!isPinned) return {}
  return {
    position: 'sticky',
    right: isPinned === 'right' ? column.getAfter('right') : undefined,
    left: isPinned === 'left' ? column.getStart('left') : undefined,
    zIndex: 1,
  }
}

export function Table<TData extends RowData>({
  enablePagination,
  enableRowActions,
  renderRowActionMenuItems,
  enableRowExpand,
  renderRowExpandComponent,
  ...props
}: TableProps<TData>) {
  const renderRowActionMenuItemsRef = useRef(renderRowActionMenuItems)
  const renderRowExpandComponentRef = useRef(renderRowExpandComponent)

  renderRowActionMenuItemsRef.current = renderRowActionMenuItems
  renderRowExpandComponentRef.current = renderRowExpandComponent

  const columnsWithActions = useMemo(() => {
    if (!enableRowActions && !enableRowExpand) return props.columns

    const actionsColumn: ColumnDef<TData> = {
      id: '_actions',
      cell: ({ row }) => (
        <Box sx={{ display: 'flex', gap: 1, justifyContent: 'flex-end' }}>
          {renderRowActionMenuItemsRef.current?.(row)}
          {enableRowExpand && (
            <IconButton size="small" onClick={row.getToggleExpandedHandler()}>
              {row.getIsExpanded() ? <KeyboardArrowDownIcon /> : <KeyboardArrowUpIcon />}
            </IconButton>
          )}
        </Box>
      ),
    }

    return [...props.columns, actionsColumn]
  }, [enableRowActions, enableRowExpand, props.columns])

  // eslint-disable-next-line react-hooks/incompatible-library
  const table = useReactTable({
    getCoreRowModel: getCoreRowModel(),
    getSortedRowModel: getSortedRowModel(),
    getPaginationRowModel: getPaginationRowModel(),
    getExpandedRowModel: getExpandedRowModel(),
    getRowCanExpand: () => true,
    manualSorting: true,
    manualPagination: true,
    initialState: {
      columnPinning: { right: ['_actions'] },
      ...props.initialState,
    },
    ...props,
    columns: columnsWithActions,
  })

  return (
    <>
      <TableContainer>
        <MuiTable sx={{ tableLayout: 'fixed' }}>
          {/* tableLayout: 'fixed' + colgroup */}
          <colgroup>
            {props.enableRowSelection === true && <col style={{ width: 48 }} />}
            {table.getHeaderGroups()[0]?.headers.map((header) => (
              <col key={header.id} style={{ width: header.column.getSize() }} />
            ))}
          </colgroup>
          <TableHead>
            {table.getHeaderGroups().map((headerGroup) => (
              <TableRow key={headerGroup.id}>
                {props.enableRowSelection === true && (
                  <TableCell padding="checkbox" align="center">
                    <Checkbox
                      size="small"
                      checked={table.getIsAllPageRowsSelected()}
                      indeterminate={
                        table.getIsSomePageRowsSelected() && !table.getIsAllPageRowsSelected()
                      }
                      onChange={table.getToggleAllPageRowsSelectedHandler()}
                    />
                  </TableCell>
                )}
                {headerGroup.headers.map((header) => (
                  <TableCell key={header.id} sx={getPinnedStyles(header.column)}>
                    {header.column.getCanSort() ? (
                      <TableSortLabel
                        active={!!header.column.getIsSorted()}
                        direction={header.column.getIsSorted() || 'asc'}
                        onClick={header.column.getToggleSortingHandler()}
                      >
                        {flexRender(header.column.columnDef.header, header.getContext())}
                      </TableSortLabel>
                    ) : (
                      flexRender(header.column.columnDef.header, header.getContext())
                    )}
                  </TableCell>
                ))}
              </TableRow>
            ))}
          </TableHead>
          <TableBody>
            {table.getRowModel().rows.map((row) => (
              <Fragment key={row.id}>
                <TableRow>
                  {props.enableRowSelection === true && (
                    <TableCell padding="checkbox" align="center">
                      <Checkbox
                        size="small"
                        checked={row.getIsSelected()}
                        disabled={!row.getCanSelect()}
                        onChange={row.getToggleSelectedHandler()}
                      />
                    </TableCell>
                  )}
                  {row.getVisibleCells().map((cell) => (
                    <TableCell key={cell.id} sx={getPinnedStyles(cell.column)}>
                      {flexRender(cell.column.columnDef.cell, cell.getContext())}
                    </TableCell>
                  ))}
                </TableRow>
                {enableRowExpand && row.getIsExpanded() && (
                  <TableRow>
                    <TableCell
                      colSpan={
                        row.getVisibleCells().length + (props.enableRowSelection === true ? 1 : 0)
                      }
                      sx={{ p: 0 }}
                    >
                      {renderRowExpandComponentRef.current?.(row)}
                    </TableCell>
                  </TableRow>
                )}
              </Fragment>
            ))}
          </TableBody>
        </MuiTable>
      </TableContainer>
      {enablePagination && (
        <Box
          sx={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            px: 1,
            py: 1.5,
          }}
        >
          <Button
            variant="outlined"
            startIcon={<ArrowBackIcon />}
            disabled={!table.getCanPreviousPage()}
            onClick={() => table.previousPage()}
          >
            Попередня
          </Button>
          <Pagination
            count={Math.ceil(table.getRowCount() / table.getState().pagination.pageSize)}
            page={table.getState().pagination.pageIndex + 1}
            onChange={(_, page) => table.setPageIndex(page - 1)}
            hidePrevButton
            hideNextButton
            siblingCount={0}
            boundaryCount={2}
          />
          <Button
            variant="outlined"
            endIcon={<ArrowForwardIcon />}
            disabled={!table.getCanNextPage()}
            onClick={() => table.nextPage()}
          >
            Наступна
          </Button>
        </Box>
      )}
    </>
  )
}
