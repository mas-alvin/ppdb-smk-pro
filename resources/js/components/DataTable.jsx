import React, { useMemo, useState } from 'react';
import {
    flexRender,
    getCoreRowModel,
    getFilteredRowModel,
    getPaginationRowModel,
    getSortedRowModel,
    useReactTable,
} from '@tanstack/react-table';
import {
    ArrowDown,
    ArrowUp,
    ArrowUpDown,
    ChevronLeft,
    ChevronRight,
    ChevronsLeft,
    ChevronsRight,
    Inbox,
    Search,
    SlidersHorizontal,
} from 'lucide-react';

export default function DataTable({
    title = null,
    subtitle = null,
    unitLabel = 'Data',
    data = [],
    columns = [],
    searchPlaceholder = 'Cari data...',
    emptyTitle = 'Belum ada data',
    emptyDescription = 'Data akan muncul di sini setelah tersedia.',
    initialPageSize = 10,
    enableSelection = true,
    toolbarExtra = null,
    headerRight = null,
    controlledGlobalFilter,
    onGlobalFilterChange,
}) {
    const [sorting, setSorting] = useState([]);
    const [internalGlobalFilter, setInternalGlobalFilter] = useState('');
    const [rowSelection, setRowSelection] = useState({});
    const [columnVisibility, setColumnVisibility] = useState({});
    const [columnsOpen, setColumnsOpen] = useState(false);

    const globalFilter =
        controlledGlobalFilter !== undefined ? controlledGlobalFilter : internalGlobalFilter;
    const setGlobalFilter = onGlobalFilterChange || setInternalGlobalFilter;

    const tableColumns = useMemo(() => {
        if (!enableSelection) return columns;
        const selectionCol = {
            id: '__select__',
            enableSorting: false,
            enableHiding: false,
            header: ({ table }) => (
                <input
                    type="checkbox"
                    checked={table.getIsAllPageRowsSelected()}
                    onChange={table.getToggleAllPageRowsSelectedHandler()}
                    aria-label="Pilih semua baris"
                    className="size-3.5 rounded-sm border-slate-300 text-emerald-700 focus:ring-emerald-600 cursor-pointer"
                />
            ),
            cell: ({ row }) => (
                <input
                    type="checkbox"
                    checked={row.getIsSelected()}
                    onChange={row.getToggleSelectedHandler()}
                    aria-label="Pilih baris"
                    className="size-3.5 rounded-sm border-slate-300 text-emerald-700 focus:ring-emerald-600 cursor-pointer"
                />
            ),
        };
        return [selectionCol, ...columns];
    }, [columns, enableSelection]);

    const table = useReactTable({
        data,
        columns: tableColumns,
        state: {
            sorting,
            globalFilter,
            rowSelection,
            columnVisibility,
        },
        enableRowSelection: enableSelection,
        onSortingChange: setSorting,
        onGlobalFilterChange: setGlobalFilter,
        onRowSelectionChange: setRowSelection,
        onColumnVisibilityChange: setColumnVisibility,
        getCoreRowModel: getCoreRowModel(),
        getSortedRowModel: getSortedRowModel(),
        getFilteredRowModel: getFilteredRowModel(),
        getPaginationRowModel: getPaginationRowModel(),
        initialState: {
            pagination: {
                pageSize: initialPageSize,
            },
        },
    });

    const filteredCount = table.getFilteredRowModel().rows.length;
    const pageIndex = table.getState().pagination.pageIndex;
    const pageSize = table.getState().pagination.pageSize;
    const pageCount = Math.max(1, table.getPageCount());

    const visiblePages = useMemo(() => {
        const maxButtons = 5;
        let start = Math.max(0, pageIndex - Math.floor(maxButtons / 2));
        let end = Math.min(pageCount, start + maxButtons);
        if (end - start < maxButtons) {
            start = Math.max(0, end - maxButtons);
        }
        return Array.from({ length: end - start }, (_, i) => start + i);
    }, [pageIndex, pageCount]);

    const hideableColumns = table
        .getAllLeafColumns()
        .filter((col) => col.id !== '__select__' && col.getCanHide());

    return (
        <div className="bg-white rounded-sm border border-slate-200/90 shadow-xs overflow-hidden">
            {/* Optional Card Header matching screenshot */}
            {(title || headerRight) && (
                <div className="px-4 py-3.5 border-b border-slate-100 flex flex-col sm:flex-row sm:items-center justify-between gap-2 bg-white">
                    <div>
                        <div className="flex items-center gap-2 flex-wrap">
                            {title && <h3 className="text-sm font-bold text-slate-900">{title}</h3>}
                            <span className="px-2 py-0.5 rounded-sm bg-emerald-50 text-emerald-700 border border-emerald-200/70 text-[11px] font-bold">
                                {filteredCount} {unitLabel}
                            </span>
                        </div>
                        {subtitle && <p className="text-xs text-slate-400 mt-0.5">{subtitle}</p>}
                    </div>
                    {headerRight && <div className="shrink-0">{headerRight}</div>}
                </div>
            )}

            {/* Toolbar Filter Bar */}
            <div className="px-4 py-3 border-b border-slate-100 bg-white flex flex-wrap items-center justify-between gap-2.5">
                <div className="flex flex-wrap items-center gap-2 flex-1 min-w-0">
                    <div className="relative w-full sm:w-56 lg:w-64">
                        <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                        <input
                            type="text"
                            value={globalFilter ?? ''}
                            onChange={(e) => setGlobalFilter(e.target.value)}
                            placeholder={searchPlaceholder}
                            className="w-full pl-8 pr-3 py-1.5 text-xs bg-white border border-slate-200 rounded-sm focus:outline-none focus:border-emerald-600 focus:ring-2 focus:ring-emerald-600/15 text-slate-700 placeholder:text-slate-400 transition-all"
                        />
                    </div>
                    {toolbarExtra}
                </div>

                <div className="flex items-center gap-2 shrink-0">
                    <div className="hidden sm:flex items-center gap-1 px-2.5 py-1.5 rounded-sm border border-slate-200 bg-slate-50/60 text-[11px] font-semibold text-slate-700">
                        <span>
                            {filteredCount} {unitLabel}
                        </span>
                        <span className="text-slate-400 font-normal">(dari {data.length} total)</span>
                    </div>

                    <div className="relative">
                        <button
                            type="button"
                            onClick={() => setColumnsOpen(!columnsOpen)}
                            className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-sm border border-slate-200 bg-white hover:bg-slate-50 text-[11px] font-semibold text-slate-700 transition-colors"
                        >
                            <SlidersHorizontal className="w-3.5 h-3.5 text-slate-500" />
                            <span>Kolom</span>
                        </button>

                        {columnsOpen && (
                            <div className="absolute right-0 mt-1.5 w-48 bg-white border border-slate-200 rounded-sm shadow-lg py-1.5 z-40">
                                <p className="px-3 py-1 text-[10px] font-bold text-slate-400 uppercase tracking-wider border-b border-slate-100">
                                    Tampilkan Kolom
                                </p>
                                {hideableColumns.map((col) => (
                                    <label
                                        key={col.id}
                                        className="flex items-center gap-2 px-3 py-1.5 text-xs text-slate-700 hover:bg-slate-50 cursor-pointer"
                                    >
                                        <input
                                            type="checkbox"
                                            checked={col.getIsVisible()}
                                            onChange={col.getToggleVisibilityHandler()}
                                            className="size-3.5 rounded-sm border-slate-300 text-emerald-700 focus:ring-emerald-600"
                                        />
                                        <span className="truncate">
                                            {typeof col.columnDef.header === 'string'
                                                ? col.columnDef.header
                                                : col.id}
                                        </span>
                                    </label>
                                ))}
                            </div>
                        )}
                    </div>
                </div>
            </div>

            {/* Table */}
            <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                    <thead>
                        {table.getHeaderGroups().map((headerGroup) => (
                            <tr
                                key={headerGroup.id}
                                className="bg-slate-50/70 border-b border-slate-200/80"
                            >
                                {headerGroup.headers.map((header) => {
                                    const canSort = header.column.getCanSort();
                                    const sorted = header.column.getIsSorted();
                                    const isSelect = header.column.id === '__select__';
                                    return (
                                        <th
                                            key={header.id}
                                            onClick={
                                                canSort
                                                    ? header.column.getToggleSortingHandler()
                                                    : undefined
                                            }
                                            className={`${
                                                isSelect ? 'w-10 px-4' : 'px-4'
                                            } py-2.5 text-[10px] font-bold text-slate-500 uppercase tracking-wider select-none whitespace-nowrap ${
                                                canSort ? 'cursor-pointer hover:text-emerald-800' : ''
                                            } ${
                                                header.column.columnDef.meta?.align === 'right'
                                                    ? 'text-right'
                                                    : ''
                                            }`}
                                        >
                                            <div
                                                className={`inline-flex items-center gap-1 ${
                                                    header.column.columnDef.meta?.align === 'right'
                                                        ? 'justify-end w-full'
                                                        : ''
                                                }`}
                                            >
                                                {header.isPlaceholder
                                                    ? null
                                                    : flexRender(
                                                          header.column.columnDef.header,
                                                          header.getContext()
                                                      )}
                                                {canSort &&
                                                    (sorted === 'asc' ? (
                                                        <ArrowUp className="w-3 h-3 text-emerald-700" />
                                                    ) : sorted === 'desc' ? (
                                                        <ArrowDown className="w-3 h-3 text-emerald-700" />
                                                    ) : (
                                                        <ArrowUpDown className="w-3 h-3 text-slate-300" />
                                                    ))}
                                            </div>
                                        </th>
                                    );
                                })}
                            </tr>
                        ))}
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                        {table.getRowModel().rows.length > 0 ? (
                            table.getRowModel().rows.map((row) => (
                                <tr
                                    key={row.id}
                                    className={`hover:bg-slate-50/80 transition-colors ${
                                        row.getIsSelected() ? 'bg-emerald-50/40' : ''
                                    }`}
                                >
                                    {row.getVisibleCells().map((cell) => {
                                        const isSelect = cell.column.id === '__select__';
                                        return (
                                            <td
                                                key={cell.id}
                                                className={`${
                                                    isSelect ? 'w-10 px-4' : 'px-4'
                                                } py-3 text-xs ${
                                                    cell.column.columnDef.meta?.align === 'right'
                                                        ? 'text-right'
                                                        : ''
                                                }`}
                                            >
                                                {flexRender(
                                                    cell.column.columnDef.cell,
                                                    cell.getContext()
                                                )}
                                            </td>
                                        );
                                    })}
                                </tr>
                            ))
                        ) : (
                            <tr>
                                <td colSpan={tableColumns.length} className="px-6 py-12 text-center">
                                    <div className="flex flex-col items-center justify-center text-slate-400">
                                        <Inbox className="w-9 h-9 mb-2 text-slate-300" />
                                        <p className="text-xs font-bold text-slate-600">{emptyTitle}</p>
                                        <p className="text-[11px] text-slate-400 mt-0.5">
                                            {emptyDescription}
                                        </p>
                                    </div>
                                </td>
                            </tr>
                        )}
                    </tbody>
                </table>
            </div>

            {/* Footer Pagination matching Image 2 */}
            <div className="px-4 py-3 border-t border-slate-100 bg-white flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-500">
                <div className="flex flex-wrap items-center gap-2">
                    <span>
                        Menampilkan{' '}
                        <strong className="text-slate-800">
                            {filteredCount === 0 ? 0 : pageIndex * pageSize + 1} -{' '}
                            {Math.min((pageIndex + 1) * pageSize, filteredCount)}
                        </strong>{' '}
                        dari <strong className="text-slate-800">{filteredCount}</strong> data
                    </span>
                    <span className="text-slate-200">|</span>
                    <label className="inline-flex items-center gap-1.5">
                        <span>Baris:</span>
                        <select
                            value={pageSize}
                            onChange={(e) => table.setPageSize(Number(e.target.value))}
                            className="px-2 py-1 text-xs font-semibold text-slate-700 bg-white border border-slate-200 rounded-sm focus:outline-none focus:border-emerald-600"
                        >
                            {[5, 10, 25, 50].map((size) => (
                                <option key={size} value={size}>
                                    {size}
                                </option>
                            ))}
                        </select>
                    </label>
                </div>

                <div className="flex items-center gap-3">
                    <span className="text-xs">
                        Halaman <strong className="text-slate-800">{pageIndex + 1}</strong> dari{' '}
                        <strong className="text-slate-800">{pageCount}</strong>
                    </span>

                    <div className="flex items-center gap-1">
                        <button
                            type="button"
                            onClick={() => table.setPageIndex(0)}
                            disabled={!table.getCanPreviousPage()}
                            className="p-1.5 rounded-sm border border-slate-200 bg-white text-slate-600 hover:bg-slate-50 disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
                            aria-label="Halaman pertama"
                        >
                            <ChevronsLeft className="w-3.5 h-3.5" />
                        </button>
                        <button
                            type="button"
                            onClick={() => table.previousPage()}
                            disabled={!table.getCanPreviousPage()}
                            className="p-1.5 rounded-sm border border-slate-200 bg-white text-slate-600 hover:bg-slate-50 disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
                            aria-label="Sebelumnya"
                        >
                            <ChevronLeft className="w-3.5 h-3.5" />
                        </button>

                        {visiblePages.map((p) => (
                            <button
                                key={p}
                                type="button"
                                onClick={() => table.setPageIndex(p)}
                                className={`min-w-[28px] h-7 px-2 text-xs font-semibold rounded-sm border transition-colors ${
                                    p === pageIndex
                                        ? 'bg-slate-900 text-white border-slate-900'
                                        : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-50'
                                }`}
                            >
                                {p + 1}
                            </button>
                        ))}

                        <button
                            type="button"
                            onClick={() => table.nextPage()}
                            disabled={!table.getCanNextPage()}
                            className="p-1.5 rounded-sm border border-slate-200 bg-white text-slate-600 hover:bg-slate-50 disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
                            aria-label="Berikutnya"
                        >
                            <ChevronRight className="w-3.5 h-3.5" />
                        </button>
                        <button
                            type="button"
                            onClick={() => table.setPageIndex(pageCount - 1)}
                            disabled={!table.getCanNextPage()}
                            className="p-1.5 rounded-sm border border-slate-200 bg-white text-slate-600 hover:bg-slate-50 disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
                            aria-label="Halaman terakhir"
                        >
                            <ChevronsRight className="w-3.5 h-3.5" />
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
}
