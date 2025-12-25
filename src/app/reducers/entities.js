import {
    ORDERS_LOAD_REQUEST, ORDERS_LOAD_SUCCESS, ORDERS_LOAD_FAILURE,
    CUSTOMERS_LOAD_REQUEST, CUSTOMERS_LOAD_SUCCESS, CUSTOMERS_LOAD_FAILURE,
    SET_ORDER_FILTERS, SET_CUSTOMER_FILTERS,
    UI_SET_MESSAGE, UI_CLEAR_MESSAGE,
    UI_OPEN_CONFIRM_DELETE, UI_CLOSE_CONFIRM_DELETE,
} from 'app/constants/actionTypes';

const initialState = {
    orders: { items: [], total: 0, loading: false, error: null },
    customers: { items: [], total: 0, loading: false, error: null },
    orderFilters: { dateFrom: '', dateTo: '', minTotal: '', maxTotal: '', page: 1, pageSize: 5 },
    customerFilters: { nameQuery: '', idMin: '', page: 1, pageSize: 5 },
    ui: { message: null, confirmDelete: null },
};

export default function entities(state = initialState, action) {
    switch (action.type) {
        case SET_ORDER_FILTERS:
            return { ...state, orderFilters: { ...state.orderFilters, ...action.payload } };

        case SET_CUSTOMER_FILTERS:
            return { ...state, customerFilters: { ...state.customerFilters, ...action.payload } };

        case ORDERS_LOAD_REQUEST:
            return { ...state, orders: { ...state.orders, loading: true, error: null } };

        case ORDERS_LOAD_SUCCESS:
            return {
                ...state,
                orders: { ...state.orders, loading: false, error: null, items: action.payload.items, total: action.payload.total },
            };

        case ORDERS_LOAD_FAILURE:
            return { ...state, orders: { ...state.orders, loading: false, error: action.payload } };

        case CUSTOMERS_LOAD_REQUEST:
            return { ...state, customers: { ...state.customers, loading: true, error: null } };

        case CUSTOMERS_LOAD_SUCCESS:
            return {
                ...state,
                customers: { ...state.customers, loading: false, error: null, items: action.payload.items, total: action.payload.total },
            };

        case CUSTOMERS_LOAD_FAILURE:
            return { ...state, customers: { ...state.customers, loading: false, error: action.payload } };

        case UI_SET_MESSAGE:
            return { ...state, ui: { ...state.ui, message: action.payload } };

        case UI_CLEAR_MESSAGE:
            return { ...state, ui: { ...state.ui, message: null } };

        case UI_OPEN_CONFIRM_DELETE:
            return { ...state, ui: { ...state.ui, confirmDelete: action.payload } };

        case UI_CLOSE_CONFIRM_DELETE:
            return { ...state, ui: { ...state.ui, confirmDelete: null } };

        default:
            return state;
    }
}
