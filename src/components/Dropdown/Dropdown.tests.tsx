import { render, screen } from '@testing-library/react';
import '@testing-library/jest-dom';
import { Dropdown } from './Dropdown';

// Sample options used for testing.
const testOptions = [
  { value: 'web', label: 'Web Development' },
  { value: 'qa', label: 'Software Testing' },
  { value: 'data', label: 'Data Analytics' },
];

// TEST 1: Verify that the Dropdown is visible.
test('Dropdown is visible on the screen', () => {
  render(<Dropdown options={testOptions} placeholder="Select a course" />);

  // Find the dropdown using its accessible role.
  const dropdown = screen.getByRole('combobox');

  // Confirm that the dropdown is visible.
  expect(dropdown).toBeVisible();

  // Confirm that the available options exist.
  expect(screen.getByRole('option', { name: 'Web Development' })).toBeInTheDocument();

  expect(screen.getByRole('option', { name: 'Software Testing' })).toBeInTheDocument();
});

// TEST 2: Verify that the background changes when disabled.
test('Dropdown background changes when disabled', () => {
  // Render the Dropdown in its normal state.
  const { rerender } = render(<Dropdown options={testOptions} backgroundColor="#ffffff" />);

  const dropdown = screen.getByRole('combobox');

  // Confirm the normal background colour.
  expect(dropdown).toHaveStyle({
    backgroundColor: '#ffffff',
  });

  // Render the same Dropdown in its disabled state.
  rerender(<Dropdown options={testOptions} backgroundColor="#ffffff" disabled />);

  // Confirm the disabled background is grey.
  expect(dropdown).toHaveStyle({
    backgroundColor: '#cccccc',
  });

  // Confirm that the dropdown is actually disabled.
  expect(dropdown).toBeDisabled();

  // Confirm the disabled cursor.
  expect(dropdown).toHaveStyle({
    cursor: 'not-allowed',
  });
});
