import { Bell, Heart, MapPin, PackageCheck, ShieldCheck, ShoppingCart } from "lucide-react";
import { Link } from "react-router-dom";
import StatCard from "../components/StatCard.jsx";
import { useAuth } from "../context/AuthContext.jsx";
import { currency, shortDate } from "../utils/format.js";

export default function DashboardPage() {
  const { currentUser } = useAuth();
  const totalSpend = currentUser.orders.reduce((sum, order) => sum + order.total, 0);
  const defaultAddress = currentUser.addresses.find((address) => address.isDefault);
  const unread = currentUser.notifications.filter((note) => note.unread).length;

  return (
    <div className="page-stack">
      <div className="page-title">
        <div>
          <span className="eyebrow">Dashboard</span>
          <h2>Welcome back, {currentUser.name.split(" ")[0]}</h2>
        </div>
        <Link to="/profile" className="primary-action compact">
          Edit profile
        </Link>
      </div>

      <section className="stats-grid">
        <StatCard label="Orders" value={currentUser.orders.length} helper={`${currency(totalSpend)} total`} icon={PackageCheck} />
        <StatCard label="Wishlist" value={currentUser.wishlist.length} helper="Saved products" tone="coral" icon={Heart} />
        <StatCard label="Addresses" value={currentUser.addresses.length} helper={defaultAddress?.label || "No default yet"} tone="green" icon={MapPin} />
        <StatCard
          label="Security"
          value={currentUser.security.twoFactor ? "2FA On" : "2FA Off"}
          helper={currentUser.security.loginAlerts ? "Login alerts enabled" : "Alerts disabled"}
          tone="amber"
          icon={ShieldCheck}
        />
      </section>

      <section className="section-grid two-columns">
        <article className="panel">
          <div className="section-heading">
            <div>
              <span className="eyebrow">Recent orders</span>
              <h3>Latest purchases</h3>
            </div>
            <Link to="/orders">View all</Link>
          </div>
          <div className="order-list">
            {currentUser.orders.slice(0, 3).map((order) => (
              <div className="row-item" key={order.id}>
                <div className="row-icon">
                  <ShoppingCart size={18} aria-hidden="true" />
                </div>
                <div>
                  <strong>{order.id}</strong>
                  <span>{order.items.length} item groups, {shortDate(order.date)}</span>
                </div>
                <b className={`status ${order.status.toLowerCase()}`}>{order.status}</b>
              </div>
            ))}
            {currentUser.orders.length === 0 ? <p className="empty-text">No orders yet.</p> : null}
          </div>
        </article>

        <article className="panel">
          <div className="section-heading">
            <div>
              <span className="eyebrow">Notifications</span>
              <h3>Account alerts</h3>
            </div>
            <Link to="/notifications">{unread} unread</Link>
          </div>
          <div className="order-list">
            {currentUser.notifications.slice(0, 3).map((note) => (
              <div className="row-item" key={note.id}>
                <div className="row-icon">
                  <Bell size={18} aria-hidden="true" />
                </div>
                <div>
                  <strong>{note.title}</strong>
                  <span>{note.message}</span>
                </div>
                <b className={note.unread ? "pill active" : "pill"}>{note.channel}</b>
              </div>
            ))}
            {currentUser.notifications.length === 0 ? <p className="empty-text">No notifications yet.</p> : null}
          </div>
        </article>
      </section>
    </div>
  );
}
