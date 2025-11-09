import { generateLinkedList } from './index';

describe('generateLinkedList', () => {
  test('should generate linked list from values 1', () => {
    const result = generateLinkedList(['value1', 'value2', 'value3']);
    const linkedList = {
      next: {
        next: {
          next: {
            next: null,
            value: null,
          },
          value: 'value3',
        },
        value: 'value2',
      },
      value: 'value1',
    };
    expect(result).toStrictEqual(linkedList);
  });

  test('should generate linked list from values 2', () => {
    const result = generateLinkedList(['value1', 'value2', 'value3']);
    expect(result).toMatchSnapshot();
  });
});
