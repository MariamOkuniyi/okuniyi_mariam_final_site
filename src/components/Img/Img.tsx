import styled from 'styled-components';
import type { ImgProps } from './Img.types';

// Create a styled HTML image element.
const StyledImage = styled.img<{
  $width?: string;
  $height?: string;
  $borderRadius?: string;
  $backgroundColor?: string;
  $disabled?: boolean;
}>`
  /* Make the image responsive. */
  display: block;
  width: ${({ $width }) => $width || '100%'};
  max-width: 100%;
  height: ${({ $height }) => $height || 'auto'};

  /* Maintain image proportions within its dimensions. */
  object-fit: cover;
  box-sizing: border-box;

  /* Apply customizable rounded corners. */
  border-radius: ${({ $borderRadius }) => $borderRadius || '8px'};

  /* Apply the default or disabled background colour. */
  background-color: ${({ $backgroundColor, $disabled }) =>
    $disabled ? '#cccccc' : $backgroundColor || '#f1f5f9'};

  /* Give disabled images a faded appearance. */
  opacity: ${({ $disabled }) => ($disabled ? 0.5 : 1)};

  /* Display the disabled cursor when appropriate. */
  cursor: ${({ $disabled }) => ($disabled ? 'not-allowed' : 'default')};

  /* Add a subtle border around the image. */
  border: 1px solid #e2e8f0;

  /* Adjust styling on smaller screens. */
  @media (max-width: 600px) {
    max-width: 100%;
    height: auto;
  }
`;

// Create our reusable Img React component.
export const Img = ({
  src,
  alt,
  width = '100%',
  height = 'auto',
  borderRadius = '8px',
  backgroundColor = '#f1f5f9',
  disabled = false,
  ...rest
}: ImgProps) => {
  return (
    <StyledImage
      src={src}
      alt={alt}
      $width={width}
      $height={height}
      $borderRadius={borderRadius}
      $backgroundColor={backgroundColor}
      $disabled={disabled}
      aria-disabled={disabled}
      {...rest}
    />
  );
};

export default Img;
