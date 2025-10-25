import React from 'react';
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import RegisterTextInput from '../components/RegisterComponents/RegisterTextInput';
import { act } from 'react-dom/test-utils';

test('RegisterTextInput renders', () => {
  render(<RegisterTextInput/>);
  expect(screen.getByRole('textbox')).toBeInTheDocument();
});

test('RegisterTextInput calls function onChange', () => {
  const onChange = jest.fn();
  render(<RegisterTextInput onChange={onChange}/>);
  act(() => {
    userEvent.type(screen.getByRole('textbox'), 'test');
  })
  expect(onChange).toHaveBeenCalledTimes(4);
});

test('RegisterTextInput calls function onKeyDown', () => {
  const onKeyDown = jest.fn();
  render(<RegisterTextInput onKeyDown={onKeyDown}/>);
  act(() => {
    userEvent.type(screen.getByRole('textbox'), 'test');
  })
  expect(onKeyDown).toHaveBeenCalledTimes(4);
});
