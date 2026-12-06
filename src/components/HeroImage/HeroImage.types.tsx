import type { HTMLAttributes } from 'react';

// Define the properties accepted by our HeroImage component.
export interface HeroImageProps extends HTMLAttributes<HTMLElement> {
  // URL or file path of the hero image.
  src: string;

  // Alternative text describing the image.
  alt: string;

  // Main heading displayed over the image.
  title: string;

  // Description displayed below the heading.
  description?: string;

  // Width of the hero image container.
  width?: string;

  // Height of the hero image container.
  height?: string;

  // Background colour used behind the image.
  backgroundColor?: string;

  // Text colour for the heading and description.
  textColor?: string;

  // Controls the roundness of the container corners.
  borderRadius?: string;

  // Determines whether the component appears disabled.
  disabled?: boolean;
}
