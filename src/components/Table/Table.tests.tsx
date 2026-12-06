import { render, screen } from '@testing-library/react';
import '@testing-library/jest-dom';
import { Table } from './Table';

// Sample data used for testing our Table.
const testHeaders = ['Name', 'Course', 'Status'];

const testRows = [
  {
    cells: ['Mariam', 'Web Development', 'Active'],
  },
  {
    cells: ['John', 'Software Testing', 'Active'],
  },
];

// TEST 1: Verify that the Table is visible.
test('Table is visible on the screen', () => {
  render(<Table headers={testHeaders} rows={testRows} footer="Total Students: 2" />);

  // Find the Table using its accessible role.
  const table = screen.getByRole('table');

  // Confirm the Table is visible.
  expect(table).toBeVisible();

  // Confirm the table header and footer are displayed.
  expect(screen.getByText('Name')).toBeVisible();
  expect(screen.getByText('Total Students: 2')).toBeVisible();
});

// TEST 2: Verify the background changes when disabled.
test('Table background changes when disabled', () => {
  // Render the Table in its normal state.
  const { rerender } = render(
    <Table headers={testHeaders} rows={testRows} backgroundColor="#ffffff" />,
  );

  const table = screen.getByRole('table');

  // Confirm the normal background colour.
  expect(table).toHaveStyle({
    backgroundColor: '#ffffff',
  });

  // Change the Table to its disabled state.
  rerender(<Table headers={testHeaders} rows={testRows} backgroundColor="#ffffff" disabled />);

  // Confirm the disabled background is grey.
  expect(table).toHaveStyle({
    backgroundColor: '#cccccc',
  });

  // Confirm the disabled accessibility attribute.
  expect(table).toHaveAttribute('aria-disabled', 'true');

  // Confirm the disabled cursor.
  expect(table).toHaveStyle({
    cursor: 'not-allowed',
  });
});
