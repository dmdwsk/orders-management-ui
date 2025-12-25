import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import EntitiesListView from 'pages/components/EntitiesListView';
import * as pages from "../../../constants/pages";
import pagesURLs from "../../../constants/pagesURLs";

export default function EntitiesListContainer() {
    const navigate = useNavigate();

    const buildEntityDetailsUrl = (entityType, id) =>
        pagesURLs[pages.entityDetails]
            .replace(':entityType', entityType)
            .replace(':id', String(id));

    const onOrderClick = (id) => navigate(buildEntityDetailsUrl('order', id));
    const onCustomerClick = (id) => navigate(buildEntityDetailsUrl('customer', id));

    const [orders, setOrders] = useState([
        { id: 1, date: '2024-01-10', totalPrice: 120 },
        { id: 2, date: '2024-01-12', totalPrice: 80 },
    ]);

    const [customers, setCustomers] = useState([
        { id: 1, name: 'Denys' },
        { id: 2, name: 'Arsenii' },
    ]);

    const [entityToDelete, setEntityToDelete] = useState(null);
    const [message, setMessage] = useState(null);
    const [error, setError] = useState(null);

    const handleDeleteConfirm = () => {
        if (!entityToDelete) return;

        try {
            if (entityToDelete.type === 'order') {
                setOrders(prev => prev.filter(o => o.id !== entityToDelete.id));
            }

            if (entityToDelete.type === 'customer') {
                setCustomers(prev => prev.filter(c => c.id !== entityToDelete.id));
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
