import { render, screen } from '@testing-library/react';
import '@testing-library/jest-dom';
import { Label } from './Label';

// TEST 1: Verify that the Label is visible.
test('Label is visible on the screen', () => {
  render(<Label>Default Label</Label>);

  // Find the Label by its displayed text.
  const label = screen.getByText('Default Label');

  // Confirm that the Label is visible.
  expect(label).toBeVisible();
});

// TEST 2: Verify that the background changes when disabled.
test('Label background changes when disabled', () => {
  // Render the Label in its normal state.
  const { rerender } = render(<Label backgroundColor="#e0f2fe">Default Label</Label>);

  const label = screen.getByText('Default Label');

  // Check the normal background colour.
  expect(label).toHaveStyle({
    backgroundColor: '#e0f2fe',
  });

  // Change the Label to its disabled state.
  rerender(
    <Label backgroundColor="#e0f2fe" disabled>
      Default Label
    </Label>,
  );

  // Confirm that the disabled background is grey.
  expect(label).toHaveStyle({
    backgroundColor: '#cccccc',
  });

  // Confirm the disabled accessibility attribute.
  expect(label).toHaveAttribute('aria-disabled', 'true');

  // Confirm the disabled cursor.
  expect(label).toHaveStyle({
    cursor: 'not-allowed',
  });
});
