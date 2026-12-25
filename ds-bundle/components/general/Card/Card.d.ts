import * as React from 'react';

/**
 * Card — from investment-tracker@0.1.0.
 */
export interface CardProps {
  variant?: "default" | "bordered";
  className?: string;
  id?: string;
  style?: CSSProperties;
  children?: React.ReactNode;
}

export declare const Card: React.ComponentType<CardProps>;
