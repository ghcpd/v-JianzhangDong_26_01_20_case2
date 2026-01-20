/**
 * =============================================================================
 * SELECT COMPONENT
 * =============================================================================
 * 
 * A styled select dropdown component matching the Input component design.
 * Provides consistent form element styling throughout the application.
 * 
 * =============================================================================
 */

import React from 'react';
import './Select.css';

interface SelectOption {
  value: string;
  label: string;
}

interface SelectProps extends React.SelectHTMLAttributes<HTMLSelectElement> {
  /** Label text for the select */
  label?: string;
  /** Options for the select */
  options: SelectOption[];
  /** Error message to display */
  error?: string;
  /** Placeholder option text */
  placeholder?: string;
}

/**
 * Styled select component with label and error handling
 */
export const Select: React.FC<SelectProps> = ({
  label,
  options,
  error,
  placeholder,
  id,
  className = '',
  ...props
}) => {
  const selectId = id || `select-${Math.random().toString(36).substr(2, 9)}`;
  
  const selectClassName = [
    'select__field',
    error ? 'select__field--error' : '',
    className,
  ].filter(Boolean).join(' ');

  return (
    <div className="select">
      {label && (
        <label htmlFor={selectId} className="select__label">
          {label}
          {props.required && <span className="select__required">*</span>}
        </label>
      )}
      
      <select id={selectId} className={selectClassName} {...props}>
        {placeholder && (
          <option value="" disabled>
            {placeholder}
          </option>
        )}
        {options.map(option => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
      
      {error && <span className="select__error">{error}</span>}
    </div>
  );
};
