import { PackageCheck, Search } from "lucide-react";
import { useMemo, useState } from "react";
import { useAuth } from "../context/AuthContext.jsx";
import { currency, shortDate } from "../utils/format.js";

export default function OrdersPage() {
  const { currentUser } = useAuth();
  const [status, setStatus] = useState("All");
  const [query, setQuery] = useState("");

  const orders = useMemo(() => {
    return currentUser.orders.filter((order) => {
      const matchesStatus = status === "All" || order.status === status;
      const haystack = `${order.id} ${order.items.map((item) => item.name).join(" ")}`.toLowerCase();
      return matchesStatus && haystack.includes(query.toLowerCase());
    });
  }, [currentUser.orders, query, status]);

  return (
    <div className="page-stack">
      <div className="page-title">
        <div>
          <span className="eyebrow">Order history</span>
          <h2>Purchases and tracking</h2>
        </div>
      </div>

      <section className="panel filter-bar">
        <label>
          Search orders
          <span className="input-icon">
            <Search size={17} aria-hidden="true" />
            <input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Order ID or product" />
          </span>
        </label>
        <label>
          Status
          <select value={status} onChange={(event) => setStatus(event.target.value)}>
            <option>All</option>
            <option>Processing</option>
            <option>Shipped</option>
            <option>Delivered</option>
            <option>Cancelled</option>
          </select>
        </label>
      </section>

      <section className="order-timeline">
        {orders.map((order) => (
          <article className="panel order-card" key={order.id}>
            <div className="section-heading">
              <div className="address-title">
                <PackageCheck size={19} aria-hidden="true" />
                <div>
                  <h3>{order.id}</h3>
                  <span>{shortDate(order.date)} · {order.shipment}</span>
                </div>
              </div>
              <b className={`status ${order.status.toLowerCase()}`}>{order.status}</b>
            </div>
            <div className="order-items">
              {order.items.map((item) => (
                <div key={item.name}>
                  <span>{item.name}</span>
                  <strong>{item.quantity} x {currency(item.price)}</strong>
                </div>
              ))}
            </div>
            <div className="order-total">
              <span>{order.payment}</span>
              <strong>{currency(order.total)}</strong>
            </div>
          </article>
        ))}
        {orders.length === 0 ? <p className="panel empty-text">No orders match the selected filters.</p> : null}
      </section>
    </div>
  );
}
