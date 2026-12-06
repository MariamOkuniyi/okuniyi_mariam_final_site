import { render, screen } from '@testing-library/react';
import '@testing-library/jest-dom';
import { Card } from './Card';

// TEST 1: Verify that the Card is visible.
test('Card is visible on the screen', () => {
  render(
    <Card
      title="Explore Canada"
      description="Discover beautiful destinations."
      imageSrc="https://placehold.co/600x400"
      imageAlt="Canadian landscape"
      buttonText="Learn More"
    />,
  );

  // Confirm that the Card heading is visible.
  const heading = screen.getByRole('heading', {
    name: 'Explore Canada',
  });

  expect(heading).toBeVisible();

  // Confirm that the description is visible.
  expect(screen.getByText('Discover beautiful destinations.')).toBeVisible();

  // Confirm that the image is present.
  expect(
    screen.getByRole('img', {
      name: 'Canadian landscape',
    }),
  ).toBeVisible();

  // Confirm that the button is visible.
  expect(
    screen.getByRole('button', {
      name: 'Learn More',
    }),
  ).toBeVisible();
});

// TEST 2: Verify the background changes when disabled.
test('Card background changes when disabled', () => {
  // Render the Card in its normal state.
  const { rerender } = render(
    <Card
      title="Explore Canada"
      buttonText="Learn More"
      backgroundColor="#ffffff"
      data-testid="card"
    />,
  );

  // Find the Card container.
  const card = screen.getByTestId('card');

  // Confirm the normal background colour.
  expect(card).toHaveStyle({
    backgroundColor: '#ffffff',
  });

  // Render the same Card in its disabled state.
  rerender(
    <Card
      title="Explore Canada"
      buttonText="Learn More"
      backgroundColor="#ffffff"
      disabled
      data-testid="card"
    />,
  );

  // Confirm that the background changes to grey.
  expect(card).toHaveStyle({
    backgroundColor: '#cccccc',
  });

  // Confirm the disabled accessibility attribute.
  expect(card).toHaveAttribute('aria-disabled', 'true');

  // Confirm the disabled cursor.
  expect(card).toHaveStyle({
    cursor: 'not-allowed',
  });

  // Confirm that the Card button is disabled.
  expect(
    screen.getByRole('button', {
      name: 'Learn More',
    }),
  ).toBeDisabled();
});
