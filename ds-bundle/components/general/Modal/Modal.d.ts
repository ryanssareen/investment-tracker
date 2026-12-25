import * as React from 'react';

/**
 * Modal — from investment-tracker@0.1.0.
 * @replaces dialog
 */
export interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  title?: string;
  children: React.ReactNode;
}

export declare const Modal: React.ComponentType<ModalProps>;
