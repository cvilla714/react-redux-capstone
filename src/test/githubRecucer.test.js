import { LOGS_ERROR } from '../redux/actions/types';
import githubReducer from '../redux/reducers/githubReducer';

describe('githubReducer', () => {
  it('should return the initial state', () => {
    expect(githubReducer(undefined, {})).toEqual({
      users: [],
      user: {},
      repos: [],
      loading: false,
      error: '',
    });
  });

  it('should stop loading and keep the message when a request fails', () => {
    const state = githubReducer(
      { loading: true, error: '' },
      { type: LOGS_ERROR, payload: 'Something failed' },
    );
    expect(state).toEqual({ loading: false, error: 'Something failed' });
  });
});
