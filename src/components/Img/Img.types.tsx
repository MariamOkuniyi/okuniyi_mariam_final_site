import type { ImgHTMLAttributes } from 'react';

// Define the properties accepted by our Img component.
export interface ImgProps extends Omit<ImgHTMLAttributes<HTMLImageElement>, 'width' | 'height'> {
  // URL or file path of the image to display.
  src: string;

  // Alternative text describing the image.
  alt: string;

  // Width of the image (e.g., "300px" or "100%").
  width?: string;

  // Height of the image (e.g., "200px" or "auto").
  height?: string;

  // Controls the roundness of the image corners.
  borderRadius?: string;

  // Custom background colour of the image container.
  backgroundColor?: string;

  // Determines whether the image appears disabled.
  disabled?: boolean;
}
