import '@testing-library/jest-dom';
import { render, screen } from '@testing-library/react';
import App from './App';

test('renders the main hero heading', () => {
  render(<App />);
  const heading = screen.getByText(/Reuseable UI Components/i);
  expect(heading).toBeInTheDocument();
});
