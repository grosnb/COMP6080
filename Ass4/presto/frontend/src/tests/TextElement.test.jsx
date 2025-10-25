import React from 'react';
import { render, screen } from '@testing-library/react'
import TextElement from '../components/EditComponents/TextElement';

test('TextElement renders and text is shown', () => {
  render(<TextElement data={{
    fontFamily: 'Arial',
    fontSize: '1',
    fontColour: 'black',
    text: 'test'
  }} />);
  expect(screen.getByText('test')).toBeInTheDocument();
});

test('TextElement has correct fontFamily', () => {
  render(<TextElement data={{
    fontFamily: 'Arial',
    fontSize: '1',
    fontColour: 'black',
    text: 'test'
  }} />);
  expect(screen.getByText('test')).toHaveStyle('fontFamily: Arial');
});

test('TextElement has correct fontColour', () => {
  render(<TextElement data={{
    fontFamily: 'Arial',
    fontSize: '1',
    fontColour: 'black',
    text: 'test'
  }} />);
  expect(screen.getByText('test')).toHaveStyle('color: black');
});

test('TextElement has correct fontSize', () => {
  render(<TextElement data={{
    fontFamily: 'Arial',
    fontSize: '1',
    fontColour: 'black',
    text: 'test'
  }} />);
  expect(screen.getByText('test')).toHaveStyle('fontSize: 1em');
});
