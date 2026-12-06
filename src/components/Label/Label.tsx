import styled from 'styled-components';
import type { LabelProps } from './Label.types';

// Create a styled HTML label using Styled Components.
// The $ prefix prevents custom styling props from
// being passed directly to the HTML element.
const StyledLabel = styled.label<{
  $backgroundColor?: string;
  $textColor?: string;
  $disabled?: boolean;
}>`
  /* Default appearance of the label */
  display: inline-block;
  max-width: 100%;
  box-sizing: border-box;
  padding: 10px 16px;
  border-radius: 6px;
  font-size: 16px;
  font-weight: 500;

  /* Allow users to customize the colours */
  background-color: ${({ $backgroundColor, $disabled }) =>
    $disabled ? '#cccccc' : $backgroundColor || '#e0f2fe'};

  color: ${({ $textColor, $disabled }) => ($disabled ? '#666666' : $textColor || '#1e3a8a')};

  /* Change the cursor when disabled */
  cursor: ${({ $disabled }) => ($disabled ? 'not-allowed' : 'default')};

  /* Visually distinguish the disabled state */
  opacity: ${({ $disabled }) => ($disabled ? 0.7 : 1)};

  /* Responsive styling for smaller screens */
  @media (max-width: 600px) {
    font-size: 14px;
    padding: 8px 12px;
    overflow-wrap: anywhere;
  }
`;

// Reusable React Label component.
export const Label = ({
  children = 'Default Label',
  backgroundColor,
  textColor,
  disabled = false,
  htmlFor,
  ...rest
}: LabelProps) => {
  return (
    <StyledLabel
      $backgroundColor={backgroundColor}
      $textColor={textColor}
      $disabled={disabled}
      htmlFor={disabled ? undefined : htmlFor}
      aria-disabled={disabled}
      {...rest}
    >
      {children}
    </StyledLabel>
  );
};

export default Label;
