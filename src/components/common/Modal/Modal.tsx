/**
 * =============================================================================
 * MODAL COMPONENT
 * =============================================================================
 * 
 * A reusable modal dialog component for forms, confirmations, and content display.
 * Uses portal to render outside the main component tree for proper layering.
 * 
 * Features:
 * - Keyboard accessibility (Escape to close)
 * - Click outside to close
 * - Smooth animations
 * - Flexible content areas (header, body, footer)
 * 
 * =============================================================================
 */

import React, { useEffect, useCallback } from 'react';
import './Modal.css';

interface ModalProps {
  /** Whether the modal is visible */
  isOpen: boolean;
  /** Callback when modal should close */
  onClose: () => void;
  /** Modal title */
  title?: string;
  /** Modal content */
  children: React.ReactNode;
  /** Footer content (typically buttons) */
  footer?: React.ReactNode;
  /** Size of the modal */
  size?: 'small' | 'medium' | 'large';
  /** Whether to show close button in header */
  showCloseButton?: boolean;
}

/**
 * Modal component for dialogs and forms
 */
export const Modal: React.FC<ModalProps> = ({
  isOpen,
  onClose,
  title,
  children,
  footer,
  size = 'medium',
  showCloseButton = true,
}) => {
  // Handle escape key press
  const handleEscape = useCallback((e: KeyboardEvent) => {
    if (e.key === 'Escape') {
      onClose();
    }
  }, [onClose]);

  // Handle click outside modal
  const handleOverlayClick = (e: React.MouseEvent<HTMLDivElement>) => {
    if (e.target === e.currentTarget) {
      onClose();
    }
  };

  // Add/remove escape key listener
  useEffect(() => {
    if (isOpen) {
      document.addEventListener('keydown', handleEscape);
      document.body.style.overflow = 'hidden'; // Prevent body scroll
    }
    return () => {
      document.removeEventListener('keydown', handleEscape);
      document.body.style.overflow = 'unset';
    };
  }, [isOpen, handleEscape]);

  if (!isOpen) return null;

  return (
    <div className="modal-overlay" onClick={handleOverlayClick}>
      <div className={`modal modal--${size}`} role="dialog" aria-modal="true">
        {/* Modal Header */}
        {(title || showCloseButton) && (
          <div className="modal__header">
            {title && <h2 className="modal__title">{title}</h2>}
            {showCloseButton && (
              <button
                className="modal__close"
                onClick={onClose}
                aria-label="Close modal"
              >
                ×
              </button>
            )}
          </div>
        )}

        {/* Modal Body */}
        <div className="modal__body">
          {children}
        </div>

        {/* Modal Footer */}
        {footer && (
          <div className="modal__footer">
            {footer}
          </div>
        )}
      </div>
    </div>
  );
};
