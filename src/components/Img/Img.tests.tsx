import { render, screen } from '@testing-library/react';
import '@testing-library/jest-dom';
import { Img } from './Img';

// TEST 1: Verify that the image is visible.
test('Img is visible on the screen', () => {
  render(
    <Img src="https://placehold.co/600x400" alt="Sample landscape" width="300px" height="200px" />,
  );

  // Find the image using its accessible role and alt text.
  const image = screen.getByRole('img', {
    name: 'Sample landscape',
  });

  // Confirm that the image element is visible.
  expect(image).toBeVisible();

  // Confirm that the correct image source is assigned.
  expect(image).toHaveAttribute('src', 'https://placehold.co/600x400');
});

// TEST 2: Verify that the background changes when disabled.
test('Img background changes when disabled', () => {
  // Render the image in its normal state.
  const { rerender } = render(
    <Img src="https://placehold.co/600x400" alt="Sample landscape" backgroundColor="#f1f5f9" />,
  );

  const image = screen.getByRole('img', {
    name: 'Sample landscape',
  });

  // Confirm the normal background colour.
  expect(image).toHaveStyle({
    backgroundColor: '#f1f5f9',
  });

  // Render the image in its disabled state.
  rerender(
    <Img
      src="https://placehold.co/600x400"
      alt="Sample landscape"
      backgroundColor="#f1f5f9"
      disabled
    />,
  );

  // Confirm that the background changes to grey.
  expect(image).toHaveStyle({
    backgroundColor: '#cccccc',
  });

  // Confirm the disabled accessibility attribute.
  expect(image).toHaveAttribute('aria-disabled', 'true');

  // Confirm the disabled cursor.
  expect(image).toHaveStyle({
    cursor: 'not-allowed',
  });
});
