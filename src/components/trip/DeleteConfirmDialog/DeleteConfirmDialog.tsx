/**
 * =============================================================================
 * DELETE CONFIRMATION DIALOG COMPONENT
 * =============================================================================
 * 
 * A specialized modal for confirming trip deletion.
 * Prevents accidental data loss with clear warning and confirmation.
 * 
 * =============================================================================
 */

import React from 'react';
import { Modal, Button } from '../../common';
import { Trip } from '../../../types';
import './DeleteConfirmDialog.css';

interface DeleteConfirmDialogProps {
  /** Whether the dialog is open */
  isOpen: boolean;
  /** Callback to close the dialog */
  onClose: () => void;
  /** Callback when deletion is confirmed */
  onConfirm: () => void;
  /** Trip being deleted */
  trip: Trip | null;
}

/**
 * DeleteConfirmDialog component for trip deletion confirmation
 */
export const DeleteConfirmDialog: React.FC<DeleteConfirmDialogProps> = ({
  isOpen,
  onClose,
  onConfirm,
  trip,
}) => {
  if (!trip) return null;

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title="Delete Trip"
      size="small"
      footer={
        <>
          <Button variant="secondary" onClick={onClose}>
            Cancel
          </Button>
          <Button variant="danger" onClick={onConfirm}>
            Delete Trip
          </Button>
        </>
      }
    >
      <div className="delete-confirm">
        <span className="delete-confirm__icon">⚠️</span>
        <p className="delete-confirm__message">
          Are you sure you want to delete <strong>{trip.title}</strong>?
        </p>
        <p className="delete-confirm__warning">
          This will permanently remove the trip and all associated accommodations, 
          transportation, and activities. This action cannot be undone.
        </p>
      </div>
    </Modal>
  );
};
