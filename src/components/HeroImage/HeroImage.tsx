import styled from 'styled-components';
import type { HeroImageProps } from './HeroImage.types';

// Main container for the Hero Image.
const HeroContainer = styled.section<{
  $width?: string;
  $height?: string;
  $backgroundColor?: string;
  $borderRadius?: string;
  $disabled?: boolean;
}>`
  position: relative;
  display: flex;
  align-items: center;
  justify-content: center;

  /* Make the Hero Image responsive. */
  width: ${({ $width }) => $width || '100%'};
  max-width: 100%;
  height: ${({ $height }) => $height || '400px'};
  min-height: 250px;
  box-sizing: border-box;

  /* Apply custom or disabled background colour. */
  background-color: ${({ $backgroundColor, $disabled }) =>
    $disabled ? '#cccccc' : $backgroundColor || '#1e293b'};

  border-radius: ${({ $borderRadius }) => $borderRadius || '12px'};

  /* Keep the image inside the rounded corners. */
  overflow: hidden;

  /* Apply the disabled appearance. */
  opacity: ${({ $disabled }) => ($disabled ? 0.5 : 1)};

  cursor: ${({ $disabled }) => ($disabled ? 'not-allowed' : 'default')};

  /* Adjust the layout for smaller screens. */
  @media (max-width: 600px) {
    height: 300px;
    min-height: 250px;
  }
`;

// Image displayed behind the Hero content.
const HeroBackground = styled.img`
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;

  /* Fill the Hero area without stretching the image. */
  object-fit: cover;
`;

// Dark overlay to improve text readability.
const HeroOverlay = styled.div`
  position: absolute;
  inset: 0;
  background-color: rgba(0, 0, 0, 0.45);
`;

// Container for the heading and description.
const HeroContent = styled.div<{
  $textColor?: string;
  $disabled?: boolean;
}>`
  position: relative;
  z-index: 1;

  width: 100%;
  max-width: 800px;
  padding: 24px;
  box-sizing: border-box;

  text-align: center;

  color: ${({ $textColor, $disabled }) => ($disabled ? '#666666' : $textColor || '#ffffff')};

  @media (max-width: 600px) {
    padding: 16px;
  }
`;

// Style the Hero heading.
const HeroHeading = styled.h1`
  margin: 0 0 12px;
  font-family: Arial, sans-serif;
  font-size: clamp(24px, 4vw, 42px);
  line-height: 1.2;
`;

// Style the Hero description.
const HeroDescription = styled.p`
  margin: 0;
  font-family: Arial, sans-serif;
  font-size: clamp(14px, 2vw, 18px);
  line-height: 1.6;
`;

// Create the reusable HeroImage React component.
export const HeroImage = ({
  src,
  alt,
  title,
  description,
  width = '100%',
  height = '400px',
  backgroundColor = '#1e293b',
  textColor = '#ffffff',
  borderRadius = '12px',
  disabled = false,
  ...rest
}: HeroImageProps) => {
  return (
    <HeroContainer
      $width={width}
      $height={height}
      $backgroundColor={backgroundColor}
      $borderRadius={borderRadius}
      $disabled={disabled}
      aria-disabled={disabled}
      {...rest}
    >
      {/* Display the background image. */}
      <HeroBackground src={src} alt={alt} />

      {/* Add a dark overlay for better readability. */}
      <HeroOverlay aria-hidden="true" />

      {/* Display the Hero heading and description. */}
      <HeroContent $textColor={textColor} $disabled={disabled}>
        <HeroHeading>{title}</HeroHeading>

        {description && <HeroDescription>{description}</HeroDescription>}
      </HeroContent>
    </HeroContainer>
  );
};

export default HeroImage;
