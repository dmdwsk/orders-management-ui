import axios from 'misc/requests';
import { getOrders, getCustomers, saveOrders, saveCustomers } from 'misc/storage/entitiesStorage';

const normalizeType = (t) => {
    if (t === 'orders' || t === 'order') return 'order';
    if (t === 'customers' || t === 'customer') return 'customer';
    return t;
};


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

export function saveEntity(entityType, entity, { forceCreate = false } = {}) {
    const type = normalizeType(entityType);

    return axios
        .post(`/api/${type}/save`, entity)
        .then((res) => res.data)
        .catch(() => {
            if (type === 'order') {
                const orders = getOrders();

                const nextId = Math.max(0, ...orders.map(o => Number(o.id))) + 1;
                const id = forceCreate ? nextId : (entity.id ?? nextId);

                const nextEntity = { ...entity, id };

                const exists = orders.some(o => Number(o.id) === Number(id));
                const next = exists
                    ? orders.map(o => (Number(o.id) === Number(id) ? nextEntity : o))
                    : [...orders, nextEntity];

                saveOrders(next);
                return nextEntity;
            }

            if (type === 'customer') {
                const customers = getCustomers();

                const nextId = Math.max(0, ...customers.map(c => Number(c.id))) + 1;
                const id = forceCreate ? nextId : (entity.id ?? nextId);

                const nextEntity = { ...entity, id };

                const exists = customers.some(c => Number(c.id) === Number(id));
                const next = exists
                    ? customers.map(c => (Number(c.id) === Number(id) ? nextEntity : c))
                    : [...customers, nextEntity];

                saveCustomers(next);
                return nextEntity;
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
