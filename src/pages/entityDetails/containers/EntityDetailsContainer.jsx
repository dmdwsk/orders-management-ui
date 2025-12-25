import React, { useMemo } from 'react';
import { useParams } from 'react-router-dom';
import useChangePage from 'misc/hooks/useChangePage';

export default function EntityDetailsContainer() {
    const { entityType, id } = useParams();
    const changePage = useChangePage();

    const orders = useMemo(() => ([
        { id: 1, date: '2024-01-10', totalPrice: 120, products: 'Protein bar, Water', customerId: 1 },
        { id: 2, date: '2024-01-12', totalPrice: 80, products: 'Coffee, Sandwich', customerId: 2 },
    ]), []);

    const customers = useMemo(() => ([
        { id: 1, customerName: 'Denys' },
        { id: 2, customerName: 'Arsenii' },
    ]), []);

    const numericId = Number(id);

    const entity = useMemo(() => {
        if (entityType === 'order'){
            return orders.find(o => o.id === numericId);
        }

        if (entityType === 'customer') {
            return customers.find(c => c.id === numericId);
        }
        return null;
    }, [entityType, numericId, orders, customers]);

    const backToList = () => {
        if (entityType === 'order') changePage({ pathname: '/orders' });
        else if (entityType === 'customer') changePage({ pathname: '/customers' });
        else changePage({ pathname: '/default' });
    };

    if (!entity) {
        return (
            <div style={{ padding: 16 }}>
                <button onClick={backToList}>← Back</button>
                <h1>Not found</h1>
                <p>Type: {entityType}</p>
                <p>ID: {id}</p>
            </div>
        );
    }

    return (
        <div style={{ padding: 16 }}>
            <button onClick={backToList}>← Back</button>

            <h1 style={{ marginTop: 12 }}>
                {entityType === 'order' ? `Order #${entity.id}` : `Customer #${entity.id}`}
            </h1>

            {entityType === 'order' && (
                <div>
                    <p><b>Date:</b> {entity.date}</p>
                    <p><b>Total price:</b> {entity.totalPrice}</p>
                    <p><b>Products:</b> {entity.products}</p>
                    <p>
                        <b>Customer:</b>{' '}
                        {customers.find(c => c.id === entity.customerId)?.customerName ?? `ID ${entity.customerId}`}
                    </p>
                </div>
            )}

            {entityType === 'customer' && (
                <div>
                    <p><b>Name:</b> {entity.customerName}</p>
                </div>
            )}
        </div>
    );
}
