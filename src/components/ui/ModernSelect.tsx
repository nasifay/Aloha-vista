'use client';

import React, { useState, useRef, useEffect } from 'react';
import { ChevronDown, Search } from 'lucide-react';
import { cn } from '@/lib/utils';

interface ModernSelectProps {
    label: string;
    name: string;
    options: readonly string[] | string[];
    value: string;
    onChange: (value: string) => void;
    required?: boolean;
    placeholder?: string;
    error?: string;
    className?: string;
}

const ModernSelect = ({
    label,
    name,
    options,
    value,
    onChange,
    required,
    placeholder = `Select ${label}`,
    error,
    className
}: ModernSelectProps) => {
    const [isOpen, setIsOpen] = useState(false);
    const [searchTerm, setSearchTerm] = useState('');
    const [highlightedIndex, setHighlightedIndex] = useState(-1);
    const dropdownRef = useRef<HTMLDivElement>(null);
    const inputRef = useRef<HTMLInputElement>(null);

    const filteredOptions = options.filter(option =>
        option.toLowerCase().includes(searchTerm.toLowerCase())
    );

    const selectedOption = options.find(option => option === value);

    useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
                setIsOpen(false);
                setSearchTerm('');
            }
        };

        const handleKeyDown = (event: KeyboardEvent) => {
            if (!isOpen) return;
            
            switch (event.key) {
                case 'ArrowDown':
                    event.preventDefault();
                    setHighlightedIndex(prev => 
                        prev < filteredOptions.length - 1 ? prev + 1 : 0
                    );
                    break;
                case 'ArrowUp':
                    event.preventDefault();
                    setHighlightedIndex(prev => 
                        prev > 0 ? prev - 1 : filteredOptions.length - 1
                    );
                    break;
                case 'Enter':
                    event.preventDefault();
                    if (highlightedIndex >= 0 && filteredOptions[highlightedIndex]) {
                        onChange(filteredOptions[highlightedIndex]);
                        setIsOpen(false);
                        setSearchTerm('');
                    }
                    break;
                case 'Escape':
                    setIsOpen(false);
                    setSearchTerm('');
                    break;
            }
        };

        document.addEventListener('mousedown', handleClickOutside);
        document.addEventListener('keydown', handleKeyDown);

        return () => {
            document.removeEventListener('mousedown', handleClickOutside);
            document.removeEventListener('keydown', handleKeyDown);
        };
    }, [isOpen, highlightedIndex, filteredOptions, onChange]);

    const handleSelect = (option: string) => {
        onChange(option);
        setIsOpen(false);
        setSearchTerm('');
        setHighlightedIndex(-1);
    };

    const handleToggle = () => {
        setIsOpen(!isOpen);
        if (!isOpen) {
            setTimeout(() => inputRef.current?.focus(), 0);
        } else {
            setSearchTerm('');
            setHighlightedIndex(-1);
        }
    };

    return (
        <div className={cn("relative", className)} ref={dropdownRef}>
            <label
                htmlFor={name}
                className="block text-sm font-medium text-brand-navy-700 mb-2"
            >
                {label}
                {required && <span className="text-red-500 ml-1 font-bold" aria-label="required">*</span>}
            </label>

            <button
                type="button"
                id={name}
                onClick={handleToggle}
                className={cn(
                    "w-full h-12 px-4 py-3 border border-gray-300 rounded-lg text-base text-left bg-white",
                    "transition-all duration-200 outline-none",
                    "focus:border-brand-orange-500 focus:ring-2 focus:ring-brand-orange-200 focus:shadow-[0_0_0_3px_rgba(244,141,96,0.1)]",
                    "hover:border-gray-400 hover:shadow-[0_1px_3px_rgba(0,0,0,0.1)]",
                    "flex items-center justify-between",
                    error && "border-red-500 focus:ring-red-200 focus:shadow-[0_0_0_3px_rgba(239,68,68,0.1)]"
                )}
                aria-expanded={isOpen}
                aria-haspopup="listbox"
                aria-invalid={error ? 'true' : 'false'}
            >
                <span className={cn(
                    "truncate",
                    !selectedOption && "text-gray-400"
                )}>
                    {selectedOption || placeholder}
                </span>
                <ChevronDown className={cn(
                    "w-5 h-5 text-gray-400 transition-transform duration-200",
                    isOpen && "rotate-180"
                )} />
            </button>

            {isOpen && (
                <div className="absolute z-50 w-full mt-2 bg-white border border-gray-200 rounded-lg shadow-lg max-h-80 overflow-hidden">
                    <div className="p-3 border-b border-gray-100">
                        <div className="relative">
                            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
                            <input
                                ref={inputRef}
                                type="text"
                                value={searchTerm}
                                onChange={(e) => {
                                    setSearchTerm(e.target.value);
                                    setHighlightedIndex(-1);
                                }}
                                placeholder="Search countries..."
                                className="w-full pl-10 pr-4 py-2 border border-gray-200 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-brand-orange-500 focus:border-brand-orange-500"
                            />
                        </div>
                    </div>

                    <div className="max-h-60 overflow-y-auto">
                        {filteredOptions.length === 0 ? (
                            <div className="px-4 py-3 text-sm text-gray-500 text-center">
                                No countries found
                            </div>
                        ) : (
                            <ul role="listbox" className="py-1">
                                {filteredOptions.map((option, index) => (
                                    <li
                                        key={option}
                                        role="option"
                                        aria-selected={option === value}
                                        className={cn(
                                            "px-4 py-2 text-sm cursor-pointer transition-colors",
                                            "hover:bg-brand-orange-50 hover:text-brand-orange-600",
                                            option === value && "bg-brand-orange-100 text-brand-orange-700 font-medium",
                                            index === highlightedIndex && "bg-brand-orange-50 text-brand-orange-600",
                                            "flex items-center gap-2"
                                        )}
                                        onClick={() => handleSelect(option)}
                                        onMouseEnter={() => setHighlightedIndex(index)}
                                    >
                                        {option === value && (
                                            <span className="w-2 h-2 bg-brand-orange-500 rounded-full" />
                                        )}
                                        {option}
                                    </li>
                                ))}
                            </ul>
                        )}
                    </div>
                </div>
            )}

            {error && (
                <p className="text-sm text-red-600 mt-1 animate-pulse" role="alert" aria-live="polite">
                    {error}
                </p>
            )}
        </div>
    );
};

export default ModernSelect;
