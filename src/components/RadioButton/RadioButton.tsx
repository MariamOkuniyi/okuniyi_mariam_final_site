import styled from 'styled-components';
import type { ChangeEvent } from 'react';
import type { RadioButtonProps } from './RadioButton.types';

// Style the container that holds the radio button and label.
const RadioContainer = styled.label<{
  $backgroundColor?: string;
  $textColor?: string;
  $disabled?: boolean;
}>`
  display: inline-flex;
  align-items: center;
  gap: 10px;

  /* Make the component responsive. */
  max-width: 100%;
  box-sizing: border-box;

  /* Add spacing and rounded corners. */
  padding: 10px 14px;
  border-radius: 8px;

  /* Use custom colours or disabled colours. */
  background-color: ${({ $backgroundColor, $disabled }) =>
    $disabled ? '#cccccc' : $backgroundColor || '#f1f5f9'};

  color: ${({ $textColor, $disabled }) => ($disabled ? '#666666' : $textColor || '#1e293b')};

  /* Change the cursor when disabled. */
  cursor: ${({ $disabled }) => ($disabled ? 'not-allowed' : 'pointer')};

  opacity: ${({ $disabled }) => ($disabled ? 0.7 : 1)};

  /* Adjust spacing on small screens. */
  @media (max-width: 600px) {
    padding: 8px 10px;
    font-size: 14px;
  }
`;

// Style the actual radio input.
const StyledRadio = styled.input`
  width: 18px;
  height: 18px;
  margin: 0;
  accent-color: #2563eb;
  cursor: inherit;

  &:focus-visible {
    outline: 2px solid #2563eb;
    outline-offset: 3px;
  }
`;

// Style the text displayed beside the radio button.
const RadioText = styled.span`
  font-family: Arial, sans-serif;
  font-size: 16px;

  @media (max-width: 600px) {
    font-size: 14px;
  }
`;

// Create our reusable RadioButton React component.
export const RadioButton = ({
  label,
  value,
  name,
  checked,
  backgroundColor,
  textColor,
  disabled = false,
  onChange,
  ...rest
}: RadioButtonProps) => {
  // Send the selected value to the parent component.
  const handleChange = (event: ChangeEvent<HTMLInputElement>) => {
    onChange?.(event.target.value);
  };

  return (
    <RadioContainer $backgroundColor={backgroundColor} $textColor={textColor} $disabled={disabled}>
      {/* The native radio input handles selection and grouping. */}
      <StyledRadio
        type="radio"
        value={value}
        name={name}
        checked={checked}
        disabled={disabled}
        onChange={handleChange}
        {...rest}
      />

      {/* Display the text associated with the radio input. */}
      <RadioText>{label}</RadioText>
    </RadioContainer>
  );
};

export default RadioButton;
