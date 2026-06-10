import { useState } from 'react'
import { createColumnHelper } from '@tanstack/react-table'
import type { PaginationState, RowSelectionState, SortingState } from '@tanstack/react-table'
import { Box, IconButton, Tooltip, Paper, Typography, Divider } from '@mui/material'
import EditIcon from '@mui/icons-material/Edit'
import DeleteIcon from '@mui/icons-material/Delete'
import { Table } from './components/table'
import { TablePlayground } from './components/table-playground'
import { Layout } from './components/layout'

type Order = {
  order: string
  type: string
  contract: number
  status: string
  createdAt: string
  productType: 'Золото' | 'Срібло' | 'Мідь'
  amount: number
}

const columnHelper = createColumnHelper<Order>()

const columns = [
  columnHelper.accessor('order', { header: 'Замовлення' }),
  columnHelper.accessor('type', { header: 'Тип' }),
  columnHelper.accessor('contract', { header: 'Договір' }),
  columnHelper.accessor('status', { header: 'Статус замовлення' }),
  columnHelper.accessor('createdAt', { header: 'Дата створення', enableSorting: true }),
  columnHelper.accessor('productType', { header: 'Тип продукції' }),
  columnHelper.accessor('amount', { header: 'Сума', enableSorting: true }),
]

const data: Order[] = [
  {
    order: 'ЗМ-001вифіоивофіров',
    type: 'Купівля',
    contract: 123456,
    status: 'В обробці',
    createdAt: '2024-01-15',
    productType: 'Золото',
    amount: 85000,
  },
  {
    order: 'ЗМ-002',
    type: 'Продаж',
    contract: 234567,
    status: 'Виконано',
    createdAt: '2024-02-03',
    productType: 'Срібло',
    amount: 12400,
  },
  {
    order: 'ЗМ-003',
    type: 'Купівля',
    contract: 345678,
    status: 'Скасовано',
    createdAt: '2024-03-22',
    productType: 'Мідь',
    amount: 3200,
  },
  {
    order: 'ЗМ-004',
    type: 'Обмін',
    contract: 456789,
    status: 'Очікує підпису',
    createdAt: '2024-04-10',
    productType: 'Золото',
    amount: 210000,
  },
  {
    order: 'ЗМ-005',
    type: 'Продаж',
    contract: 567890,
    status: 'В обробці',
    createdAt: '2024-05-07',
    productType: 'Срібло',
    amount: 8750,
  },
  {
    order: 'ЗМ-006',
    type: 'Купівля',
    contract: 678901,
    status: 'Виконано',
    createdAt: '2024-06-01',
    productType: 'Золото',
    amount: 145000,
  },
  {
    order: 'ЗМ-007',
    type: 'Обмін',
    contract: 789012,
    status: 'Скасовано',
    createdAt: '2024-06-14',
    productType: 'Мідь',
    amount: 5600,
  },
  {
    order: 'ЗМ-008',
    type: 'Продаж',
    contract: 890123,
    status: 'Очікує підпису',
    createdAt: '2024-07-03',
    productType: 'Срібло',
    amount: 22300,
  },
  {
    order: 'ЗМ-009',
    type: 'Купівля',
    contract: 901234,
    status: 'В обробці',
    createdAt: '2024-07-19',
    productType: 'Золото',
    amount: 310000,
  },
  {
    order: 'ЗМ-010',
    type: 'Продаж',
    contract: 112345,
    status: 'Виконано',
    createdAt: '2024-08-05',
    productType: 'Мідь',
    amount: 4100,
  },
  {
    order: 'ЗМ-011',
    type: 'Купівля',
    contract: 223456,
    status: 'В обробці',
    createdAt: '2024-08-22',
    productType: 'Срібло',
    amount: 18900,
  },
  {
    order: 'ЗМ-012',
    type: 'Обмін',
    contract: 334567,
    status: 'Виконано',
    createdAt: '2024-09-10',
    productType: 'Золото',
    amount: 97000,
  },
  {
    order: 'ЗМ-013',
    type: 'Продаж',
    contract: 445678,
    status: 'Скасовано',
    createdAt: '2024-09-28',
    productType: 'Мідь',
    amount: 2800,
  },
  {
    order: 'ЗМ-014',
    type: 'Купівля',
    contract: 556789,
    status: 'Очікує підпису',
    createdAt: '2024-10-15',
    productType: 'Срібло',
    amount: 34500,
  },
  {
    order: 'ЗМ-015',
    type: 'Продаж',
    contract: 667890,
    status: 'Виконано',
    createdAt: '2024-11-02',
    productType: 'Золото',
    amount: 178000,
  },
  {
    order: 'ЗМ-016',
    type: 'Купівля',
    contract: 778901,
    status: 'В обробці',
    createdAt: '2024-11-20',
    productType: 'Мідь',
    amount: 6700,
  },
  {
    order: 'ЗМ-017',
    type: 'Обмін',
    contract: 889012,
    status: 'Скасовано',
    createdAt: '2024-12-08',
    productType: 'Срібло',
    amount: 11200,
  },
  {
    order: 'ЗМ-018',
    type: 'Продаж',
    contract: 990123,
    status: 'Очікує підпису',
    createdAt: '2024-12-25',
    productType: 'Золото',
    amount: 260000,
  },
  {
    order: 'ЗМ-019',
    type: 'Купівля',
    contract: 101234,
    status: 'Виконано',
    createdAt: '2025-01-13',
    productType: 'Мідь',
    amount: 9300,
  },
  {
    order: 'ЗМ-020',
    type: 'Продаж',
    contract: 202345,
    status: 'В обробці',
    createdAt: '2025-02-01',
    productType: 'Срібло',
    amount: 47600,
  },
]

export const App = () => {
  const [sorting, setSorting] = useState<SortingState>([])
  const [pagination, setPagination] = useState<PaginationState>({ pageIndex: 0, pageSize: 10 })
  const [rowSelection, setRowSelection] = useState<RowSelectionState>({})

  // sorting + pagination + rowSelection → передаються в URL/query params або API запит

  console.log(JSON.stringify({ sorting, pagination, rowSelection }, null, 2))

  return (
    <Layout title="My App">
      <Paper>
        <TablePlayground />
      </Paper>
      <Divider sx={{ py: 3 }} />
      <Paper>
        <Table
          data={data}
          columns={columns}
          enablePagination
          enableRowSelection
          enableRowActions
          enableRowExpand
          manualSorting={false}
          manualPagination={false}
          renderRowExpandComponent={(row) => (
            <Box sx={{ display: 'flex', gap: 4, p: 2, bgcolor: 'grey.50' }}>
              <Box>
                <Typography variant="caption" color="text.secondary">
                  Замовлення
                </Typography>
                <Typography variant="body2">{row.original.order}</Typography>
              </Box>
              <Box>
                <Typography variant="caption" color="text.secondary">
                  Договір
                </Typography>
                <Typography variant="body2">{row.original.contract}</Typography>
              </Box>
              <Box>
                <Typography variant="caption" color="text.secondary">
                  Тип продукції
                </Typography>
                <Typography variant="body2">{row.original.productType}</Typography>
              </Box>
              <Box>
                <Typography variant="caption" color="text.secondary">
                  Сума
                </Typography>
                <Typography variant="body2">
                  {row.original.amount.toLocaleString('uk-UA')} ₴
                </Typography>
              </Box>
              <Box>
                <Typography variant="caption" color="text.secondary">
                  Статус
                </Typography>
                <Typography variant="body2">{row.original.status}</Typography>
              </Box>
            </Box>
          )}
          renderRowActionMenuItems={(row) => (
            <>
              <Tooltip title="Редагувати">
                <IconButton size="small" onClick={() => console.log('edit', row.original)}>
                  <EditIcon fontSize="small" />
                </IconButton>
              </Tooltip>
              <Tooltip title="Видалити">
                <IconButton
                  size="small"
                  color="error"
                  onClick={() => console.log('delete', row.original)}
                >
                  <DeleteIcon fontSize="small" />
                </IconButton>
              </Tooltip>
            </>
          )}
          rowCount={100}
          getRowId={(row) => row.order}
          state={{ sorting, pagination, rowSelection }}
          onSortingChange={setSorting}
          onPaginationChange={setPagination}
          onRowSelectionChange={setRowSelection}
        />
      </Paper>
    </Layout>
  )
}
