import React from 'react';
import { render, screen } from '@testing-library/react'
import ImageElement from '../components/EditComponents/ImageElement';

test('ImageElement renders', () => {
  render(<ImageElement data={{
    base64: 'data:image/gif;base64,R0lGODlhAQABAIAAAAUEBAAAACwAAAAAAQABAAACAkQBADs=', description: 'test'
  }} />);
  expect(screen.getByRole('img')).toBeInTheDocument();
});

test('ImageElement displays correct image', () => {
  render(<ImageElement data={{
    base64: 'data:image/gif;base64,R0lGODlhAQABAIAAAAUEBAAAACwAAAAAAQABAAACAkQBADs=', description: 'test'
  }} />);
  expect(screen.getByRole('img')).toHaveAttribute('src', 'data:image/gif;base64,R0lGODlhAQABAIAAAAUEBAAAACwAAAAAAQABAAACAkQBADs=');
});

test('ImageElement has correct alt tag', () => {
  render(<ImageElement data={{
    base64: 'data:image/gif;base64,R0lGODlhAQABAIAAAAUEBAAAACwAAAAAAQABAAACAkQBADs=', description: 'test'
  }} />);
  expect(screen.getByRole('img')).toHaveAttribute('alt', 'test');
});
