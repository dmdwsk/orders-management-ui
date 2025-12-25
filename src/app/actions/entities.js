import {
    ORDERS_LOAD_REQUEST, ORDERS_LOAD_SUCCESS, ORDERS_LOAD_FAILURE,
    CUSTOMERS_LOAD_REQUEST, CUSTOMERS_LOAD_SUCCESS, CUSTOMERS_LOAD_FAILURE,
    SET_ORDER_FILTERS, SET_CUSTOMER_FILTERS,
    UI_SET_MESSAGE, UI_CLEAR_MESSAGE,
    UI_OPEN_CONFIRM_DELETE, UI_CLOSE_CONFIRM_DELETE,
} from 'app/constants/actionTypes';

import { fetchOrders, fetchCustomers } from 'misc/requests/entitiesApi';
import { getOrders, getCustomers, saveOrders, saveCustomers } from 'misc/storage/entitiesStorage';

const FILTERS_ORDERS_KEY = 'filters_orders';
const FILTERS_CUSTOMERS_KEY = 'filters_customers';


export const setOrderFilters = (nextFilters) => ({ type: SET_ORDER_FILTERS, payload: nextFilters });
export const setCustomerFilters = (nextFilters) => ({ type: SET_CUSTOMER_FILTERS, payload: nextFilters });


export const uiSetMessage = (text) => ({ type: UI_SET_MESSAGE, payload: text });
export const uiClearMessage = () => ({ type: UI_CLEAR_MESSAGE });

export const openConfirmDelete = (payload) => ({ type: UI_OPEN_CONFIRM_DELETE, payload }); // {type,id}
export const closeConfirmDelete = () => ({ type: UI_CLOSE_CONFIRM_DELETE });


export const initFiltersFromStorage = () => (dispatch, getState) => {
    const savedOrders = localStorage.getItem(FILTERS_ORDERS_KEY);
    const savedCustomers = localStorage.getItem(FILTERS_CUSTOMERS_KEY);

    const ordersDefault = getState().entities.orderFilters;
    const customersDefault = getState().entities.customerFilters;

    dispatch(setOrderFilters(savedOrders ? JSON.parse(savedOrders) : ordersDefault));
    dispatch(setCustomerFilters(savedCustomers ? JSON.parse(savedCustomers) : customersDefault));
};


export const loadOrders = () => async (dispatch, getState) => {
    const filters = getState().entities.orderFilters;

    dispatch({ type: ORDERS_LOAD_REQUEST });
    try {
        const res = await fetchOrders(filters); // {items,total,page,pageSize}
        dispatch({ type: ORDERS_LOAD_SUCCESS, payload: { items: res.items, total: res.total } });
    } catch (e) {
        dispatch({ type: ORDERS_LOAD_FAILURE, payload: 'Failed to load orders' });
    }
};

export const loadCustomers = () => async (dispatch, getState) => {
    const filters = getState().entities.customerFilters;

    dispatch({ type: CUSTOMERS_LOAD_REQUEST });
    try {
        const res = await fetchCustomers(filters);
        dispatch({ type: CUSTOMERS_LOAD_SUCCESS, payload: { items: res.items, total: res.total } });
    } catch (e) {
        dispatch({ type: CUSTOMERS_LOAD_FAILURE, payload: 'Failed to load customers' });
    }
};


export const applyFilters = () => async (dispatch, getState) => {
    const { orderFilters, customerFilters } = getState().entities;

    localStorage.setItem(FILTERS_ORDERS_KEY, JSON.stringify(orderFilters));
    localStorage.setItem(FILTERS_CUSTOMERS_KEY, JSON.stringify(customerFilters));

    await Promise.all([dispatch(loadOrders()), dispatch(loadCustomers())]);
};


export const confirmDeleteEntity = (payload) => (dispatch) => {
    dispatch(openConfirmDelete(payload));
};

export const performDeleteEntity = () => async (dispatch, getState) => {
    const target = getState().entities.ui.confirmDelete;
    if (!target) return;

    const { type, id } = target;

    try {
        if (type === 'order') {
            const next = getOrders().filter((o) => String(o.id) !== String(id));
            saveOrders(next);
        } else if (type === 'customer') {
            const next = getCustomers().filter((c) => String(c.id) !== String(id));
            saveCustomers(next);
        }

        dispatch(closeConfirmDelete());
        dispatch(uiSetMessage('Entity deleted successfully'));
        setTimeout(() => dispatch(uiClearMessage()), 3000);

        await dispatch(applyFilters());
    } catch (e) {
        dispatch(closeConfirmDelete());
        dispatch(uiSetMessage('Failed to delete entity'));
        setTimeout(() => dispatch(uiClearMessage()), 3000);
    }
};