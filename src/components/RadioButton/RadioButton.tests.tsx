import { render, screen } from '@testing-library/react';
import '@testing-library/jest-dom';
import { RadioButton } from './RadioButton';

// TEST 1: Verify that the Radio Button is visible.
test('RadioButton is visible on the screen', () => {
  render(<RadioButton label="Web Development" value="web" name="course" />);

  // Find the radio button using its accessible role.
  const radioButton = screen.getByRole('radio', {
    name: 'Web Development',
  });

  // Confirm that the radio button is visible.
  expect(radioButton).toBeVisible();

  // Confirm that its label is displayed.
  expect(screen.getByText('Web Development')).toBeVisible();
});

// TEST 2: Verify the background changes when disabled.
test('RadioButton background changes when disabled', () => {
  // Render the Radio Button in its normal state.
  const { rerender } = render(
    <RadioButton label="Web Development" value="web" name="course" backgroundColor="#f1f5f9" />,
  );

  // Find the radio input.
  const radioButton = screen.getByRole('radio');

  // The background is applied to its parent label.
  const container = radioButton.closest('label');

  // Confirm that the container exists.
  expect(container).not.toBeNull();

  // Confirm the normal background colour.
  expect(container).toHaveStyle({
    backgroundColor: '#f1f5f9',
  });

  // Render the Radio Button in its disabled state.
  rerender(
    <RadioButton
      label="Web Development"
      value="web"
      name="course"
      backgroundColor="#f1f5f9"
      disabled
    />,
  );

  // Confirm that the background changes to grey.
  expect(container).toHaveStyle({
    backgroundColor: '#cccccc',
  });

  // Confirm that the radio input is disabled.
  expect(radioButton).toBeDisabled();

  // Confirm that the cursor indicates a disabled state.
  expect(container).toHaveStyle({
    cursor: 'not-allowed',
  });
});
