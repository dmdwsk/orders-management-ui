import axios from 'misc/requests';
import { getOrders, getCustomers, saveOrders, saveCustomers } from 'misc/storage/entitiesStorage';

const normalizeType = (t) => (t === 'orders' ? 'order' : t === 'customers' ? 'customer' : t);

export function fetchEntity(entityType, id) {
    const type = normalizeType(entityType);

    return axios
        .get(`/api/${type}/${id}`)
        .then((res) => res.data)
        .catch(() => {
            if (type === 'order') return getOrders().find((o) => String(o.id) === String(id)) || null;
            if (type === 'customer') return getCustomers().find((c) => String(c.id) === String(id)) || null;
            return null;
        });
}

export function saveEntity(entityType, entity) {
    const type = normalizeType(entityType);

    return axios
        .post(`/api/${type}/save`, entity)
        .then((res) => res.data)
        .catch(() => {
            if (type === 'order') {
                const orders = getOrders();
                const exists = orders.some((o) => o.id === entity.id);
                const next = exists ? orders.map((o) => (o.id === entity.id ? entity : o)) : [...orders, entity];
                saveOrders(next);
                return entity;
            }

            if (type === 'customer') {
                const customers = getCustomers();
                const exists = customers.some((c) => c.id === entity.id);
                const next = exists ? customers.map((c) => (c.id === entity.id ? entity : c)) : [...customers, entity];
                saveCustomers(next);
                return entity;
            }

            throw new Error('Unsupported entity type');
        });
}

export function generateNextId(entityType) {
    const type = normalizeType(entityType);
    if (type === 'order') return Math.max(0, ...getOrders().map((o) => Number(o.id))) + 1;
    if (type === 'customer') return Math.max(0, ...getCustomers().map((c) => Number(c.id))) + 1;
    return Date.now();
}
