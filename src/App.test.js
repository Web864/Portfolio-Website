import { render, screen } from '@testing-library/react';
import { HelmetProvider } from 'react-helmet-async';
import App from './App';

test('renders the home page hero and primary navigation', () => {
  render(
    <HelmetProvider>
      <App />
    </HelmetProvider>
  );
  expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent(/real inquiries/i);
  expect(screen.getByRole('navigation', { name: 'Main' })).toBeInTheDocument();
  expect(screen.getAllByText('ProspectAI').length).toBeGreaterThan(0);
});
