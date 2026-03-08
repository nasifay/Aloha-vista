import React, { useState } from 'react';
import { Upload, CheckCircle, X, AlertCircle } from 'lucide-react';
import { cn } from '@/lib/utils';

interface FileUploadProps {
    label: string;
    name: string;
    accept?: string;
    required?: boolean;
    value: File | null;
    onChange: (file: File | null) => void;
    error?: string;
}

const FileUpload = ({
    label,
    name,
    accept,
    required,
    value,
    onChange,
    error
}: FileUploadProps) => {
    const [isDragging, setIsDragging] = useState(false);

    const handleDragOver = (e: React.DragEvent) => {
        e.preventDefault();
        setIsDragging(true);
    };

    const handleDragLeave = (e: React.DragEvent) => {
        e.preventDefault();
        setIsDragging(false);
    };

    const handleDrop = (e: React.DragEvent) => {
        e.preventDefault();
        setIsDragging(false);
        const file = e.dataTransfer.files[0];
        if (file) {
            onChange(file);
        }
    };

    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0] || null;
        onChange(file);
    };

    const handleKeyDown = (e: React.KeyboardEvent) => {
        if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            document.getElementById(`file-${name}`)?.click();
        }
    };

    return (
        <div className="flex flex-col gap-2 mb-6">
            <label
                htmlFor={`file-${name}`}
                className="block text-sm font-medium text-brand-navy-700 mb-2"
            >
                {label}
                {required && <span className="text-red-500 ml-1 font-bold" aria-label="required">*</span>}
            </label>

            <div
                className={cn(
                    // Base container styles according to specifications
                    "border-2 border-dashed rounded-lg p-12 text-center transition-all duration-200 relative min-h-[128px]",
                    "cursor-pointer focus:outline-none focus:ring-2 focus:ring-brand-orange-500 focus:ring-offset-2",
                    isDragging
                        ? "border-brand-orange-500 bg-brand-orange-50"
                        : error
                            ? "border-red-500 bg-red-50"
                            : value
                                ? "border-brand-navy-500 bg-brand-navy-50"
                                : "border-gray-300 bg-gray-50 hover:border-gray-400"
                )}
                onDragOver={handleDragOver}
                onDragLeave={handleDragLeave}
                onDrop={handleDrop}
                onClick={() => document.getElementById(`file-${name}`)?.click()}
                onKeyDown={handleKeyDown}
                role="button"
                tabIndex={0}
                aria-label={`File upload area for ${label}. ${isDragging ? 'Dragging file' : value ? `File selected: ${value.name}` : 'Click to browse or drag and drop files'}`}
                aria-describedby={error ? `${name}-error` : undefined}
                aria-invalid={error ? 'true' : 'false'}
            >
                {error ? (
                    <div className="space-y-4">
                        <AlertCircle className="w-12 h-12 text-red-500 mx-auto" />
                        <p className="text-sm text-red-600 font-medium">
                            {error}
                        </p>
                    </div>
                ) : value ? (
                    <div className="space-y-4">
                        <CheckCircle className="w-12 h-12 text-green-500 mx-auto" />
                        <p className="text-sm font-medium text-brand-navy-700 truncate max-w-xs mx-auto">
                            {value.name}
                        </p>
                        <button
                            type="button"
                            onClick={(e) => {
                                e.stopPropagation();
                                onChange(null);
                            }}
                            className="text-sm text-red-600 hover:text-red-700 flex items-center justify-center gap-1 mx-auto transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-red-500 focus:ring-offset-2 rounded"
                            aria-label={`Remove file: ${value.name}`}
                        >
                            <X className="w-3 h-3" />
                            Remove file
                        </button>
                    </div>
                ) : (
                    <div className="space-y-4">
                        <Upload className={cn(
                            "w-12 h-12 mx-auto transition-colors duration-200",
                            isDragging ? "text-brand-orange-500" : "text-gray-400"
                        )} />
                        <p className="text-sm text-gray-600 leading-relaxed">
                            {isDragging
                                ? "Drop your file here"
                                : "Drag and drop your file here, or click to browse"
                            }
                        </p>
                        <button
                            type="button"
                            onClick={(e) => {
                                e.stopPropagation();
                                document.getElementById(`file-${name}`)?.click();
                            }}
                            className="text-sm font-medium text-brand-orange-500 hover:text-brand-orange-600 cursor-pointer transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-brand-orange-500 focus:ring-offset-2 rounded"
                            aria-label="Browse files"
                        >
                            Browse files
                        </button>
                    </div>
                )}

                <input
                    type="file"
                    name={name}
                    id={`file-${name}`}
                    accept={accept}
                    onChange={handleFileChange}
                    className="hidden"
                    required={required}
                    aria-label={`Upload ${label}`}
                />
            </div>

            {error && (
                <p
                    id={`${name}-error`}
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

export default FileUpload;
