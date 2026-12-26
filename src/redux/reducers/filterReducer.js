import { CLEAR_USERS, FILTER_BY_NAME } from '../actions/types';

export const initialState = null;

export default (state = initialState, action) => {
  switch (action.type) {
    case FILTER_BY_NAME:
      return action.payload;
    case CLEAR_USERS:
      return initialState;
    default:
      return state;
  }
};
