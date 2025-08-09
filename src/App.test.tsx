import { render, screen } from '@testing-library/react';
import App from './App';

test('renders hello message', () => {
  render(<App />);
  const headingElement = screen.getByText(/Hello, TypeScript/i);
  expect(headingElement).toBeInTheDocument();
});
