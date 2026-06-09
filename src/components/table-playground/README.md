# TablePlayground — документація

Таблиця на базі **TanStack Table v8** + **MUI v7** з групуванням рядків, розгортанням деталей і сортуванням.

---

## Стек і залежності

| Бібліотека | Роль |
|---|---|
| `@tanstack/react-table` | логіка таблиці (grouping, sorting, expansion) |
| `@mui/material` | UI-компоненти (Table, Chip, IconButton тощо) |
| `@mui/icons-material` | іконки стрілок |

---

## Архітектура

### `columns` і `data` — поза компонентом

Обидва масиви оголошені на рівні модуля, а не всередині компонента. Це важливо: якщо визначити `columns` всередині компонента без `useMemo`, TanStack буде отримувати новий масив на кожен ре-рендер і перераховувати всю таблицю.

### `'use no memo'`

TanStack Table's `useReactTable()` повертає функції, які React Compiler не може безпечно мемоізувати. Директива `'use no memo'` на першому рядку тіла компонента вимикає автоматичну оптимізацію React Compiler для цього компонента. Це не баг — це офіційно рекомендований підхід для сумісності з TanStack Table.

---

## Моделі (row models)

TanStack будує рядки через ланцюжок незалежних моделей. Кожна підключається окремо:

```ts
getCoreRowModel: getCoreRowModel(),       // базові рядки
getGroupedRowModel: getGroupedRowModel(), // групування
getSortedRowModel: getSortedRowModel(),   // сортування
getExpandedRowModel: getExpandedRowModel(), // розгортання
```

Порядок застосування внутрішній і фіксований TanStack'ом.

---

## Групування

### Як налаштовано

```ts
initialState: {
  grouping: ['department'],
  expanded: initialGroupExpanded,
}
```

`grouping: ['department']` — TanStack бере плоский масив `data` і перетворює його на дерево: батьківські **group rows** + дочірні **leaf rows**.

Можна передати кілька полів — буде вкладене групування:
```ts
grouping: ['department', 'role'] // спочатку по відділу, потім по ролі
```

### Ідентифікатори group rows

TanStack генерує ID групових рядків у форматі `columnId:value`:
- `department:Engineering`
- `department:Design`
- `department:Marketing`
- `department:HR`

Це використовується в `initialGroupExpanded`.

### `initialGroupExpanded`

```ts
const initialGroupExpanded = Object.fromEntries(
  [...new Set(data.map((d) => d.department))].map((dept) => [`department:${dept}`, true]),
)
```

Розгортає тільки групові рядки при старті. **Не можна** використовувати `expanded: true`, бо `getRowCanExpand: () => true` робить розгортаємими і leaf-рядки — `expanded: true` відкриє всі detail-панелі співробітників за замовчуванням.

### Два типи рядків у рендері

```ts
if (row.getIsGrouped()) {
  // рендер group row — заголовок відділу з colSpan
} else {
  // рендер leaf row — конкретний співробітник
}
```

---

## Expansion (розгортання)

### Group rows — expand/collapse відділу

Кліком на весь рядок відділу (через `onClick={row.getToggleExpandedHandler()}`). Показує або ховає всіх співробітників групи.

### Leaf rows — expand/collapse деталей співробітника

Кнопка в останній колонці кожного рядка. Використовує **той самий** TanStack-механізм:

```ts
row.getToggleExpandedHandler() // toggles expanded state
row.getIsExpanded()            // читає поточний стан
```

**Важливо:** щоб TanStack дозволяв розгортати leaf-рядки (які не мають `subRows`), потрібна опція:

```ts
getRowCanExpand: () => true
```

Без неї `getToggleExpandedHandler()` на leaf-рядках не спрацьовує.

### Детальна панель

При `row.getIsExpanded() === true` рендериться додатковий `<TableRow>` одразу після основного через `<Fragment>`:

```tsx
<Fragment key={row.id}>
  <TableRow>...</TableRow>         // основний рядок
  {isExpanded && <TableRow>...</TableRow>} // detail panel
</Fragment>
```

`Fragment` з `key` дозволяє повернути два елементи з одного `.map()` без обгортки.

---

## Сортування

Підключено через `getSortedRowModel`. **Стан сортування TanStack веде внутрішньо** — зовнішній `useState` не потрібен.

### Поведінка з групуванням

Сортування працює **всередині кожної групи**, а не по всій таблиці:

```
Engineering:         Engineering (після сортування по salary ↑):
  Alice  $95k    →     Alice  $95k
  Bob    $105k         Carol  $98k
  Carol  $98k          Bob    $105k

Design:              Design (після сортування по salary ↑):
  David  $85k    →     David  $85k
  Eva    $88k          Eva    $88k
```

Порядок самих груп між собою (`Engineering` → `Design` → `Marketing` → `HR`) не змінюється — він визначається порядком першого входження в `data`.

### Заголовки

```tsx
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
```

`getCanSort()` повертає `false` для колонки `department` (бо по ній відбувається групування) — вона не є клікабельною. Решта колонок (`name`, `role`, `salary`, `status`) сортуються кліком.

---

## Нюанс: `colSpan` і `TOTAL_COLS`

```ts
const TOTAL_COLS = columns.length + 1
```

Кнопка expand для leaf-рядків — це **ручний** `<TableCell>` поза TanStack `columns`. Тому в хедері є порожній `<TableCell />` для вирівнювання, а `colSpan` групового рядка = `columns.length + 1`.

---

## Нюанс: фарбування рядків через MUI

В HTML/CSS таблицях `<td>` (TableCell) рендерується **поверх** `<tr>` (TableRow). Якщо `TableCell` має будь-який фон (навіть успадкований білий від `Paper`), він перекриває фон `TableRow`.

**Не працює:**
```tsx
<TableRow sx={{ backgroundColor: 'grey.50' }}>
```

**Працює:**
```tsx
<TableRow sx={{ '& .MuiTableCell-root': { backgroundColor: 'grey.50' } }}>
```

Те саме стосується `hover` — щоб перевизначити hover-колір, треба таргетувати клітинки:
```tsx
sx={{
  '& .MuiTableCell-root': { backgroundColor: 'red' },
  '&:hover .MuiTableCell-root': { backgroundColor: 'darkred' },
}}
```

---

## Структура файлу

```
table-playground.tsx
├── Employee type
├── data[]                    — статичні дані поза компонентом
├── columnHelper
├── columns[]                 — визначення колонок поза компонентом
├── TOTAL_COLS                — columns.length + 1 (враховує ручну колонку expand)
├── initialGroupExpanded      — об'єкт для розгортання тільки групових рядків
└── TablePlayground()
    ├── 'use no memo'
    ├── useReactTable(...)
    └── JSX
        ├── TableHead — хедери з TableSortLabel
        └── TableBody
            ├── group row  → <TableRow colSpan={TOTAL_COLS}> з toggle expand
            └── leaf row   → <Fragment>
                              ├── <TableRow> + ручний <TableCell> з expand кнопкою
                              └── {isExpanded && <TableRow> з деталями}
```
