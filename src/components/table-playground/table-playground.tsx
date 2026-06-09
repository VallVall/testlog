import { Fragment } from 'react'
import {
  createColumnHelper,
  flexRender,
  getCoreRowModel,
  getExpandedRowModel,
  getGroupedRowModel,
  getSortedRowModel,
  useReactTable,
} from '@tanstack/react-table'
import {
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  TableSortLabel,
  Paper,
  IconButton,
  Typography,
  Chip,
  Box,
} from '@mui/material'
import KeyboardArrowDownIcon from '@mui/icons-material/KeyboardArrowDown'
import KeyboardArrowRightIcon from '@mui/icons-material/KeyboardArrowRight'
import KeyboardArrowUpIcon from '@mui/icons-material/KeyboardArrowUp'

type Employee = {
  department: string
  name: string
  role: string
  salary: number
  status: 'active' | 'inactive'
  email: string
  location: string
  startDate: string
}

const data: Employee[] = [
  {
    department: 'Engineering',
    name: 'Alice Johnson',
    role: 'Frontend Dev',
    salary: 95000,
    status: 'active',
    email: 'alice@company.com',
    location: 'New York',
    startDate: '2021-03-15',
  },
  {
    department: 'Engineering',
    name: 'Bob Smith',
    role: 'Backend Dev',
    salary: 105000,
    status: 'active',
    email: 'bob@company.com',
    location: 'San Francisco',
    startDate: '2020-07-01',
  },
  {
    department: 'Engineering',
    name: 'Carol White',
    role: 'DevOps',
    salary: 98000,
    status: 'inactive',
    email: 'carol@company.com',
    location: 'Austin',
    startDate: '2019-11-20',
  },
  {
    department: 'Design',
    name: 'David Brown',
    role: 'UI Designer',
    salary: 85000,
    status: 'active',
    email: 'david@company.com',
    location: 'Chicago',
    startDate: '2022-01-10',
  },
  {
    department: 'Design',
    name: 'Eva Martinez',
    role: 'UX Researcher',
    salary: 88000,
    status: 'active',
    email: 'eva@company.com',
    location: 'Miami',
    startDate: '2021-08-05',
  },
  {
    department: 'Marketing',
    name: 'Frank Lee',
    role: 'SEO Specialist',
    salary: 72000,
    status: 'active',
    email: 'frank@company.com',
    location: 'Seattle',
    startDate: '2023-02-14',
  },
  {
    department: 'Marketing',
    name: 'Grace Kim',
    role: 'Content Writer',
    salary: 68000,
    status: 'inactive',
    email: 'grace@company.com',
    location: 'Boston',
    startDate: '2022-09-01',
  },
  {
    department: 'Marketing',
    name: 'Henry Chen',
    role: 'Growth Manager',
    salary: 91000,
    status: 'active',
    email: 'henry@company.com',
    location: 'Denver',
    startDate: '2020-04-22',
  },
  {
    department: 'HR',
    name: 'Irene Lopez',
    role: 'HR Manager',
    salary: 79000,
    status: 'active',
    email: 'irene@company.com',
    location: 'Phoenix',
    startDate: '2018-06-30',
  },
  {
    department: 'HR',
    name: 'James Wilson',
    role: 'Recruiter',
    salary: 65000,
    status: 'active',
    email: 'james@company.com',
    location: 'Atlanta',
    startDate: '2023-05-17',
  },
]

const columnHelper = createColumnHelper<Employee>()

const columns = [
  columnHelper.accessor('department', {
    header: 'Department',
    cell: (info) => info.getValue(),
  }),
  columnHelper.accessor('name', {
    header: 'Name',
  }),
  columnHelper.accessor('role', {
    header: 'Role',
  }),
  columnHelper.accessor('salary', {
    header: 'Salary',
    cell: (info) => `$${info.getValue().toLocaleString()}`,
  }),
  columnHelper.accessor('status', {
    header: 'Status',
    cell: (info) => (
      <Chip
        label={info.getValue()}
        size="small"
        color={info.getValue() === 'active' ? 'success' : 'default'}
      />
    ),
  }),
]

const TOTAL_COLS = columns.length + 1

const initialGroupExpanded = Object.fromEntries(
  [...new Set(data.map((d) => d.department))].map((dept) => [`department:${dept}`, true]),
)

export const TablePlayground = () => {
  'use no memo'

  const table = useReactTable({
    data,
    columns,
    initialState: {
      grouping: ['department'],
      expanded: initialGroupExpanded,
    },
    getRowCanExpand: () => true,
    getCoreRowModel: getCoreRowModel(),
    getGroupedRowModel: getGroupedRowModel(),
    getSortedRowModel: getSortedRowModel(),
    getExpandedRowModel: getExpandedRowModel(),
  })

  return (
    <TableContainer component={Paper} sx={{ maxWidth: 900, mx: 'auto', mt: 4 }}>
      <Typography variant="h6" sx={{ p: 2, borderBottom: '1px solid', borderColor: 'divider' }}>
        Employees by Department
      </Typography>
      <Table size="small">
        <TableHead>
          {table.getHeaderGroups().map((headerGroup) => (
            <TableRow key={headerGroup.id} sx={{ backgroundColor: 'grey.100' }}>
              {headerGroup.headers.map((header) => (
                <TableCell key={header.id} sx={{ fontWeight: 700 }}>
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
              <TableCell />
            </TableRow>
          ))}
        </TableHead>
        <TableBody>
          {table.getRowModel().rows.map((row) => {
            if (row.getIsGrouped()) {
              const groupValue = row.getValue<string>('department')
              return (
                <TableRow
                  key={row.id}
                  sx={{ backgroundColor: 'primary.50', cursor: 'pointer' }}
                  onClick={row.getToggleExpandedHandler()}
                >
                  <TableCell colSpan={TOTAL_COLS} sx={{ fontWeight: 600, py: 1 }}>
                    <Box
                      sx={{
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                      }}
                    >
                      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                        {groupValue}
                        <Chip label={`${row.subRows.length} employees`} size="small" />
                      </Box>
                      <IconButton size="small">
                        {row.getIsExpanded() ? (
                          <KeyboardArrowDownIcon fontSize="small" />
                        ) : (
                          <KeyboardArrowRightIcon fontSize="small" />
                        )}
                      </IconButton>
                    </Box>
                  </TableCell>
                </TableRow>
              )
            }

            return (
              <Fragment key={row.id}>
                <TableRow sx={{ '& .MuiTableCell-root': { backgroundColor: 'grey.50' } }}>
                  {row.getVisibleCells().map((cell) => (
                    <TableCell key={cell.id}>
                      {flexRender(cell.column.columnDef.cell, cell.getContext())}
                    </TableCell>
                  ))}
                  <TableCell align="right">
                    <IconButton size="small" onClick={row.getToggleExpandedHandler()}>
                      {row.getIsExpanded() ? (
                        <KeyboardArrowUpIcon fontSize="small" />
                      ) : (
                        <KeyboardArrowDownIcon fontSize="small" />
                      )}
                    </IconButton>
                  </TableCell>
                </TableRow>
                {row.getIsExpanded() && (
                  <TableRow>
                    <TableCell colSpan={TOTAL_COLS} sx={{ p: 0 }}>
                      <Box sx={{ display: 'flex', gap: 4, p: 1.5 }}>
                        <Box>
                          <Typography variant="caption" color="text.secondary">
                            Email
                          </Typography>
                          <Typography variant="body2">{row.original.email}</Typography>
                        </Box>
                        <Box>
                          <Typography variant="caption" color="text.secondary">
                            Location
                          </Typography>
                          <Typography variant="body2">{row.original.location}</Typography>
                        </Box>
                        <Box>
                          <Typography variant="caption" color="text.secondary">
                            Start Date
                          </Typography>
                          <Typography variant="body2">{row.original.startDate}</Typography>
                        </Box>
                      </Box>
                    </TableCell>
                  </TableRow>
                )}
              </Fragment>
            )
          })}
        </TableBody>
      </Table>
    </TableContainer>
  )
}
