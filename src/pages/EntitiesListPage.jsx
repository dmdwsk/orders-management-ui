import {useNavigate} from 'react-router-dom';
import {useState} from "react";
export default function EntitiesListPage() {
    const navigate = useNavigate();
    const [orders, setOrders] = useState([
        { id: 1, date: "2024-01-10", totalPrice: 120 },
        { id: 2, date: "2024-01-12", totalPrice: 80 },
    ]);
    const [customers, setCustomers] = useState([
        { id: 1, name:"Denys"},
        { id: 2, name:"Arsenii"},
    ]);
    return (
        <div>
            <h1>Entities</h1>
            <h2>Orders</h2>
            <ul>
                {orders.map(order => (
                    <li
                        key={order.id}
                        onClick={() => navigate(`/entity/order/${order.id}`)}
                        style={{ cursor: "pointer" }}
                    >
                        Order #{order.id} — {order.date} — ${order.totalPrice}
                    </li>
                ))}
            </ul>

            <h2>Customers</h2>
            <ul>
                {customers.map(customer => (
                    <li
                        key={customer.id}
                        onClick={() => navigate(`/entity/customer/${customer.id}`)}
                        style={{ cursor: "pointer" }}
                    >
                        {customer.name}
                    </li>
                ))}
            </ul>
        </div>
    );
}