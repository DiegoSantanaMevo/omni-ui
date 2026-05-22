import React, { useRef, useState, useCallback, useId } from 'react';
import { UploadCloud, X, FileText } from 'lucide-react';
import { cn } from '@/utils/cn';

/**
 * Returns true if the file's MIME type or extension matches the accept string.
 * Handles comma-separated patterns like "image/*,.pdf,video/mp4".
 */
export function validateFileType(file: File, accept: string): boolean {
  if (!accept.trim()) return true;
  const patterns = accept.split(',').map((p) => p.trim().toLowerCase());
  const mimeType = file.type.toLowerCase();
  const extension = '.' + file.name.split('.').pop()?.toLowerCase();

  return patterns.some((pattern) => {
    if (pattern.endsWith('/*')) {
      // e.g. "image/*" → match any image/... MIME
      return mimeType.startsWith(pattern.replace('/*', '/'));
    }
    if (pattern.startsWith('.')) {
      // extension match
      return extension === pattern;
    }
    // exact MIME match
    return mimeType === pattern;
  });
}

/**
 * Returns true if the file size is within the allowed limit.
 * @param file - The file to validate
 * @param maxSize - Maximum allowed size in bytes
 */
export function validateFileSize(file: File, maxSize: number): boolean {
  return file.size <= maxSize;
}

function formatBytes(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

/**
 * A validation error for a rejected file
 */
export interface FileValidationError {
  file: File;
  reason: 'type' | 'size';
  message: string;
}

/**
 * Props for the FileDropZone component
 */
export interface FileDropZoneProps {
  /** Callback with the valid accepted files */
  onFilesSelected: (files: File[]) => void;
  /**
   * Accepted file types as a comma-separated accept string (e.g. "image/*,.pdf").
   * Empty string accepts all types.
   * @default ''
   */
  accept?: string;
  /**
   * Maximum file size in bytes. 0 means unlimited.
   * @default 0
   */
  maxSize?: number;
  /**
   * Allow selecting multiple files
   * @default false
   */
  multiple?: boolean;
  /** Disables the component */
  disabled?: boolean;
  /** Additional CSS classes */
  className?: string;
}

/**
 * FileDropZone provides a drag-and-drop area for file uploads with inline validation.
 *
 * @example
 * ```tsx
 * <FileDropZone
 *   onFilesSelected={setFiles}
 *   accept="image/*,.pdf"
 *   maxSize={5 * 1024 * 1024}  // 5 MB
 *   multiple
 * />
 * ```
 */
export const FileDropZone: React.FC<FileDropZoneProps> = ({
  onFilesSelected,
  accept = '',
  maxSize = 0,
  multiple = false,
  disabled = false,
  className,
}) => {
  const [isDragOver, setIsDragOver] = useState(false);
  const [errors, setErrors] = useState<FileValidationError[]>([]);
  const [accepted, setAccepted] = useState<File[]>([]);

  const inputRef = useRef<HTMLInputElement>(null);
  const id = useId();
  const inputId = `${id}-input`;

  const processFiles = useCallback(
    (fileList: FileList | File[]) => {
      const files = Array.from(fileList);
      const newErrors: FileValidationError[] = [];
      const valid: File[] = [];

      for (const file of files) {
        if (accept && !validateFileType(file, accept)) {
          newErrors.push({
            file,
            reason: 'type',
            message: `"${file.name}" has an unsupported file type.`,
          });
          continue;
        }
        if (maxSize > 0 && !validateFileSize(file, maxSize)) {
          newErrors.push({
            file,
            reason: 'size',
            message: `"${file.name}" exceeds the maximum size of ${formatBytes(maxSize)}.`,
          });
          continue;
        }
        valid.push(file);
      }

      setErrors(newErrors);
      setAccepted(valid);
      if (valid.length > 0) {
        onFilesSelected(valid);
      }
    },
    [accept, maxSize, onFilesSelected]
  );

  const handleDrop = useCallback(
    (e: React.DragEvent<HTMLDivElement>) => {
      e.preventDefault();
      setIsDragOver(false);
      if (disabled) return;
      processFiles(e.dataTransfer.files);
    },
    [disabled, processFiles]
  );

  const handleDragOver = useCallback(
    (e: React.DragEvent<HTMLDivElement>) => {
      e.preventDefault();
      if (!disabled) setIsDragOver(true);
    },
    [disabled]
  );

  const handleDragLeave = useCallback(() => {
    setIsDragOver(false);
  }, []);

  const handleInputChange = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      if (e.target.files) processFiles(e.target.files);
    },
    [processFiles]
  );

  const handleClick = useCallback(() => {
    if (!disabled) inputRef.current?.click();
  }, [disabled]);

  const handleKeyDown = useCallback(
    (e: React.KeyboardEvent) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        handleClick();
      }
    },
    [handleClick]
  );

  const removeAccepted = (index: number) => {
    setAccepted((prev) => prev.filter((_, i) => i !== index));
  };

  return (
    <div className={cn('w-full', className)}>
      {/* Hidden native file input — lives outside the interactive div to satisfy axe aria-prohibited-attr */}
      <input
        ref={inputRef}
        id={inputId}
        type="file"
        accept={accept || undefined}
        multiple={multiple}
        disabled={disabled}
        onChange={handleInputChange}
        className="sr-only"
        aria-hidden="true"
        tabIndex={-1}
      />

      {/* Drop zone */}
      <div
        role="button"
        tabIndex={disabled ? -1 : 0}
        aria-label="Drop files here or click to select"
        aria-disabled={disabled}
        onClick={handleClick}
        onKeyDown={handleKeyDown}
        onDrop={handleDrop}
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        className={cn(
          'flex flex-col items-center justify-center gap-3 rounded-xl border-2 border-dashed p-8 text-center transition-colors cursor-pointer',
          isDragOver
            ? 'border-primary-500 bg-primary-50'
            : 'border-gray-300 bg-white hover:border-gray-400',
          disabled && 'opacity-50 cursor-not-allowed bg-gray-50 hover:border-gray-300'
        )}
      >
        <UploadCloud
          className={cn(
            'w-10 h-10',
            isDragOver ? 'text-primary-500' : 'text-gray-400'
          )}
          aria-hidden="true"
        />
        <div>
          <p className="text-sm font-medium text-gray-700">
            Drop files here, or{' '}
            <span className="text-primary-600 underline">browse</span>
          </p>
          {accept && (
            <p className="mt-1 text-xs text-gray-400">
              Accepted: {accept}
            </p>
          )}
          {maxSize > 0 && (
            <p className="text-xs text-gray-400">
              Max size: {formatBytes(maxSize)}
            </p>
          )}
        </div>
      </div>

      {/* Accepted files list */}
      {accepted.length > 0 && (
        <ul className="mt-3 space-y-2" aria-label="Selected files">
          {accepted.map((file, i) => (
            <li
              key={i}
              className="flex items-center justify-between gap-2 rounded-lg border border-gray-200 bg-white px-3 py-2"
            >
              <div className="flex items-center gap-2 min-w-0">
                <FileText className="w-4 h-4 text-gray-400 shrink-0" aria-hidden="true" />
                <span className="text-sm text-gray-700 truncate">{file.name}</span>
                <span className="text-xs text-gray-400 shrink-0">
                  {formatBytes(file.size)}
                </span>
              </div>
              <button
                type="button"
                onClick={(e) => { e.stopPropagation(); removeAccepted(i); }}
                aria-label={`Remove ${file.name}`}
                className="p-0.5 rounded hover:bg-gray-100 text-gray-400 hover:text-gray-600 shrink-0"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            </li>
          ))}
        </ul>
      )}

      {/* Validation errors */}
      {errors.length > 0 && (
        <ul className="mt-2 space-y-1" aria-label="File errors" role="alert">
          {errors.map((err, i) => (
            <li key={i} className="text-xs text-red-600">
              {err.message}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

FileDropZone.displayName = 'FileDropZone';
