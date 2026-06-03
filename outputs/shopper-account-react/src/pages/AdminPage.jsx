import { ShieldAlert, Trash2, Users } from "lucide-react";
import { useAuth } from "../context/AuthContext.jsx";

export default function AdminPage() {
  const { currentUser, users, adminDeleteUser, adminUpdateUserStatus } = useAuth();
  const activeUsers = users.filter((user) => user.status === "Active").length;

  if (currentUser.role !== "admin") {
    return (
      <div className="page-stack">
        <div className="panel permission-card">
          <ShieldAlert size={30} aria-hidden="true" />
          <h2>Admin access required</h2>
          <p>Login with the admin demo account to manage shopper records.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="page-stack">
      <div className="page-title">
        <div>
          <span className="eyebrow">Admin panel</span>
          <h2>User management</h2>
        </div>
        <span className="badge">{activeUsers} active users</span>
      </div>

      <section className="panel admin-panel">
        <div className="section-heading">
          <div className="address-title">
            <Users size={19} aria-hidden="true" />
            <h3>Registered accounts</h3>
          </div>
        </div>

        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                <th>Name</th>
                <th>Email</th>
                <th>Role</th>
                <th>Status</th>
                <th>Orders</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {users.map((user) => (
                <tr key={user.id}>
                  <td>{user.name}</td>
                  <td>{user.email}</td>
                  <td>{user.role}</td>
                  <td><span className={`status ${user.status.toLowerCase()}`}>{user.status}</span></td>
                  <td>{user.orders.length}</td>
                  <td>
                    <div className="button-row">
                      {user.id !== currentUser.id ? (
                        <button
                          className="secondary-action"
                          type="button"
                          onClick={() => adminUpdateUserStatus(user.id, user.status === "Active" ? "Suspended" : "Active")}
                        >
                          {user.status === "Active" ? "Suspend" : "Activate"}
                        </button>
                      ) : null}
                      {user.id !== currentUser.id ? (
                        <button className="secondary-action danger" type="button" onClick={() => adminDeleteUser(user.id)}>
                          <Trash2 size={16} aria-hidden="true" />
                          Delete
                        </button>
                      ) : null}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
