import { Bell, CheckCheck } from "lucide-react";
import { useAuth } from "../context/AuthContext.jsx";
import { shortDate } from "../utils/format.js";

export default function NotificationsPage() {
  const { currentUser, markAllNotificationsRead, toggleNotification } = useAuth();

  return (
    <div className="page-stack">
      <div className="page-title">
        <div>
          <span className="eyebrow">Notifications</span>
          <h2>Messages and channel settings</h2>
        </div>
        <button className="primary-action compact" type="button" onClick={markAllNotificationsRead}>
          <CheckCheck size={18} aria-hidden="true" />
          Mark read
        </button>
      </div>

      <section className="notification-list">
        {currentUser.notifications.map((note) => (
          <article className={`panel notification-card ${note.unread ? "unread" : ""}`} key={note.id}>
            <div className="row-icon">
              <Bell size={18} aria-hidden="true" />
            </div>
            <div>
              <div className="section-heading">
                <h3>{note.title}</h3>
                <span>{shortDate(note.createdAt)}</span>
              </div>
              <p>{note.message}</p>
              <span className="pill">{note.channel}</span>
            </div>
            <button className={note.enabled ? "toggle enabled" : "toggle"} type="button" onClick={() => toggleNotification(note.id)}>
              {note.enabled ? "On" : "Off"}
            </button>
          </article>
        ))}
        {currentUser.notifications.length === 0 ? <p className="panel empty-text">No notifications configured.</p> : null}
      </section>
    </div>
  );
}
