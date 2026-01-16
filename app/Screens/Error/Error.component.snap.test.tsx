import React from 'react';
import { render } from '@testing-library/react-native';

import ErrorPage from './Error.component';

describe('ErrorPage Component', () => {
  it('should match snapshot', () => {
    const mockOnRetry = jest.fn();
    
    const tree = render(
      <ErrorPage onRetry={mockOnRetry} />
    ).toJSON();
    
    expect(tree).toMatchSnapshot();
  });
});