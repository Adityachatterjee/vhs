import { render, screen } from '@testing-library/react';
import App from './App';

test('renders VITALIS Healthcare Services', () => {
  render(<App />);
  const linkElement = screen.getAllByText(/VITALIS/i)[0];
  expect(linkElement).toBeInTheDocument();
});
