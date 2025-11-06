import React from 'react';
import { render, screen } from '@testing-library/react';

// Mock the component modules so App can be required without pulling in axios
// (StudentForm and StudentList import axios and can break Jest with ESM).
jest.mock('./components/StudentForm', () => () => <div data-testid="mock-form" />);
jest.mock('./components/StudentList', () => () => <div data-testid="mock-list" />);

// Now require App after the above mocks have been registered
const App = require('./App').default;

test('renders app header', () => {
  render(<App />);
  const headerElement = screen.getByText(/student management system/i);
  expect(headerElement).toBeInTheDocument();
});
