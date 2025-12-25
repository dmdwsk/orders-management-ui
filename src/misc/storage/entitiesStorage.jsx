const ORDERS_KEY = 'orders';
const CUSTOMERS_KEY = 'customers';

const defaultOrders = [
    { id: 1, date: '2024-01-10', totalPrice: 120, products: 'Protein bar, Water', customerId: 1 },
    { id: 2, date: '2024-01-12', totalPrice: 80, products: 'Coffee, Sandwich', customerId: 2 },
];

const defaultCustomers = [
    { id: 1, customerName: 'Denys' },
    { id: 2, customerName: 'Arsenii' },
];

function read(key, fallback) {
    try {
        const raw = localStorage.getItem(key);
        return raw ? JSON.parse(raw) : fallback;
    } catch {
        return fallback;
    }
}

function write(key, value) {
    localStorage.setItem(key, JSON.stringify(value));
}

export function getOrders() {
    return read(ORDERS_KEY, defaultOrders);
}

export function getCustomers() {
    return read(CUSTOMERS_KEY, defaultCustomers);
}

export function saveOrders(orders) {
    write(ORDERS_KEY, orders);
}

export function saveCustomers(customers) {
    write(CUSTOMERS_KEY, customers);
}

export function nextId(items) {
    return items.length ? Math.max(...items.map(i => Number(i.id))) + 1 : 1;
}
