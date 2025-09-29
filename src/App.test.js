import { render, screen } from '@testing-library/react';
import App from './Todo';

test('renders learn react link', () => {
  render(<Todo />);
  const linkElement = screen.getByText(/learn react/i);
  expect(linkElement).toBeInTheDocument();
});
