import React from 'react';
import { expect, rs, test } from '@rstest/core';
import { render } from '@testing-library/react';
import App from './App';

rs.mock('./components/map', () => ({ default: () => null }));

test('renders the property tax application', () => {
  const { getByText } = render(<App />);
  expect(getByText('NYC Property Tax Rate - Class 1')).toBeTruthy();
});
