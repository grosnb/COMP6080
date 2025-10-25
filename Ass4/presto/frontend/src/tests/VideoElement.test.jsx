import React from 'react';
import { render, screen } from '@testing-library/react'
import { act } from 'react-dom/test-utils';
import VideoElement from '../components/EditComponents/VideoElement';

test('VideoElement renders', () => {
  act(() => {
    render(<VideoElement data={{ url: 'https://www.youtube.com/embed/7Qr-CxmYMrU?si=re3F1kX3f6MG7CB4' }} />);
  });
  expect(screen.getByTestId('video-test')).toBeInTheDocument();
});

test('VideoElement clickable', () => {
  act(() => {
    render(<VideoElement data={{ url: 'https://www.youtube.com/embed/7Qr-CxmYMrU?si=re3F1kX3f6MG7CB4' }} />);
  });
  act(() => {
    screen.getByTestId('video-test').click();
  });
});
