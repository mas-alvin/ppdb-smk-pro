import React, { useState } from 'react';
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
    Inbox,
    Search,
} from 'lucide-react';

export default function DataTable({
    data = [],
    columns = [],
    searchPlaceholder = 'Cari data...',
    emptyTitle = 'Belum ada data',
    emptyDescription = 'Data akan muncul di sini setelah tersedia.',
    initialPageSize = 10,
    toolbarExtra = null,
    controlledGlobalFilter,
    onGlobalFilterChange,
}) {
    const [sorting, setSorting] = useState([]);
    const [internalGlobalFilter, setInternalGlobalFilter] = useState('');

    const globalFilter =
        controlledGlobalFilter !== undefined ? controlledGlobalFilter : internalGlobalFilter;
    const setGlobalFilter = onGlobalFilterChange || setInternalGlobalFilter;

    const table = useReactTable({
        data,
        columns,
        state: {
            sorting,
            globalFilter,
        },
        onSortingChange: setSorting,
        onGlobalFilterChange: setGlobalFilter,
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
    const pageCount = table.getPageCount();

    return (
        <div className="bg-white rounded-lg border border-slate-100 shadow-sm overflow-hidden">
            {/* Toolbar */}
            <div className="p-4 sm:p-5 border-b border-slate-100 bg-slate-50/40 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div className="relative w-full sm:max-w-xs">
                    <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                    <input
                        type="text"
                        value={globalFilter ?? ''}
                        onChange={(e) => setGlobalFilter(e.target.value)}
                        placeholder={searchPlaceholder}
                        className="w-full pl-10 pr-4 py-2 text-xs sm:text-sm bg-white border border-slate-200 rounded-lg focus:outline-none focus:border-green-800 focus:ring-4 focus:ring-green-800/10 text-slate-700 font-medium transition-all"
                    />
                </div>
                <div className="flex flex-wrap items-center gap-2">
                    {toolbarExtra}
                    <select
                        value={pageSize}
                        onChange={(e) => table.setPageSize(Number(e.target.value))}
                        className="px-3 py-2 text-xs font-bold text-slate-600 bg-white border border-slate-200 rounded-lg focus:outline-none focus:border-green-800"
                    >
                        {[10, 25, 50].map((size) => (
                            <option key={size} value={size}>
                                {size} / hal
                            </option>
                        ))}
                    </select>
                </div>
            </div>

            {/* Table */}
            <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                    <thead>
                        {table.getHeaderGroups().map((headerGroup) => (
                            <tr key={headerGroup.id} className="bg-slate-50 border-b border-slate-100">
                                {headerGroup.headers.map((header) => {
                                    const canSort = header.column.getCanSort();
                                    const sorted = header.column.getIsSorted();
                                    return (
                                        <th
                                            key={header.id}
                                            onClick={canSort ? header.column.getToggleSortingHandler() : undefined}
                                            className={`px-6 py-4 text-[10px] font-black text-slate-400 uppercase tracking-[0.18em] select-none ${
                                                canSort ? 'cursor-pointer hover:text-green-900' : ''
                                            } ${header.column.columnDef.meta?.align === 'right' ? 'text-right' : ''}`}
                                        >
                                            <div
                                                className={`inline-flex items-center gap-1.5 ${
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
                                                        <ArrowUp className="w-3.5 h-3.5 text-green-800" />
                                                    ) : sorted === 'desc' ? (
                                                        <ArrowDown className="w-3.5 h-3.5 text-green-800" />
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
                    <tbody className="divide-y divide-slate-50">
                        {table.getRowModel().rows.length > 0 ? (
                            table.getRowModel().rows.map((row) => (
                                <tr
                                    key={row.id}
                                    className="hover:bg-slate-50/70 transition-colors group"
                                >
                                    {row.getVisibleCells().map((cell) => (
                                        <td
                                            key={cell.id}
                                            className={`px-6 py-4 ${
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
                                    ))}
                                </tr>
                            ))
                        ) : (
                            <tr>
                                <td colSpan={columns.length} className="px-6 py-12 text-center">
                                    <div className="flex flex-col items-center justify-center text-slate-400">
                                        <Inbox className="w-10 h-10 mb-2 text-slate-300" />
                                        <p className="text-sm font-black uppercase tracking-widest text-slate-500">
                                            {emptyTitle}
                                        </p>
                                        <p className="text-xs text-slate-400 mt-1">{emptyDescription}</p>
                                    </div>
                                </td>
                            </tr>
                        )}
                    </tbody>
                </table>
            </div>

            {/* Pagination Footer */}
            {filteredCount > 0 && (
                <div className="px-6 py-3.5 border-t border-slate-100 bg-slate-50/40 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-500">
                    <p className="font-semibold">
                        Menampilkan{' '}
                        <span className="text-green-950 font-black">
                            {pageIndex * pageSize + 1}–
                            {Math.min((pageIndex + 1) * pageSize, filteredCount)}
                        </span>{' '}
                        dari <span className="text-green-950 font-black">{filteredCount}</span> data
                    </p>
                    <div className="flex items-center gap-1.5">
                        <button
                            type="button"
                            onClick={() => table.previousPage()}
                            disabled={!table.getCanPreviousPage()}
                            className="p-2 rounded-lg border border-slate-200 bg-white text-slate-600 hover:bg-slate-100 disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
                        >
                            <ChevronLeft className="w-4 h-4" />
                        </button>
                        <span className="px-3 py-1.5 font-bold text-slate-700">
                            Hal {pageIndex + 1} / {Math.max(1, pageCount)}
                        </span>
                        <button
                            type="button"
                            onClick={() => table.nextPage()}
                            disabled={!table.getCanNextPage()}
                            className="p-2 rounded-lg border border-slate-200 bg-white text-slate-600 hover:bg-slate-100 disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
                        >
                            <ChevronRight className="w-4 h-4" />
                        </button>
                    </div>
                </div>
            )}
        </div>
    );
}
