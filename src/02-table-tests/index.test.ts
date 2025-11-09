import { simpleCalculator, Action } from './index';

const testCases = [
  {
    name: 'should add two numbers',
    a: 6,
    b: 2,
    action: Action.Add,
    expected: 8,
  },
  {
    name: 'should subtract two numbers',
    a: 6,
    b: 2,
    action: Action.Subtract,
    expected: 4,
  },
  {
    name: 'should multiply two numbers',
    a: 6,
    b: 2,
    action: Action.Multiply,
    expected: 12,
  },
  {
    name: 'should divide two numbers',
    a: 6,
    b: 2,
    action: Action.Divide,
    expected: 3,
  },
  {
    name: 'should exponentiate two numbers',
    a: 6,
    b: 2,
    action: Action.Exponentiate,
    expected: 36,
  },
  {
    name: 'should return null for invalid action',
    a: 6,
    b: 2,
    action: 'add',
    expected: null,
  },
  {
    name: 'should return null for invalid arguments',
    a: '6',
    b: '2',
    action: Action.Add,
    expected: null,
  },
];

describe('simpleCalculator', () => {
  test.each(testCases)('$name', ({ a, b, action, expected }) => {
    const result = simpleCalculator({ a, b, action });
    expect(result).toBe(expected);
  });
});
