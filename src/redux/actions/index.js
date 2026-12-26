import axios from 'axios';
import {
  CLEAR_ERROR,
  CLEAR_USERS,
  GET_REPOS,
  GET_USER,
  SEARCH_USERS,
  SET_LOADING,
  LOGS_ERROR,
} from './types';

const API_URL = 'https://api.github.com';

export const setLoading = () => ({
  type: SET_LOADING,
});

export const clearError = () => ({
  type: CLEAR_ERROR,
});

// The API is used without a token, so GitHub limits how many requests each
// visitor can make and answers with 403 or 429 once the limit is reached.
export const getErrorMessage = (error) => {
  const status = error.response && error.response.status;

  if (status === 403 || status === 429) {
    return 'GitHub limits how many searches you can make. Please wait a few minutes and try again.';
  }
  if (status === 404) {
    return 'That GitHub user was not found.';
  }
  return 'Could not get the data from GitHub. Please try again.';
};

const logError = (error) => ({
  type: LOGS_ERROR,
  payload: getErrorMessage(error),
});

export const searchUsers = (text) => async (dispatch) => {
  try {
    dispatch(setLoading());

    const res = await axios.get(
      `${API_URL}/search/users?q=${encodeURIComponent(text)}`,
    );

    dispatch({
      type: SEARCH_USERS,
      payload: res.data.items,
    });
  } catch (error) {
    dispatch(logError(error));
  }
};

export const getUser = (username) => async (dispatch) => {
  try {
    dispatch(setLoading());

    const res = await axios.get(
      `${API_URL}/users/${encodeURIComponent(username)}`,
    );

    dispatch({
      type: GET_USER,
      payload: res.data,
    });
  } catch (error) {
    dispatch(logError(error));
  }
};

export const getUserRepos = (username) => async (dispatch) => {
  try {
    const res = await axios.get(
      `${API_URL}/users/${encodeURIComponent(username)}/repos?per_page=5&sort=created&direction=desc`,
    );

    dispatch({
      type: GET_REPOS,
      payload: res.data,
    });
  } catch (error) {
    dispatch(logError(error));
  }
};

export const clearUsers = () => ({
  type: CLEAR_USERS,
});
