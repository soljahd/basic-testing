import axios from 'axios';
import { throttledGetDataFromApi } from './index';

jest.mock('axios');
jest.mock('lodash', () => ({ throttle: (fn: any) => fn }));

describe('throttledGetDataFromApi', () => {
  const mockGet = jest.fn();

  beforeEach(() => {
    (axios.create as jest.Mock).mockImplementation(() => ({
      get: mockGet,
    }));
  });

  test('should create instance with provided base url', async () => {
    mockGet.mockResolvedValueOnce({ data: {} });
    await throttledGetDataFromApi('/todos/1');
    expect(axios.create).toHaveBeenCalledWith({
      baseURL: 'https://jsonplaceholder.typicode.com',
    });
  });

  test('should perform request to correct provided url', async () => {
    mockGet.mockResolvedValueOnce({ data: {} });
    await throttledGetDataFromApi('/todos/1');
    expect(mockGet).toHaveBeenCalledWith('/todos/1');
  });

  test('should return response data', async () => {
    const mockData = { userId: 1, id: 1, title: 'Test', completed: false };
    mockGet.mockResolvedValueOnce({ data: mockData });
    const result = await throttledGetDataFromApi('/todos/1');
    expect(result).toEqual(mockData);
  });
});
