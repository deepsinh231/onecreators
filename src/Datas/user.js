const initialState = {
    data: [],
    loading: false,
    error: null,
    page: 1,
    perPage: 10,
  };
  
  const paginationReducer = (state, action) => {
    switch (action.type) {
      case 'FETCH_START':
        return { ...state, loading: true, error: null };
      case 'FETCH_SUCCESS':
        return { ...state, loading: false, data: action.payload };
      case 'FETCH_FAILURE':
        return { ...state, loading: false, error: action.payload };
      case 'SET_PAGE':
        return { ...state, page: action.payload };
      default:
        return state;
    }
  };
  
  export { initialState, paginationReducer };
  