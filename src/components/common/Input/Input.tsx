/**
 * =============================================================================
 * INPUT COMPONENT
 * =============================================================================
 * 
 * A styled form input component with label, error states, and various types.
 * Follows the application's design system for consistent form styling.
 * 
 * Features:
 * - Text, date, time, email, textarea support
 * - Error state with message display
 * - Optional helper text
 * - Accessible label association
 * 
 * =============================================================================
 */

import React from 'react';
import './Input.css';

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  /** Label text for the input */
  label?: string;
  /** Error message to display */
  error?: string;
  /** Helper text below the input */
  helperText?: string;
  /** Whether to render as textarea */
  multiline?: boolean;
  /** Number of rows for textarea */
  rows?: number;
}

/**
 * Styled input component with label and error handling
 */
export const Input: React.FC<InputProps> = ({
  label,
  error,
  helperText,
  multiline = false,
  rows = 3,
  id,
  className = '',
  ...props
}) => {
  const inputId = id || `input-${Math.random().toString(36).substr(2, 9)}`;
  
  const inputClassName = [
    'input__field',
    error ? 'input__field--error' : '',
    className,
  ].filter(Boolean).join(' ');

  return (
    <div className="input">
      {label && (
        <label htmlFor={inputId} className="input__label">
          {label}
          {props.required && <span className="input__required">*</span>}
        </label>
      )}
      
      {multiline ? (
        <textarea
          id={inputId}
          className={inputClassName}
          rows={rows}
          {...(props as React.TextareaHTMLAttributes<HTMLTextAreaElement>)}
        />
      ) : (
        <input
          id={inputId}
          className={inputClassName}
          {...props}
        />
      )}
      
      {error && <span className="input__error">{error}</span>}
      {helperText && !error && <span className="input__helper">{helperText}</span>}
    </div>
  );
};
