import {useNavigate} from 'react-router-dom';
import {useState} from "react";



export default function EntitiesListPage() {
    const navigate = useNavigate();
    const [entityToDelete, setEntityToDelete] = useState(null);
    const [hoveredId, setHoveredId] = useState(null);
    const [message, setMessage] = useState(null);
    const [orders, setOrders] = useState([{id: 1, date: "2024-01-10", totalPrice: 120}, {
        id: 2,
        date: "2024-01-12",
        totalPrice: 80
    },]);
    const [customers, setCustomers] = useState([{id: 1, name: "Denys"}, {id: 2, name: "Arsenii"},]);

    const handleDeleteConfirm = () => {
        if (!entityToDelete) return;

        if (entityToDelete.type === "order") {
            setOrders(prev => prev.filter(o => o.id !== entityToDelete.id));
        }

        if (entityToDelete.type === "customer") {
            setCustomers(prev => prev.filter(c => c.id !== entityToDelete.id));
        }
        setEntityToDelete(null);
        setMessage("Entity deleted successfully");
        setTimeout(() => setMessage(null), 3000);
    };

    return (<div>
        <h1>Entities</h1>
        {message && (
            <div
                style={{
                    background: "#e6ffe6",
                    border: "1px solid green",
                    padding: "8px",
                    marginBottom: "12px"
                }}
            >
                {message}
            </div>
        )}
        <h2>Orders</h2>
        <ul>
            {orders.map(order => (<li
                key={order.id}
                onMouseEnter={() => setHoveredId(`order-${order.id}`)}
                onMouseLeave={() => setHoveredId(null)}
                style={{
                    display: "flex", justifyContent: "space-between", width: "420px", marginBottom: "8px"
                }}
            >
      <span
          style={{cursor: "pointer"}}
          onClick={() => navigate(`/orders/${order.id}`)}
      >
        Order #{order.id} — {order.date} — ${order.totalPrice}
      </span>

                {hoveredId === `order-${order.id}` && (<button
                    onClick={() => setEntityToDelete({type: "order", id: order.id})}
                >
                    🗑
                </button>)}
            </li>))}
        </ul>
        <h2>Customers</h2>
        <ul>
            {customers.map(customer => (<li
                key={customer.id}
                onMouseEnter={() => setHoveredId(`customer-${customer.id}`)}
                onMouseLeave={() => setHoveredId(null)}
                style={{
                    display: "flex", justifyContent: "space-between", width: "420px", marginBottom: "8px"
                }}
            >
        <span
            style={{cursor: "pointer"}}
            onClick={() => navigate(`/customers/${customer.id}`)}
        >
          {customer.name}
         </span>

                {hoveredId === `customer-${customer.id}` && (<button
                    onClick={() => setEntityToDelete({type: "customer", id: customer.id})}
                >
                    🗑
                </button>)}
            </li>))}
        </ul>
        {entityToDelete && (<div
            style={{
                position: "fixed",
                top: "40%",
                left: "50%",
                transform: "translate(-50%, -50%)",
                border: "1px solid black",
                padding: "20px",
                background: "white"
            }}
        >
            <p>
                Are you sure you want to delete this{" "}
                <b>{entityToDelete.type}</b> #{entityToDelete.id}?
            </p>

            <button onClick={handleDeleteConfirm}>Delete</button>

            <button onClick={() => setEntityToDelete(null)}>Cancel</button>
        </div>)}
    </div>);
}