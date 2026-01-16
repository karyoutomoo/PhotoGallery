import React from 'react';
import { render } from '@testing-library/react-native';

import LoadingPage from './Loading.component';

describe('LoadingPage Component', () => {
  it('should match snapshot', () => {
    const tree = render(
      <LoadingPage />
    ).toJSON();
    
    expect(tree).toMatchSnapshot();
  });
});