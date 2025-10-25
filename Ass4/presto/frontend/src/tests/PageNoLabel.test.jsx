import React from 'react';
import { render, screen } from '@testing-library/react'
import PageNoLabel from '../components/EditComponents/PageNoLabel';

test('PageNoLabel renders and correct number displayed', () => {
  render(<PageNoLabel pageNo={0}/>);
  expect(screen.getByText('1')).toBeInTheDocument();
});
