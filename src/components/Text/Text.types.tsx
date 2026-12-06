import type { HTMLAttributes, ReactNode } from 'react';

// This interface defines the properties accepted by our Text component.
export interface TextProps extends Omit<HTMLAttributes<HTMLParagraphElement>, 'color'> {
  // Text or content displayed inside the component.
  children?: ReactNode;

  // Custom background colour.
  backgroundColor?: string;

  // Custom text colour.
  textColor?: string;

  // Font size in pixels, for example: "16px" or "20px".
  fontSize?: string;

  // Controls whether the Text appears disabled.
  disabled?: boolean;
}
