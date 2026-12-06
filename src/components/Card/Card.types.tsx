import type { HTMLAttributes } from 'react';

// Define the properties accepted by our Card component.
export interface CardProps extends Omit<HTMLAttributes<HTMLElement>, 'title'> {
  // Main heading displayed inside the card.
  title: string;

  // Description displayed below the heading.
  description?: string;

  // Optional image displayed at the top of the card.
  imageSrc?: string;

  // Alternative text describing the image.
  imageAlt?: string;

  // Optional text displayed on the card button.
  buttonText?: string;

  // Function called when the card button is clicked.
  onButtonClick?: () => void;

  // Custom background colour of the card.
  backgroundColor?: string;

  // Custom text colour of the card.
  textColor?: string;

  // Width of the card, such as "300px" or "100%".
  width?: string;

  // Roundness of the card corners.
  borderRadius?: string;

  // Determines whether the card is disabled.
  disabled?: boolean;
}
