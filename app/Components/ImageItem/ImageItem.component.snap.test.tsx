import React from 'react';
import { render } from '@testing-library/react-native';

import ImageItem from './ImageItem.component';

jest
.mock('react-native-vector-icons/FontAwesome', () => {
  return (props: any) => {
    return <>{`Icon: ${props.name}`}</>;
  };
}).mock('../../Utils/Image.utils', () => ({
  resizeImage: (uri: string) => uri,
}));

describe('ImageItem Component', () => {
  it('renders correctly and matches snapshot', () => {
    const tree = render(<ImageItem uri="http://example.com/image.jpg" author="John Doe" />).toJSON();
    
    expect(tree).toMatchSnapshot();
  });
});
