import React from 'react';
import { Check } from 'lucide-react';
import { cn } from '@/lib/utils';

interface CheckboxProps {
    label: React.ReactNode;
    name: string;
    checked: boolean;
    onChange: (checked: boolean) => void;
    required?: boolean;
    error?: string;
}

const Checkbox = ({ label, name, checked, onChange, required, error }: CheckboxProps) => {
    return (
        <div className="space-y-1">
            <label className="flex items-start gap-3 cursor-pointer group">
                <div className="relative flex items-center mt-0.5">
                    <input
                        type="checkbox"
                        name={name}
                        checked={checked}
                        onChange={(e) => onChange(e.target.checked)}
                        className="peer sr-only"
                        required={required}
                    />
                    <div className={cn(
                        "w-5 h-5 border-2 rounded transition-all duration-200",
                        checked
                            ? "bg-brand-orange-500 border-brand-orange-500"
                            : "bg-white border-gray-300 group-hover:border-brand-orange-400",
                        error && "border-red-500"
                    )} />
                    <Check className={cn(
                        "absolute w-3.5 h-3.5 text-white left-0.5.5 opacity-0 transition-opacity duration-200",
                        checked && "opacity-100"
                    )} />
                </div>
                <span className="text-sm text-brand-navy-700 leading-tight">
                    {label}
                    {required && <span className="text-red-500 ml-1">*</span>}
                </span>
            </label>
            {error && <p className="text-xs text-red-600 ml-8">{error}</p>}
        </div>
    );
};

export default Checkbox;
