import axios from 'axios';
import { searchUsers } from '../redux/actions/index';
import * as types from '../redux/actions/types';

jest.mock('axios');

describe('searchUsers', () => {
  let dispatch;

  beforeEach(() => {
    dispatch = jest.fn();
    axios.get.mockReset();
  });

  it('should search without sending a token', async () => {
    const items = [{ id: 1, login: 'octocat' }];
    axios.get.mockResolvedValue({ data: { items } });

    await searchUsers('octo cat')(dispatch);

    expect(axios.get.mock.calls).toEqual([
      ['https://api.github.com/search/users?q=octo%20cat'],
    ]);
    expect(dispatch).toHaveBeenNthCalledWith(1, { type: types.SET_LOADING });
    expect(dispatch).toHaveBeenLastCalledWith({
      type: types.SEARCH_USERS,
      payload: items,
    });
  });

  it('should explain the GitHub limit', async () => {
    axios.get.mockRejectedValue({ response: { status: 403 } });

    await searchUsers('octocat')(dispatch);

    expect(dispatch).toHaveBeenLastCalledWith({
      type: types.LOGS_ERROR,
      payload: expect.stringContaining('GitHub limits'),
    });
  });

  it('should report an error when there is no response', async () => {
    axios.get.mockRejectedValue(new Error('Network Error'));

    await searchUsers('octocat')(dispatch);

    expect(dispatch).toHaveBeenLastCalledWith({
      type: types.LOGS_ERROR,
      payload: expect.stringContaining('Could not get the data'),
    });
  });
});
