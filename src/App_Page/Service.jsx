import { useReducer, useEffect } from 'react';
import { Container } from '../Componet'
import { initialState, paginationReducer } from '../Datas/user';
import usersData from '../Datas/data';

export default function Service() {
    useEffect(() => {
        document.title = "Service - One Creators: Leading the Way in Design,App, and Game Development."
    }, [])
    const [state, dispatch] = useReducer(paginationReducer, initialState);

    const fetchData = (page) => {
        dispatch({ type: 'FETCH_START' });

        try {
            const startIndex = (page - 1) * state.perPage;
            const paginatedData = usersData.slice(startIndex, startIndex + state.perPage);
            dispatch({ type: 'FETCH_SUCCESS', payload: paginatedData });
        } catch (error) {
            dispatch({ type: 'FETCH_FAILURE', payload: error.message });
        }
    };

    useEffect(() => {
        fetchData(state.page);
    }, [state.page]);

    const handlePageChange = (page) => {
        dispatch({ type: 'SET_PAGE', payload: page });
    };

    if (state.loading) return <div>Loading...</div>;
    if (state.error) return <div>Error: {state.error}</div>;

    return (
        <Container>
            <div>
                <ul>
                    {state.data.map((user) => (
                        <li key={user.id}>
                            {user.name} - {user.email} - {user.phone} - {user.address}
                        </li>
                    ))}
                </ul>
                <div>
                    <button
                        onClick={() => handlePageChange(state.page - 1)}
                        disabled={state.page === 1}
                    >
                        Previous
                    </button>
                    <span>Page {state.page}</span>
                    <button
                        onClick={() => handlePageChange(state.page + 1)}
                        disabled={state.page === Math.ceil(usersData.length / state.perPage)}
                    >
                        Next
                    </button>
                </div>
            </div>
        </Container>
    )
}
