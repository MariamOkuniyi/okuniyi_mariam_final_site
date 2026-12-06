import styled from 'styled-components';
import type { TextProps } from './Text.types';

// Create a styled paragraph using Styled Components.
// The $ prefix prevents custom styling props from
// being passed directly to the HTML element.
const StyledText = styled.p<{
  $backgroundColor?: string;
  $textColor?: string;
  $fontSize?: string;
  $disabled?: boolean;
}>`
  /* Default appearance of the Text component */
  display: block;
  max-width: 100%;
  box-sizing: border-box;
  padding: 12px 16px;
  margin: 0;
  border-radius: 6px;
  line-height: 1.6;
  overflow-wrap: anywhere;

  /* Customizable background colour */
  background-color: ${({ $backgroundColor, $disabled }) =>
    $disabled ? '#cccccc' : $backgroundColor || '#f1f5f9'};

  /* Customizable text colour */
  color: ${({ $textColor, $disabled }) => ($disabled ? '#666666' : $textColor || '#1e293b')};

  /* Customizable font size */
  font-size: ${({ $fontSize }) => $fontSize || '16px'};

  /* Disabled appearance and cursor */
  cursor: ${({ $disabled }) => ($disabled ? 'not-allowed' : 'default')};

  opacity: ${({ $disabled }) => ($disabled ? 0.7 : 1)};

  /* Responsive styling for mobile screens */
  @media (max-width: 600px) {
    font-size: 14px;
    padding: 10px 12px;
  }
`;

// Reusable React Text component.
export const Text = ({
  children = 'Default Text',
  backgroundColor,
  textColor,
  fontSize,
  disabled = false,
  ...rest
}: TextProps) => {
  return (
    <StyledText
      $backgroundColor={backgroundColor}
      $textColor={textColor}
      $fontSize={fontSize}
      $disabled={disabled}
      aria-disabled={disabled}
      {...rest}
    >
      {children}
    </StyledText>
  );
};

export default Text;
