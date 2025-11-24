// appReducer.js

export const SET_USER = 'SET_USER';
export const LOGOUT = 'LOGOUT';
export const UPDATE_PREFERENCES = 'UPDATE_PREFERENCES';
export const SET_LOADING = 'SET_LOADING';

export const appReducer = (state, action) => {
  switch (action.type) {
    case SET_USER:
      return { ...state, user: action.payload, isAuthenticated: true, isLoading: false };
    case LOGOUT:
      return { ...state, user: null, isAuthenticated: false, isLoading: false };
    case UPDATE_PREFERENCES:
      return { ...state, preferences: action.payload };
    case SET_LOADING:
      return { ...state, isLoading: action.payload };
    default:
      console.error(`Unhandled action type: ${action.type}`);
      return state;
  }
};
