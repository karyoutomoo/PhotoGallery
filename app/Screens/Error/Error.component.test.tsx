import { render, fireEvent } from '@testing-library/react-native';

import ErrorPage from './Error.component';

describe('ErrorPage Component', () => {
  it('should call onRetry when retry button is pressed', () => {
    const mockOnRetry = jest.fn();
    const { getByText } = render(<ErrorPage onRetry={mockOnRetry}/>);

    const retryButton = getByText('Retry');
    fireEvent.press(retryButton);

    expect(mockOnRetry).toHaveBeenCalledTimes(1);
  });
});
