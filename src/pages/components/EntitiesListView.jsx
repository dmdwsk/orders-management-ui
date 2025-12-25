import ConfirmDeleteModal from "./ConfirmDeleteModal";
import "./EntitiesListView.css";

export default function EntitiesListView({
                                             orders,
                                             customers,
                                             onOrderClick,
                                             onCustomerClick,
                                             onDelete,
                                             onAddEntity,
                                             message,
                                             entityToDelete,
                                             onConfirmDelete,
                                             onCancelDelete,
                                             error,

                                             orderFilters,
                                             onOrderFiltersChange,

                                             customerFilters,
                                             onCustomerFiltersChange,

                                             onApplyFilters,

                                             ordersTotal,
                                             customersTotal,
                                         }) {
    const ordersPageSize = Number(orderFilters?.pageSize || 5);
    const ordersPage = Number(orderFilters?.page || 1);
    const ordersTotalPages = Math.max(1, Math.ceil((ordersTotal || 0) / ordersPageSize));

    const customersPageSize = Number(customerFilters?.pageSize || 5);
    const customersPage = Number(customerFilters?.page || 1);
    const customersTotalPages = Math.max(1, Math.ceil((customersTotal || 0) / customersPageSize));

    return (
        <div>
            <h1>Entities</h1>

            {message && <div className="success-message">{message}</div>}
            {error && <div className="error-message">{error}</div>}

            <h2>Orders</h2>

            <div style={{ display: "flex", gap: 10, marginBottom: 12, alignItems: "center" }}>
                <button onClick={onApplyFilters}>Filter</button>

                <label>
                    Min total:
                    <input
                        type="number"
                        value={orderFilters.minTotal ?? ""}
                        onChange={(e) => onOrderFiltersChange({ ...orderFilters, minTotal: e.target.value, page: 1 })}
                        style={{ marginLeft: 6, width: 120 }}
                    />
                </label>

                <label>
                    Date from:
                    <input
                        type="date"
                        value={orderFilters.dateFrom ?? ""}
                        onChange={(e) => onOrderFiltersChange({ ...orderFilters, dateFrom: e.target.value, page: 1 })}
                        style={{ marginLeft: 6 }}
                    />
                </label>
            </div>

            <div style={{ display: "flex", gap: 10, alignItems: "center", marginBottom: 12 }}>
                <button
                    onClick={() => {
                        onOrderFiltersChange({ ...orderFilters, page: Math.max(1, ordersPage - 1) });
                        onApplyFilters();
                    }}
                    disabled={ordersPage <= 1}
                >
                    Prev
                </button>

                <span>
          Page {ordersPage} / {ordersTotalPages}
        </span>

                <button
                    onClick={() => {
                        onOrderFiltersChange({ ...orderFilters, page: Math.min(ordersTotalPages, ordersPage + 1) });
                        onApplyFilters();
                    }}
                    disabled={ordersPage >= ordersTotalPages}
                >
                    Next
                </button>

                <select
                    value={ordersPageSize}
                    onChange={(e) => {
                        onOrderFiltersChange({ ...orderFilters, pageSize: Number(e.target.value), page: 1 });
                        onApplyFilters();
                    }}
                >
                    <option value={3}>3</option>
                    <option value={5}>5</option>
                    <option value={10}>10</option>
                </select>
            </div>

            <button onClick={() => onAddEntity("order")}>+ Add Order</button>

            <ul>
                {orders.map((o) => (
                    <li key={o.id} className="entity-row">
            <span onClick={() => onOrderClick(o.id)}>
              Order #{o.id} — {o.date} — {o.totalPrice}
            </span>

                        <button className="delete-btn" onClick={() => onDelete({ type: "order", id: o.id })}>
                            🗑
                        </button>
                    </li>
                ))}
            </ul>

            <h2>Customers</h2>

            <div style={{ display: "flex", gap: 10, marginBottom: 12, alignItems: "center" }}>
                <button onClick={onApplyFilters}>Filter</button>

                <label>
                    Name:
                    <input
                        value={customerFilters.nameQuery ?? ""}
                        onChange={(e) => onCustomerFiltersChange({ ...customerFilters, nameQuery: e.target.value, page: 1 })}
                        style={{ marginLeft: 6, width: 160 }}
                    />
                </label>

                <label>
                    ID from:
                    <input
                        type="number"
                        value={customerFilters.idMin ?? ""}
                        onChange={(e) => onCustomerFiltersChange({ ...customerFilters, idMin: e.target.value, page: 1 })}
                        style={{ marginLeft: 6, width: 120 }}
                    />
                </label>
            </div>

            <div style={{ display: "flex", gap: 10, alignItems: "center", marginBottom: 12 }}>
                <button
                    onClick={() => {
                        onCustomerFiltersChange({ ...customerFilters, page: Math.max(1, customersPage - 1) });
                        onApplyFilters();
                    }}
                    disabled={customersPage <= 1}
                >
                    Prev
                </button>

                <span>
          Page {customersPage} / {customersTotalPages}
        </span>

                <button
                    onClick={() => {
                        onCustomerFiltersChange({ ...customerFilters, page: Math.min(customersTotalPages, customersPage + 1) });
                        onApplyFilters();
                    }}
                    disabled={customersPage >= customersTotalPages}
                >
                    Next
                </button>

                <select
                    value={customersPageSize}
                    onChange={(e) => {
                        onCustomerFiltersChange({ ...customerFilters, pageSize: Number(e.target.value), page: 1 });
                        onApplyFilters();
                    }}
                >
                    <option value={3}>3</option>
                    <option value={5}>5</option>
                    <option value={10}>10</option>
                </select>
            </div>

            <button onClick={() => onAddEntity("customer")}>+ Add Customer</button>

            <ul>
                {customers.map((c) => (
                    <li key={c.id} className="entity-row">
            <span className="entity-main" onClick={() => onCustomerClick(c.id)}>
              Customer #{c.id} — {c.customerName || c.name}
            </span>

                        <button className="delete-btn" onClick={() => onDelete({ type: "customer", id: c.id })}>
                            🗑
                        </button>
                    </li>
                ))}
            </ul>

            {entityToDelete && (
                <ConfirmDeleteModal onConfirm={onConfirmDelete} onCancel={onCancelDelete} error={error} />
            )}
        </div>
    );
}
