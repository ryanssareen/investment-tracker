import * as React from 'react';

/**
 * ErrorMessage — from investment-tracker@0.1.0.
 */
export interface ErrorMessageProps {
  title?: string;
  message: string;
  onRetry?: () => void;
  className?: string;
}

export declare const ErrorMessage: React.ComponentType<ErrorMessageProps>;
