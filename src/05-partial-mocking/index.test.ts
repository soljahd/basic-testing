// Uncomment the code below and write your tests
// import { mockOne, mockTwo, mockThree, unmockedFunction } from './index.js';

vi.mock('./index.js', async () => {
  // const originalModule = await vi.importActual<typeof import('./index.js')>('./index.js');
});

describe('partial mocking', () => {
  afterAll(() => {
    vi.doUnmock('./index.js');
  });

  test('mockOne, mockTwo, mockThree should not log into console', () => {
    // Write your test here
  });

  test('unmockedFunction should log into console', () => {
    // Write your test here
  });
});
