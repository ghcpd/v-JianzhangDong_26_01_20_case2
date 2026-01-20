/**
 * =============================================================================
 * BUTTON COMPONENT
 * =============================================================================
 * 
 * A versatile, reusable button component with multiple variants and sizes.
 * Follows the travel theme color palette and provides consistent styling
 * across the application.
 * 
 * Design Decisions:
 * - Primary: Ocean blue (#4A90A4) - main call-to-action
 * - Secondary: Light gray outline - secondary actions
 * - Danger: Coral red (#E74C3C) - destructive actions
 * - Ghost: Transparent with hover effect - subtle actions
 * 
 * Sizing:
 * - Small: Compact for inline actions
 * - Medium: Default size for most buttons
 * - Large: Emphasized actions, mobile-friendly
 * 
 * =============================================================================
 */

import React from 'react';
import './Button.css';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  /** Visual variant of the button */
  variant?: 'primary' | 'secondary' | 'danger' | 'ghost';
  /** Size of the button */
  size?: 'small' | 'medium' | 'large';
  /** Whether the button should take full width */
  fullWidth?: boolean;
  /** Icon to display before the text */
  icon?: React.ReactNode;
  /** Loading state */
  isLoading?: boolean;
}

/**
 * Button component with multiple variants and sizes
 */
export const Button: React.FC<ButtonProps> = ({
  children,
  variant = 'primary',
  size = 'medium',
  fullWidth = false,
  icon,
  isLoading = false,
  className = '',
  disabled,
  ...props
}) => {
  const classNames = [
    'btn',
    `btn--${variant}`,
    `btn--${size}`,
    fullWidth ? 'btn--full-width' : '',
    isLoading ? 'btn--loading' : '',
    className,
  ].filter(Boolean).join(' ');

  return (
    <button
      className={classNames}
      disabled={disabled || isLoading}
      {...props}
    >
      {isLoading ? (
        <span className="btn__spinner" />
      ) : (
        <>
          {icon && <span className="btn__icon">{icon}</span>}
          {children}
        </>
      )}
    </button>
  );
};
