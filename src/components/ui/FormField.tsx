import React from 'react';
import { cn } from '@/lib/utils';

interface FormFieldProps {
    label: string;
    name: string;
    type?: 'text' | 'email' | 'tel' | 'url' | 'number' | 'select' | 'textarea';
    required?: boolean;
    placeholder?: string;
    options?: string[];
    value: string;
    onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => void;
    error?: string;
    rows?: number;
    'aria-describedby'?: string;
    'aria-label'?: string;
}

const FormField = ({
    label,
    name,
    type = 'text',
    required,
    placeholder,
    options,
    value,
    onChange,
    error,
    rows = 3,
    'aria-describedby': ariaDescribedBy,
    'aria-label': ariaLabel
}: FormFieldProps) => {
    const errorId = `${name}-error`;
    const describedBy = cn(ariaDescribedBy, error && errorId) || undefined;

    const baseClasses = cn(
        // Base input styles according to specifications
        "w-full h-12 px-4 py-3 border border-gray-300 rounded-lg text-base text-brand-navy-900 bg-white",
        "transition-all duration-200 outline-none",
        "focus:border-brand-orange-500 focus:ring-2 focus:ring-brand-orange-200 focus:shadow-[0_0_0_3px_rgba(244,141,96,0.1)]",
        "hover:border-gray-400 hover:shadow-[0_1px_3px_rgba(0,0,0,0.1)]",
        "placeholder:text-gray-400 placeholder:font-normal placeholder:opacity-100",
        // Focus visible for keyboard navigation
        "focus-visible:ring-2 focus-visible:ring-brand-orange-500 focus-visible:ring-offset-2",
        error && "border-red-500 focus:ring-red-200 focus:shadow-[0_0_0_3px_rgba(239,68,68,0.1)]"
    );

    const selectClasses = cn(
        baseClasses,
        "cursor-pointer appearance-none bg-[url('data:image/svg+xml,%3csvg xmlns=%27http://www.w3.org/2000/svg%27 fill=%27none%27 viewBox=%270 0 20 20%27%3e%3cpath stroke=%27%236b7280%27 stroke-linecap=%27round%27 stroke-linejoin=%27round%27 stroke-width=%271.5%27 d=%27M6 8l4 4 4-4%27/%3e%3c/svg%3e')] bg-no-repeat bg-right-3 bg-center pr-10"
    );

    return (
        <div className="flex flex-col gap-2 mb-6">
            <label
                htmlFor={name}
                className="block text-sm font-medium text-brand-navy-700 mb-2"
            >
                {label}
                {required && <span className="text-red-500 ml-1 font-bold" aria-label="required">*</span>}
            </label>

            {type === 'select' ? (
                <select
                    id={name}
                    name={name}
                    value={value}
                    onChange={onChange}
                    className={selectClasses}
                    required={required}
                    aria-describedby={describedBy}
                    aria-label={ariaLabel}
                    aria-invalid={error ? 'true' : 'false'}
                >
                    <option value="">Select {label}</option>
                    {options?.map(option => (
                        <option key={option} value={option}>
                            {option}
                        </option>
                    ))}
                </select>
            ) : type === 'textarea' ? (
                <textarea
                    id={name}
                    name={name}
                    value={value}
                    onChange={onChange}
                    placeholder={placeholder}
                    rows={rows}
                    className={cn(baseClasses, "resize-none min-h-[96px]")}
                    required={required}
                    aria-describedby={describedBy}
                    aria-label={ariaLabel}
                    aria-invalid={error ? 'true' : 'false'}
                />
            ) : (
                <input
                    id={name}
                    type={type}
                    name={name}
                    value={value}
                    onChange={onChange}
                    placeholder={placeholder}
                    className={baseClasses}
                    required={required}
                    aria-describedby={describedBy}
                    aria-label={ariaLabel}
                    aria-invalid={error ? 'true' : 'false'}
                />
            )}

            {error && (
                <p
                    id={errorId}
                    className="text-sm text-red-600 mt-1 animate-pulse"
                    role="alert"
                    aria-live="polite"
                >
                    {error}
                </p>
            )}
        </div>
    );
};

export default FormField;
