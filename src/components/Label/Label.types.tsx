import type { LabelHTMLAttributes, ReactNode } from 'react';

// This interface defines the properties accepted by our Label.
export interface LabelProps extends LabelHTMLAttributes<HTMLLabelElement> {
  // Text or content displayed inside the label.
  children?: ReactNode;

  // Custom background colour of the label.
  backgroundColor?: string;

  // Custom text colour of the label.
  textColor?: string;

  // Controls whether the label appears disabled.
  disabled?: boolean;
}
