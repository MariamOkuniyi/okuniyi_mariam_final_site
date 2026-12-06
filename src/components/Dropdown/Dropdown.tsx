import styled from 'styled-components';
import type { ChangeEvent } from 'react';
import type { DropdownProps } from './Dropdown.types';

// Create a styled HTML select element.
const StyledDropdown = styled.select<{
  $backgroundColor?: string;
  $textColor?: string;
  $disabled?: boolean;
}>`
  /* Make the dropdown responsive. */
  width: 100%;
  max-width: 350px;
  min-height: 44px;
  box-sizing: border-box;

  /* Add spacing and rounded corners. */
  padding: 10px 14px;
  border: 1px solid #94a3b8;
  border-radius: 8px;

  /* Style the text. */
  font-family: Arial, sans-serif;
  font-size: 16px;

  /* Apply custom colours or disabled colours. */
  background-color: ${({ $backgroundColor, $disabled }) =>
    $disabled ? '#cccccc' : $backgroundColor || '#ffffff'};

  color: ${({ $textColor, $disabled }) => ($disabled ? '#666666' : $textColor || '#1e293b')};

  /* Change the cursor when disabled. */
  cursor: ${({ $disabled }) => ($disabled ? 'not-allowed' : 'pointer')};

  /* Make the disabled state visually clear. */
  opacity: ${({ $disabled }) => ($disabled ? 0.7 : 1)};

  /* Highlight the dropdown when focused. */
  &:focus-visible {
    outline: 2px solid #2563eb;
    outline-offset: 2px;
  }

  /* Adjust spacing on smaller screens. */
  @media (max-width: 600px) {
    max-width: 100%;
    padding: 10px;
    font-size: 14px;
  }
`;

// Create the reusable Dropdown React component.
export const Dropdown = ({
  options,
  placeholder = 'Select an option',
  backgroundColor,
  textColor,
  disabled = false,
  onChange,
  defaultValue,
  value,
  ...rest
}: DropdownProps) => {
  // Handle changes to the selected option.
  const handleChange = (event: ChangeEvent<HTMLSelectElement>) => {
    // Send the selected value to the parent component.
    onChange?.(event.target.value);
  };

  return (
    <StyledDropdown
      $backgroundColor={backgroundColor}
      $textColor={textColor}
      $disabled={disabled}
      disabled={disabled}
      onChange={handleChange}
      value={value}
      defaultValue={value === undefined ? (defaultValue ?? '') : undefined}
      {...rest}
    >
      {/* Display the placeholder as the first option. */}
      <option value="" disabled>
        {placeholder}
      </option>

      {/* Generate the available dropdown options. */}
      {options.map((option) => (
        <option key={option.value} value={option.value} disabled={option.disabled}>
          {option.label}
        </option>
      ))}
    </StyledDropdown>
  );
};

export default Dropdown;
