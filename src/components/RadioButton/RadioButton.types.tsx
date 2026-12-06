import type { InputHTMLAttributes } from 'react';

// Define the properties accepted by our RadioButton.
export interface RadioButtonProps extends Omit<
  InputHTMLAttributes<HTMLInputElement>,
  'type' | 'onChange'
> {
  // Text displayed beside the radio button.
  label: string;

  // Value identifying this radio button.
  value: string;

  // Group name for related radio buttons.
  name: string;

  // Determines whether the radio button is selected.
  checked?: boolean;

  // Custom background colour for the component.
  backgroundColor?: string;

  // Custom text colour for the label.
  textColor?: string;

  // Determines whether the radio button is disabled.
  disabled?: boolean;

  // Called when the user selects this radio button.
  onChange?: (value: string) => void;
}
