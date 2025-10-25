import React from 'react';
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import ToolbarButton from '../components/ToolbarButton'
import { act } from 'react-dom/test-utils';

test('ToolbarButton contains button and buttonName is displayed', () => {
  render(<ToolbarButton name='ToolbarButton' buttonName='Test' />);
  expect(screen.getByRole('button')).toBeInTheDocument();
  expect(screen.getByText('Test'));
});

test('ToolbarButton makes function call', () => {
  const onClick = jest.fn();
  render(<ToolbarButton name='ToolbarButton' onClick={onClick} />);
  act(() => {
    userEvent.click(screen.getByRole('button'));
  })
  expect(onClick).toHaveBeenCalledTimes(1);
});
