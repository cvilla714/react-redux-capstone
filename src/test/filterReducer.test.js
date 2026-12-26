import { CLEAR_USERS } from '../redux/actions/types';
import filterReducer, { initialState } from '../redux/reducers/filterReducer';

describe('filter reducer', () => {
  it('should return the initial state', () => {
    expect(filterReducer(null, {})).toEqual(initialState);
  });

  it('should reset the filter when the users are cleared', () => {
    expect(filterReducer('octo', { type: CLEAR_USERS })).toEqual(initialState);
  });
});
