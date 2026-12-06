import type { SelectHTMLAttributes } from 'react';

// Defines one option displayed inside the dropdown.
export interface DropdownOption {
  // The value stored when the option is selected.
  value: string;

  // The text displayed to the user.
  label: string;

  // Allows an individual option to be disabled.
  disabled?: boolean;
}

// Defines the properties accepted by our Dropdown.
export interface DropdownProps extends Omit<SelectHTMLAttributes<HTMLSelectElement>, 'onChange'> {
  // List of options displayed in the dropdown.
  options: DropdownOption[];

  // Placeholder displayed before an option is selected.
  placeholder?: string;

  // Background colour of the dropdown.
  backgroundColor?: string;

  // Text colour of the dropdown.
  textColor?: string;

  // Whether the dropdown is disabled.
  disabled?: boolean;

  // Function called when the selected value changes.
  onChange?: (value: string) => void;
}
