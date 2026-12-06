import styled from 'styled-components';
import type { CardProps } from './Card.types';

// Main container for the Card component.
const CardContainer = styled.article<{
  $width?: string;
  $backgroundColor?: string;
  $textColor?: string;
  $borderRadius?: string;
  $disabled?: boolean;
}>`
  /* Make the card responsive. */
  width: ${({ $width }) => $width || '320px'};
  max-width: 100%;
  box-sizing: border-box;

  /* Apply spacing, border and rounded corners. */
  border: 1px solid #e2e8f0;
  border-radius: ${({ $borderRadius }) => $borderRadius || '12px'};

  overflow: hidden;

  /* Apply custom or disabled colours. */
  background-color: ${({ $backgroundColor, $disabled }) =>
    $disabled ? '#cccccc' : $backgroundColor || '#ffffff'};

  color: ${({ $textColor, $disabled }) => ($disabled ? '#666666' : $textColor || '#1e293b')};

  /* Make disabled cards visually distinct. */
  opacity: ${({ $disabled }) => ($disabled ? 0.6 : 1)};

  cursor: ${({ $disabled }) => ($disabled ? 'not-allowed' : 'default')};

  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.08);

  /* Adjust card width on smaller screens. */
  @media (max-width: 600px) {
    width: 100%;
  }
`;

// Image displayed at the top of the card.
const CardImage = styled.img`
  display: block;
  width: 100%;
  height: 180px;
  object-fit: cover;
`;

// Container for the card's text and button.
const CardContent = styled.div`
  padding: 20px;

  @media (max-width: 600px) {
    padding: 16px;
  }
`;

// Style the card heading.
const CardHeading = styled.h2`
  margin: 0 0 12px;
  font-family: Arial, sans-serif;
  font-size: 22px;
  line-height: 1.3;
`;

// Style the card description.
const CardDescription = styled.p`
  margin: 0 0 16px;
  font-family: Arial, sans-serif;
  font-size: 16px;
  line-height: 1.6;
`;

// Style the optional card button.
const CardButton = styled.button`
  padding: 10px 16px;
  border: none;
  border-radius: 6px;

  background-color: #2563eb;
  color: #ffffff;

  font-family: Arial, sans-serif;
  font-size: 14px;
  font-weight: 600;

  cursor: pointer;

  &:hover:not(:disabled) {
    background-color: #1d4ed8;
  }

  &:focus-visible {
    outline: 2px solid #1d4ed8;
    outline-offset: 3px;
  }

  &:disabled {
    background-color: #999999;
    color: #666666;
    cursor: not-allowed;
  }
`;

// Create our reusable Card React component.
export const Card = ({
  title,
  description,
  imageSrc,
  imageAlt = '',
  buttonText,
  onButtonClick,
  backgroundColor = '#ffffff',
  textColor = '#1e293b',
  width = '320px',
  borderRadius = '12px',
  disabled = false,
  ...rest
}: CardProps) => {
  return (
    <CardContainer
      $width={width}
      $backgroundColor={backgroundColor}
      $textColor={textColor}
      $borderRadius={borderRadius}
      $disabled={disabled}
      aria-disabled={disabled}
      {...rest}
    >
      {/* Display an image only when imageSrc is provided. */}
      {imageSrc && <CardImage src={imageSrc} alt={imageAlt} />}

      {/* Display the card's main content. */}
      <CardContent>
        <CardHeading>{title}</CardHeading>

        {/* Display a description when provided. */}
        {description && <CardDescription>{description}</CardDescription>}

        {/* Display a button when buttonText is provided. */}
        {buttonText && (
          <CardButton type="button" onClick={onButtonClick} disabled={disabled}>
            {buttonText}
          </CardButton>
        )}
      </CardContent>
    </CardContainer>
  );
};

export default Card;
