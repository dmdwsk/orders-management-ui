import axios from 'misc/requests';
import { getOrders, getCustomers } from 'misc/storage/entitiesStorage';


function paginate(items, page, pageSize) {
    const ps = Math.max(1, Number(pageSize) || 5);
    const total = items.length;
    const totalPages = Math.max(1, Math.ceil(total / ps));
    const p = Math.min(totalPages, Math.max(1, Number(page) || 1));

    const start = (p - 1) * ps;
    const paged = items.slice(start, start + ps);

    return { items: paged, total, page: p, pageSize: ps };
}


function filterOrders(orders, f) {
    const dateFrom = f?.dateFrom ? new Date(f.dateFrom) : null;

    const dateTo = f?.dateTo ? new Date(f.dateTo) : null;
    if (dateTo) dateTo.setHours(23, 59, 59, 999);

    const minTotal = f?.minTotal !== '' && f?.minTotal != null ? Number(f.minTotal) : null;
    const maxTotal = f?.maxTotal !== '' && f?.maxTotal != null ? Number(f.maxTotal) : null;

    return orders.filter(o => {
        const d = o.date ? new Date(o.date) : null;
        const total = Number(o.totalPrice);

        if (dateFrom && d && d < dateFrom) return false;
        if (dateTo && d && d > dateTo) return false;
        if (minTotal != null && total < minTotal) return false;
        if (maxTotal != null && total > maxTotal) return false;

        return true;
    });
}

function filterCustomers(customers, f) {
    const q = (f?.nameQuery || '').trim().toLowerCase();
    const idMin = f?.idMin !== '' && f?.idMin != null ? Number(f.idMin) : null;

    return customers.filter(c => {
        const name = (c.customerName ?? c.name ?? '').toLowerCase();
        const id = Number(c.id);

        if (q && !name.includes(q)) return false;
        if (idMin != null && id < idMin) return false;

        return true;
    });
}


export function fetchOrders(filters) {
    return axios
        .get('/api/orders', { params: filters })
        .then(res => res.data)
        .catch(() => {
            const orders = getOrders();
            const filtered = filterOrders(orders, filters).sort((a, b) => (a.date < b.date ? 1 : -1));

            return paginate(filtered, filters?.page, filters?.pageSize);
        });
}
export function fetchCustomers(filters) {
    return axios
        .get('/api/customers', { params: filters })
        .then(res => res.data)
        .catch(() => {
            const customers = getCustomers();
            const filtered = filterCustomers(customers, filters).sort((a, b) => Number(a.id) - Number(b.id));
            return paginate(filtered, filters?.page, filters?.pageSize);
        });
}
