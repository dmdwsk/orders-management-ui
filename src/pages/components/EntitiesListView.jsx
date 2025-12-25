import ConfirmDeleteModal from "./ConfirmDeleteModal";
import './EntitiesListView.css';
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
                                             error
                                         }) {
    return (

        <div>
            <h1>Entities</h1>

            {message && (
                <div className="success-message">
                    {message}
                </div>
            )}


            <h2>Orders</h2>
            <button onClick={() => onAddEntity('order')}>+ Add Order</button>
            <ul>
                {orders.map(o => (
                    <li key={o.id} className="entity-row">
            <span onClick={() => onOrderClick(o.id)}>
                Order #{o.id} — {o.date} — {o.totalPrice}
            </span>

                        <button
                            className="delete-btn"
                            onClick={() => onDelete({ type: 'order', id: o.id })}
                        >
                            🗑
                        </button>
                    </li>
                ))}
            </ul>
            <h2>Customers</h2>
            <button onClick={() => onAddEntity('customer')}>+ Add Customer</button>
            <ul>
                {customers.map(c => (
                    <li key={c.id} className="entity-row">
                        <span
                            className="entity-main"
                            onClick={() => onCustomerClick(c.id)}
                        >
                            Customer #{c.id} — {c.customerName || c.name}
                        </span>

                        <button
                            className="delete-btn"
                            onClick={() =>
                                onDelete({ type: 'customer', id: c.id })
                            }
                        >
                            🗑
                        </button>
                    </li>
                ))}
            </ul>


            {entityToDelete && (
                <ConfirmDeleteModal
                    onConfirm={onConfirmDelete}
                    onCancel={onCancelDelete}
                    error={error}
                />
            )}
        </div>
    );
}
