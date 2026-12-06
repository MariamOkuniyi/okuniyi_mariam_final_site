import { render, screen, fireEvent } from '@testing-library/react';
import { Button } from './Button';

// Verify that the button renders correctly.
test('renders the button with the correct text', () => {
  render(<Button>Click Me</Button>);

  expect(screen.getByRole('button', { name: 'Click Me' })).toBeInTheDocument();
});

// Verify that clicking the button triggers its action.
test('calls the onClick handler when clicked', () => {
  const handleClick = jest.fn();

  render(<Button onClick={handleClick}>Click Me</Button>);

  fireEvent.click(screen.getByRole('button', { name: 'Click Me' }));

  expect(handleClick).toHaveBeenCalledTimes(1);
});

// Verify that a disabled button cannot be clicked.
test('does not trigger onClick when disabled', () => {
  const handleClick = jest.fn();

  render(
    <Button disabled onClick={handleClick}>
      Disabled Button
    </Button>,
  );

  const button = screen.getByRole('button', {
    name: 'Disabled Button',
  });

  expect(button).toBeDisabled();

  fireEvent.click(button);

  expect(handleClick).not.toHaveBeenCalled();
});
