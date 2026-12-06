import { render, screen, fireEvent } from '@testing-library/react';
import App from './App';

// Reset the browser route before each test.
beforeEach(() => {
  window.history.pushState({}, '', '/');
});

// Verify that the portfolio homepage renders.
test('renders the portfolio homepage', () => {
  render(<App />);

  expect(
    screen.getByRole('heading', {
      name: /Mariam Okuniyi/i,
      level: 1,
    }),
  ).toBeInTheDocument();
});

// Verify that all navigation links are displayed.
test('renders all portfolio navigation links', () => {
  render(<App />);

  expect(screen.getByRole('link', { name: 'Home' })).toBeInTheDocument();

  expect(screen.getByRole('link', { name: 'Work' })).toBeInTheDocument();

  expect(screen.getByRole('link', { name: 'Skills' })).toBeInTheDocument();

  expect(screen.getByRole('link', { name: 'Resources' })).toBeInTheDocument();

  expect(screen.getByRole('link', { name: 'Developer Setup' })).toBeInTheDocument();
});

// Verify navigation using the Explore My Work button.
test('navigates to the Work page', () => {
  render(<App />);

  fireEvent.click(screen.getByRole('button', { name: /Explore My Work/i }));

  expect(
    screen.getByRole('heading', {
      name: /Featured Projects/i,
    }),
  ).toBeInTheDocument();
});

// Verify navigation to the Skills page.
test('navigates to the Skills page', () => {
  render(<App />);

  fireEvent.click(screen.getByRole('link', { name: 'Skills' }));

  expect(
    screen.getByRole('heading', {
      name: /Skills & Technologies/i,
    }),
  ).toBeInTheDocument();
});

// Verify navigation to the Resources page.
test('navigates to the Resources page', () => {
  render(<App />);

  fireEvent.click(screen.getByRole('link', { name: 'Resources' }));

  expect(
    screen.getByRole('heading', {
      name: /Developer Resources/i,
    }),
  ).toBeInTheDocument();
});

// Verify navigation to the Developer Setup page.
test('navigates to the Developer Setup page', () => {
  render(<App />);

  fireEvent.click(screen.getByRole('link', { name: 'Developer Setup' }));

  expect(
    screen.getByRole('heading', {
      name: 'Developer Setup',
      level: 1,
    }),
  ).toBeInTheDocument();
});
