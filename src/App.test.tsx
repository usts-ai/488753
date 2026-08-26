import React from 'react';
import { render, screen } from '@testing-library/react';
import App from './App';

test('renders AxelParts brand', () => {
  render(<App />);
  const brands = screen.getAllByText(/Axel/i);
  expect(brands.length).toBeGreaterThan(0);
});
