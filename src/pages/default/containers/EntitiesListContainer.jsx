import {useEffect, useState} from 'react';
import EntitiesListView from 'pages/components/EntitiesListView';
import useChangePage from 'misc/hooks/useChangePage';
import * as pages from '../../../constants/pages';
import pagesURLs from '../../../constants/pagesURLs';
import { fetchOrders, fetchCustomers } from 'misc/requests/entitiesApi';
import {getCustomers, getOrders, saveCustomers, saveOrders} from "../../../misc/storage/entitiesStorage";

export default function EntitiesListContainer() {
    const changePage = useChangePage();
    const FILTERS_ORDERS_KEY = 'filters_orders';
    const FILTERS_CUSTOMERS_KEY = 'filters_customers';
    const [ordersTotal, setOrdersTotal] = useState(0);
    const [customersTotal, setCustomersTotal] = useState(0);


    const [orderFilters, setOrderFilters] = useState(() => {
        const saved = localStorage.getItem(FILTERS_ORDERS_KEY);
        return saved
            ? JSON.parse(saved)
            : { dateFrom: '', dateTo: '', minTotal: '', maxTotal: '', page: 1, pageSize: 5 };
    });

    const [customerFilters, setCustomerFilters] = useState(() => {
        const saved = localStorage.getItem(FILTERS_CUSTOMERS_KEY);
        return saved
            ? JSON.parse(saved)
            : { nameQuery: '', idMin: '', page: 1, pageSize: 5 };
    });

    const applyFilters = async () => {
        localStorage.setItem(FILTERS_ORDERS_KEY, JSON.stringify(orderFilters));
        localStorage.setItem(FILTERS_CUSTOMERS_KEY, JSON.stringify(customerFilters));

        const [ordersRes, customersRes] = await Promise.all([
            fetchOrders(orderFilters),
            fetchCustomers(customerFilters),
        ]);

        setOrders(ordersRes.items);
        setOrdersTotal(ordersRes.total);

        setCustomers(customersRes.items);
        setCustomersTotal(customersRes.total);
    };



    const buildEntityDetailsUrl = (entityType, id) =>
        pagesURLs[pages.entityDetails]
            .replace(':entityType', entityType)
            .replace(':id', String(id));

    const onAddEntity = (type) => {
        changePage({ pathname: `/entity/${type}/new` });
    };

    const onOrderClick = (id) => {
        changePage({ pathname: buildEntityDetailsUrl('order', id) });
    };

    const onCustomerClick = (id) => {
        changePage({ pathname: buildEntityDetailsUrl('customer', id) });
    };

    const [orders, setOrders] = useState([
        { id: 1, date: '2024-01-10', totalPrice: 120 },
        { id: 2, date: '2024-01-12', totalPrice: 80 },
    ]);

    const [customers, setCustomers] = useState([
        { id: 1, name: 'Denys' },
        { id: 2, name: 'Arsenii' },
    ]);
    useEffect(() => {
        applyFilters();
    }, []);
    useEffect(() => {
        applyFilters();

    }, [
        orderFilters.page,
        orderFilters.pageSize,
        customerFilters.page,
        customerFilters.pageSize,
    ]);


    const [entityToDelete, setEntityToDelete] = useState(null);
    const [message, setMessage] = useState(null);
    const [error, setError] = useState(null);

    const handleDeleteConfirm = () => {
        if (!entityToDelete) return;

        try {
            if (entityToDelete.type === 'order') {
                const next = orders.filter(o => o.id !== entityToDelete.id);
                setOrders(next);
                saveOrders(next);
            }

            if (entityToDelete.type === 'customer') {
                const next = customers.filter(c => c.id !== entityToDelete.id);
                setCustomers(next);
                saveCustomers(next);
            }

            setEntityToDelete(null);
            setError(null);
            setMessage('Entity deleted successfully');

            setTimeout(() => setMessage(null), 3000);
        } catch (e) {
            setError('Failed to delete entity');
        }
    };

    return (
        <EntitiesListView
            orders={orders}
            customers={customers}
            onOrderClick={onOrderClick}
            onCustomerClick={onCustomerClick}
            onDelete={setEntityToDelete}
            onAddEntity={onAddEntity}
            entityToDelete={entityToDelete}
            onConfirmDelete={handleDeleteConfirm}
            onCancelDelete={() => {
                setEntityToDelete(null);
                setError(null);
            }}
            message={message}
            error={error}
            orderFilters={orderFilters}
            customerFilters={customerFilters}
            onOrderFiltersChange={setOrderFilters}
            onCustomerFiltersChange={setCustomerFilters}
            onApplyFilters={applyFilters}
            ordersTotal={ordersTotal}
            customersTotal={customersTotal}
        />
    );

}
