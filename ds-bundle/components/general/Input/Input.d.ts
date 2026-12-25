import * as React from 'react';

/**
 * Input — from investment-tracker@0.1.0.
 * @replaces input
 */
export interface InputProps {
  label?: string;
  error?: string;
  className?: string;
  id?: string;
  style?: CSSProperties;
  children?: React.ReactNode;
}

export declare const Input: React.ComponentType<InputProps>;
