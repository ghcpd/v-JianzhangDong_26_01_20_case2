/**
 * =============================================================================
 * CARD COMPONENT
 * =============================================================================
 * 
 * A versatile card component for displaying trip summaries and content blocks.
 * Provides consistent styling for content containers throughout the app.
 * 
 * Variants:
 * - Default: White background with subtle shadow
 * - Elevated: Stronger shadow for emphasis
 * - Outlined: Border instead of shadow
 * 
 * =============================================================================
 */

import React from 'react';
import './Card.css';

interface CardProps {
  /** Card content */
  children: React.ReactNode;
  /** Visual variant */
  variant?: 'default' | 'elevated' | 'outlined';
  /** Whether card is interactive (hover effects) */
  interactive?: boolean;
  /** Click handler for interactive cards */
  onClick?: () => void;
  /** Additional CSS classes */
  className?: string;
}

/**
 * Card component for content containers
 */
export const Card: React.FC<CardProps> = ({
  children,
  variant = 'default',
  interactive = false,
  onClick,
  className = '',
}) => {
  const classNames = [
    'card',
    `card--${variant}`,
    interactive ? 'card--interactive' : '',
    className,
  ].filter(Boolean).join(' ');

  return (
    <div
      className={classNames}
      onClick={interactive ? onClick : undefined}
      role={interactive ? 'button' : undefined}
      tabIndex={interactive ? 0 : undefined}
    >
      {children}
    </div>
  );
};
