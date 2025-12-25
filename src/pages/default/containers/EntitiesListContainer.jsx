import {useEffect, useState} from 'react';
import EntitiesListView from 'pages/components/EntitiesListView';
import useChangePage from 'misc/hooks/useChangePage';
import * as pages from '../../../constants/pages';
import pagesURLs from '../../../constants/pagesURLs';
import {getCustomers, getOrders, saveCustomers, saveOrders} from "../../../misc/storage/entitiesStorage";

export default function EntitiesListContainer() {
    const changePage = useChangePage();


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
        setOrders(getOrders());
        setCustomers(getCustomers());
    }, []);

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
        />
    );
}
