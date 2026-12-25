import * as React from 'react';

/**
 * EmptyState — from investment-tracker@0.1.0.
 */
export interface EmptyStateProps {
  icon?: React.ReactNode;
  title: string;
  description?: string;
  action?: React.ReactNode;
  className?: string;
}

export declare const EmptyState: React.ComponentType<EmptyStateProps>;
