import {
  Bell,
  Download,
  Heart,
  Home,
  ListOrdered,
  LockKeyhole,
  LogOut,
  MapPin,
  ShieldCheck,
  UserRound,
  Users
} from "lucide-react";
import { NavLink, Outlet } from "react-router-dom";
import { useAuth } from "../context/AuthContext.jsx";

const navigation = [
  { to: "/", label: "Dashboard", icon: Home },
  { to: "/profile", label: "Profile", icon: UserRound },
  { to: "/addresses", label: "Addresses", icon: MapPin },
  { to: "/orders", label: "Orders", icon: ListOrdered },
  { to: "/wishlist", label: "Wishlist", icon: Heart },
  { to: "/security", label: "Security", icon: LockKeyhole },
  { to: "/notifications", label: "Alerts", icon: Bell },
  { to: "/export", label: "Export", icon: Download },
  { to: "/admin", label: "Admin", icon: Users }
];

export default function Layout() {
  const { currentUser, logout } = useAuth();
  const unreadCount = currentUser.notifications.filter((item) => item.unread).length;

  return (
    <div className="app-shell">
      <aside className="sidebar" aria-label="Account navigation">
        <div className="brand">
          <div className="brand-mark">SM</div>
          <div>
            <span>ShopMate</span>
            <strong>Account Center</strong>
          </div>
        </div>

        <nav className="nav-list">
          {navigation.map((item) => {
            const Icon = item.icon;
            return (
              <NavLink key={item.to} to={item.to} className={({ isActive }) => `nav-link ${isActive ? "active" : ""}`}>
                <Icon size={18} aria-hidden="true" />
                <span>{item.label}</span>
                {item.label === "Alerts" && unreadCount > 0 ? <b>{unreadCount}</b> : null}
              </NavLink>
            );
          })}
        </nav>
      </aside>

      <main className="main-panel">
        <header className="topbar">
          <div>
            <span className="eyebrow">Online shopping app</span>
            <h1>Customer account management</h1>
          </div>
          <div className="topbar-actions">
            <div className="user-chip">
              <span>{currentUser.name.slice(0, 2).toUpperCase()}</span>
              <div>
                <strong>{currentUser.name}</strong>
                <small>{currentUser.role}</small>
              </div>
            </div>
            <button className="icon-button danger" type="button" onClick={logout} title="Log out">
              <LogOut size={18} aria-hidden="true" />
              <span>Logout</span>
            </button>
          </div>
        </header>

        <section className="content-area">
          <Outlet />
        </section>
      </main>
    </div>
  );
}
