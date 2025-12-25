import React, {useEffect, useMemo, useState} from 'react';
import { useParams } from 'react-router-dom';
import useChangePage from 'misc/hooks/useChangePage';
import {getCustomers, getOrders, nextId, saveCustomers, saveOrders} from "../../../misc/storage/entitiesStorage";

export default function EntityDetailsContainer() {
    const { entityType, id } = useParams();
    const changePage = useChangePage();
    const isCreateMode = id === 'new';

    const [orders, setOrders] = useState([]);
    const [customers, setCustomers] = useState([]);

    useEffect(() => {
        setOrders(getOrders());
        setCustomers(getCustomers());
    }, [entityType, id]);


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
    const [orderForm, setOrderForm] = useState({
        date: '',
        totalPrice: '',
        products: '',
        customerId: '',
    });

    const [customerForm, setCustomerForm] = useState({
        customerName: '',
    });

    const [error, setError] = useState(null);

    const handleCreate = () => {
        setError(null);

        try {
            if (entityType === 'order') {
                const newOrder = {
                    id: nextId(orders),
                    date: orderForm.date,
                    totalPrice: Number(orderForm.totalPrice),
                    products: orderForm.products,
                    customerId: Number(orderForm.customerId),
                };
                const nextOrders = [...orders, newOrder];
                saveOrders(nextOrders);
                backToList();
                return;
            }

            if (entityType === 'customer') {
                const newCustomer = {
                    id: nextId(customers),
                    customerName: customerForm.customerName,
                };
                const nextCustomers = [...customers, newCustomer];
                saveCustomers(nextCustomers);
                backToList();
                return;
            }

            setError('Unknown entity type');
        } catch (e) {
            setError('Failed to create entity');
        }
    };
    if (isCreateMode) {
        return (
            <div style={{ padding: 16 }}>
                <button onClick={backToList}> Back</button>

                <h1 style={{ marginTop: 12 }}>
                    {entityType === 'order' ? 'Create Order' : entityType === 'customer' ? 'Create Customer' : 'Create'}
                </h1>

                {error && <div style={{ border: '1px solid red', padding: 10, marginTop: 12 }}>Error {error}</div>}

                {entityType === 'order' && (
                    <div style={{ marginTop: 12 }}>
                        <p>
                            <b>Date:</b>{' '}
                            <input
                                type="date"
                                value={orderForm.date}
                                onChange={(e) => setOrderForm(p => ({ ...p, date: e.target.value }))}
                            />
                        </p>
                        <p>
                            <b>Total price:</b>{' '}
                            <input
                                type="number"
                                step="0.01"
                                value={orderForm.totalPrice}
                                onChange={(e) => setOrderForm(p => ({ ...p, totalPrice: e.target.value }))}
                            />
                        </p>
                        <p>
                            <b>Products:</b>{' '}
                            <textarea
                                rows={3}
                                value={orderForm.products}
                                onChange={(e) => setOrderForm(p => ({ ...p, products: e.target.value }))}
                            />
                        </p>
                        <p>
                            <b>Customer:</b>{' '}
                            <select
                                value={orderForm.customerId}
                                onChange={(e) => setOrderForm(p => ({ ...p, customerId: e.target.value }))}
                            >
                                <option value="">Select…</option>
                                {customers.map(c => (
                                    <option key={c.id} value={c.id}>{c.customerName}</option>
                                ))}
                            </select>
                        </p>

                        <button onClick={handleCreate}>Create</button>
                    </div>
                )}

                {entityType === 'customer' && (
                    <div style={{ marginTop: 12 }}>
                        <p>
                            <b>Name:</b>{' '}
                            <input
                                value={customerForm.customerName}
                                onChange={(e) => setCustomerForm({ customerName: e.target.value })}
                            />
                        </p>

                        <button onClick={handleCreate}>Create</button>
                    </div>
                )}
            </div>
        );
    }


    if (!entity) {
        return (
            <div style={{ padding: 16 }}>
                <button onClick={backToList}> Back</button>
                <h1>Not found</h1>
                <p>Type: {entityType}</p>
                <p>ID: {id}</p>
            </div>
        );
    }

    return (
        <div style={{ padding: 16 }}>
            <button onClick={backToList}> Back</button>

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
