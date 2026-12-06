import { render, screen } from '@testing-library/react';
import '@testing-library/jest-dom';
import { HeroImage } from './HeroImage';

// TEST 1: Verify that the Hero Image is visible.
test('HeroImage is visible on the screen', () => {
  render(
    <HeroImage
      src="https://placehold.co/1200x500"
      alt="Beautiful mountain landscape"
      title="Explore Beautiful Destinations"
      description="Discover amazing places."
    />,
  );

  // Find the Hero Image using its heading.
  const heading = screen.getByRole('heading', {
    name: 'Explore Beautiful Destinations',
  });

  // Confirm that the heading is visible.
  expect(heading).toBeVisible();

  // Confirm that the image exists and is visible.
  const image = screen.getByRole('img', {
    name: 'Beautiful mountain landscape',
  });

  expect(image).toBeVisible();

  // Confirm that the description is displayed.
  expect(screen.getByText('Discover amazing places.')).toBeVisible();
});

// TEST 2: Verify the background changes when disabled.
test('HeroImage background changes when disabled', () => {
  // Render the Hero Image in its normal state.
  const { rerender } = render(
    <HeroImage
      src="https://placehold.co/1200x500"
      alt="Beautiful mountain landscape"
      title="Explore Beautiful Destinations"
      backgroundColor="#1e293b"
      data-testid="hero-image"
    />,
  );

  // Find the main Hero Image container.
  const hero = screen.getByTestId('hero-image');

  // Confirm the normal background colour.
  expect(hero).toHaveStyle({
    backgroundColor: '#1e293b',
  });

  // Render the Hero Image in its disabled state.
  rerender(
    <HeroImage
      src="https://placehold.co/1200x500"
      alt="Beautiful mountain landscape"
      title="Explore Beautiful Destinations"
      backgroundColor="#1e293b"
      disabled
      data-testid="hero-image"
    />,
  );

  // Confirm that the background changes to grey.
  expect(hero).toHaveStyle({
    backgroundColor: '#cccccc',
  });

  // Confirm the disabled accessibility attribute.
  expect(hero).toHaveAttribute('aria-disabled', 'true');

  // Confirm the disabled cursor.
  expect(hero).toHaveStyle({
    cursor: 'not-allowed',
  });
});
