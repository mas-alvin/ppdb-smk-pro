import React from 'react';
import { AlertTriangle, HelpCircle, X } from 'lucide-react';

export default function ConfirmModal({
    open,
    title = 'Konfirmasi',
    message = 'Apakah Anda yakin ingin melanjutkan tindakan ini?',
    confirmText = 'Ya, Lanjutkan',
    cancelText = 'Batal',
    variant = 'danger',
    loading = false,
    onConfirm,
    onClose,
}) {
    if (!open) return null;

    const isDanger = variant === 'danger';
    const isWarning = variant === 'warning';

    return (
        <div
            className="fixed inset-0 z-[80] flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm"
            onClick={onClose}
        >
            <div
                className="bg-white rounded-2xl shadow-2xl w-full max-w-md overflow-hidden border border-slate-100"
                onClick={(e) => e.stopPropagation()}
            >
                <div
                    className={`px-5 py-4 border-b flex items-center justify-between ${
                        isDanger
                            ? 'border-red-100 bg-red-50/60'
                            : isWarning
                              ? 'border-amber-100 bg-amber-50/60'
                              : 'border-emerald-100 bg-emerald-50/60'
                    }`}
                >
                    <h3
                        className={`text-xs sm:text-sm font-black uppercase tracking-widest flex items-center gap-2 ${
                            isDanger
                                ? 'text-red-700'
                                : isWarning
                                  ? 'text-amber-700'
                                  : 'text-emerald-900'
                        }`}
                    >
                        {isDanger || isWarning ? (
                            <AlertTriangle className="w-5 h-5" />
                        ) : (
                            <HelpCircle className="w-5 h-5" />
                        )}
                        {title}
                    </h3>
                    <button
                        type="button"
                        onClick={onClose}
                        className="text-slate-400 hover:text-slate-600 transition-colors"
                    >
                        <X className="w-5 h-5" />
                    </button>
                </div>

                <div className="p-5">
                    <p className="text-sm text-slate-600 leading-relaxed">{message}</p>
                </div>

                <div className="px-5 py-3.5 bg-slate-50 border-t border-slate-100 flex flex-col-reverse sm:flex-row sm:justify-end gap-2.5">
                    <button
                        type="button"
                        onClick={onClose}
                        disabled={loading}
                        className="px-4 py-2 text-xs font-black uppercase tracking-widest text-slate-500 hover:text-slate-700 rounded-lg hover:bg-slate-200/60 transition-all"
                    >
                        {cancelText}
                    </button>
                    <button
                        type="button"
                        onClick={onConfirm}
                        disabled={loading}
                        className={`px-5 py-2.5 text-white font-black text-xs rounded-lg uppercase tracking-wider transition-all shadow-md active:scale-95 disabled:opacity-60 ${
                            isDanger
                                ? 'bg-red-600 hover:bg-red-500 shadow-red-600/20'
                                : 'bg-green-900 hover:bg-green-800 shadow-green-900/20'
                        }`}
                    >
                        {loading ? 'Memproses...' : confirmText}
                    </button>
                </div>
            </div>
        </div>
    );
}
