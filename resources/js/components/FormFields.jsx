import React from 'react';

export function FormInput({
    label,
    name,
    id,
    type = 'text',
    value,
    onChange,
    placeholder = '',
    required = false,
    icon: Icon = null,
    suffix = null,
    error = null,
    maxLength,
    step,
    min,
    autoFocus = false,
    className = '',
}) {
    const inputId = id || name;

    return (
        <div className={`space-y-1.5 ${className}`}>
            {label && (
                <label
                    htmlFor={inputId}
                    className="block text-[10px] font-black text-slate-400 uppercase tracking-widest"
                >
                    {label} {required && <span className="text-red-500">*</span>}
                </label>
            )}
            <div className="relative">
                {Icon && (
                    <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
                        <Icon className="w-4 h-4" />
                    </div>
                )}
                <input
                    id={inputId}
                    name={name}
                    type={type}
                    value={value ?? ''}
                    onChange={onChange}
                    placeholder={placeholder}
                    required={required}
                    maxLength={maxLength}
                    step={step}
                    min={min}
                    autoFocus={autoFocus}
                    className={`w-full text-sm border rounded-lg transition-all duration-200 outline-none text-slate-700 font-medium py-3 bg-white ${
                        Icon ? 'pl-10' : 'pl-4'
                    } ${suffix ? 'pr-11' : 'pr-4'} ${
                        error
                            ? 'border-red-400 focus:border-red-500 focus:ring-4 focus:ring-red-500/10'
                            : 'border-slate-200 hover:border-slate-300 focus:border-green-800 focus:ring-4 focus:ring-green-800/10'
                    }`}
                />
                {suffix && (
                    <div className="absolute inset-y-0 right-0 pr-3.5 flex items-center">
                        {suffix}
                    </div>
                )}
            </div>
            {error && <p className="text-xs font-semibold text-red-600">{error}</p>}
        </div>
    );
}

export function FormSelect({
    label,
    name,
    id,
    value,
    onChange,
    options = [],
    placeholder = 'Pilih salah satu...',
    required = false,
    icon: Icon = null,
    error = null,
    className = '',
}) {
    const selectId = id || name;

    return (
        <div className={`space-y-1.5 ${className}`}>
            {label && (
                <label
                    htmlFor={selectId}
                    className="block text-[10px] font-black text-slate-400 uppercase tracking-widest"
                >
                    {label} {required && <span className="text-red-500">*</span>}
                </label>
            )}
            <div className="relative">
                {Icon && (
                    <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
                        <Icon className="w-4 h-4" />
                    </div>
                )}
                <select
                    id={selectId}
                    name={name}
                    value={value ?? ''}
                    onChange={onChange}
                    required={required}
                    className={`w-full text-sm border rounded-lg transition-all duration-200 outline-none text-slate-700 font-medium py-3 bg-white pr-4 ${
                        Icon ? 'pl-10' : 'pl-4'
                    } ${
                        error
                            ? 'border-red-400 focus:border-red-500 focus:ring-4 focus:ring-red-500/10'
                            : 'border-slate-200 hover:border-slate-300 focus:border-green-800 focus:ring-4 focus:ring-green-800/10'
                    }`}
                >
                    {placeholder && <option value="">{placeholder}</option>}
                    {options.map((opt) => (
                        <option key={opt.value} value={opt.value}>
                            {opt.label}
                        </option>
                    ))}
                </select>
            </div>
            {error && <p className="text-xs font-semibold text-red-600">{error}</p>}
        </div>
    );
}

export function FormTextarea({
    label,
    name,
    id,
    value,
    onChange,
    placeholder = '',
    rows = 3,
    required = false,
    error = null,
    className = '',
}) {
    const textareaId = id || name;

    return (
        <div className={`space-y-1.5 ${className}`}>
            {label && (
                <label
                    htmlFor={textareaId}
                    className="block text-[10px] font-black text-slate-400 uppercase tracking-widest"
                >
                    {label} {required && <span className="text-red-500">*</span>}
                </label>
            )}
            <textarea
                id={textareaId}
                name={name}
                rows={rows}
                value={value ?? ''}
                onChange={onChange}
                placeholder={placeholder}
                required={required}
                className={`w-full text-sm border rounded-lg transition-all duration-200 outline-none text-slate-700 font-medium px-4 py-3 bg-white ${
                    error
                        ? 'border-red-400 focus:border-red-500 focus:ring-4 focus:ring-red-500/10'
                        : 'border-slate-200 hover:border-slate-300 focus:border-green-800 focus:ring-4 focus:ring-green-800/10'
                }`}
            />
            {error && <p className="text-xs font-semibold text-red-600">{error}</p>}
        </div>
    );
}
