import { render, screen } from '@testing-library/react';
import '@testing-library/jest-dom';
import { Text } from './Text';

// TEST 1: Verify that the Text component is visible.
test('Text is visible on the screen', () => {
  render(<Text>Default Text</Text>);

  // Find the Text component by its displayed content.
  const text = screen.getByText('Default Text');

  // Confirm that the component is visible.
  expect(text).toBeVisible();
});

// TEST 2: Verify that the background changes when disabled.
test('Text background changes when disabled', () => {
  // Render the Text component in its normal state.
  const { rerender } = render(<Text backgroundColor="#f1f5f9">Default Text</Text>);

  const text = screen.getByText('Default Text');

  // Confirm the normal background colour.
  expect(text).toHaveStyle({
    backgroundColor: '#f1f5f9',
  });

  // Change the component to its disabled state.
  rerender(
    <Text backgroundColor="#f1f5f9" disabled>
      Default Text
    </Text>,
  );

  // Confirm that the background becomes grey.
  expect(text).toHaveStyle({
    backgroundColor: '#cccccc',
  });

  // Confirm the disabled accessibility attribute.
  expect(text).toHaveAttribute('aria-disabled', 'true');

  // Confirm that the cursor indicates a disabled state.
  expect(text).toHaveStyle({
    cursor: 'not-allowed',
  });
});
