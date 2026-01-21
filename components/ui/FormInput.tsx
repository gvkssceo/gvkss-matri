import React from 'react';

interface FormInputProps {
  label: string;
  type?: string;
  id: string;
  value: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => void;
  required?: boolean;
  minLength?: number;
  placeholder?: string;
  className?: string;
  options?: { value: string; label: string }[];
  select?: boolean;
  textarea?: boolean;
  rows?: number;
  helperText?: string;
}

export default function FormInput({
  label,
  type = 'text',
  id,
  value,
  onChange,
  required = false,
  minLength,
  placeholder,
  className = '',
  options,
  select = false,
  textarea = false,
  rows = 4,
  helperText,
}: FormInputProps) {
  const baseInputClass = 'w-full px-4 py-2 border border-zinc-300 dark:border-zinc-700 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-zinc-800 text-zinc-900 dark:text-zinc-100';

  return (
    <div>
      <label htmlFor={id} className="block text-sm font-medium mb-2 text-zinc-300 dark:text-zinc-300">
        {label}
      </label>
      {select && options ? (
        <select
          id={id}
          value={value}
          onChange={onChange}
          className={`${baseInputClass} ${className}`}
          required={required}
        >
          {options.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
      ) : textarea ? (
        <textarea
          id={id}
          value={value}
          onChange={onChange}
          rows={rows}
          className={`${baseInputClass} ${className}`}
          required={required}
          minLength={minLength}
          placeholder={placeholder}
        />
      ) : (
        <input
          type={type}
          id={id}
          value={value}
          onChange={onChange}
          className={`${baseInputClass} ${className}`}
          required={required}
          minLength={minLength}
          placeholder={placeholder}
        />
      )}
      {helperText && (
        <p className="mt-1 text-xs text-zinc-500 dark:text-zinc-400">{helperText}</p>
      )}
    </div>
  );
}
