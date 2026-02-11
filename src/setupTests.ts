// jest-dom adds custom jest matchers for asserting on DOM nodes.
// allows you to do things like:
// expect(element).toHaveTextContent(/react/i)
// learn more: https://github.com/testing-library/jest-dom
import '@testing-library/jest-dom';
import React from 'react';

// Mock the react-spring animations
jest.mock('@react-spring/web', () => {
  const actual = jest.requireActual('@react-spring/web');
  return {
    ...actual,
    useSpring: jest.fn(() => [
      { 
        number: {
          get: () => 0,
          to: (fn) => fn(0)
        } 
      },
      {
        start: jest.fn(),
        stop: jest.fn(),
        pause: jest.fn(),
        resume: jest.fn(),
      },
    ]),
    animated: {
      div: ({ children, ...props }) => React.createElement('div', props, children),
      span: ({ children, ...props }) => React.createElement('span', props, children),
    },
  };
});
