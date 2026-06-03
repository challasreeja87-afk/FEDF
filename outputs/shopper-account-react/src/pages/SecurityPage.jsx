import { KeyRound, LockKeyhole, ShieldCheck } from "lucide-react";
import { useState } from "react";
import { useAuth } from "../context/AuthContext.jsx";
import { shortDate } from "../utils/format.js";

export default function SecurityPage() {
  const { currentUser, changePassword, toggleLoginAlerts, toggleTwoFactor } = useAuth();
  const [form, setForm] = useState({ currentPassword: "", nextPassword: "" });
  const [message, setMessage] = useState("");

  const update = (event) => {
    setMessage("");
    setForm((previous) => ({ ...previous, [event.target.name]: event.target.value }));
  };

  const submit = (event) => {
    event.preventDefault();
    const result = changePassword(form);
    setMessage(result.message);
    if (result.ok) setForm({ currentPassword: "", nextPassword: "" });
  };

  return (
    <div className="page-stack">
      <div className="page-title">
        <div>
          <span className="eyebrow">Account security</span>
          <h2>Password and 2FA</h2>
        </div>
      </div>

      <section className="section-grid two-columns align-start">
        <form className="panel form-stack" onSubmit={submit}>
          <div className="section-heading">
            <div className="address-title">
              <KeyRound size={19} aria-hidden="true" />
              <h3>Change password</h3>
            </div>
          </div>
          <label>
            Current password
            <input name="currentPassword" type="password" value={form.currentPassword} onChange={update} required />
          </label>
          <label>
            New password
            <input name="nextPassword" type="password" value={form.nextPassword} onChange={update} required />
          </label>
          {message ? <p className={`form-message ${message.includes("success") ? "success" : "error"}`}>{message}</p> : null}
          <button className="primary-action" type="submit">
            <LockKeyhole size={18} aria-hidden="true" />
            Update password
          </button>
          <p className="muted">Last changed on {shortDate(currentUser.security.passwordUpdatedAt)}</p>
        </form>

        <div className="panel security-panel">
          <div className="section-heading">
            <div className="address-title">
              <ShieldCheck size={19} aria-hidden="true" />
              <h3>Security settings</h3>
            </div>
          </div>

          <div className="setting-line">
            <div>
              <strong>Two-factor authentication</strong>
              <span>{currentUser.security.twoFactor ? "Mock code: 482 911" : "Add a second login step"}</span>
            </div>
            <button className={currentUser.security.twoFactor ? "toggle enabled" : "toggle"} type="button" onClick={toggleTwoFactor}>
              {currentUser.security.twoFactor ? "On" : "Off"}
            </button>
          </div>

          <div className="setting-line">
            <div>
              <strong>Login alerts</strong>
              <span>Email alert for new device sign-ins</span>
            </div>
            <button className={currentUser.security.loginAlerts ? "toggle enabled" : "toggle"} type="button" onClick={toggleLoginAlerts}>
              {currentUser.security.loginAlerts ? "On" : "Off"}
            </button>
          </div>

          <div className="trusted-devices">
            <strong>Trusted devices</strong>
            {currentUser.security.trustedDevices.map((device) => (
              <span key={device}>{device}</span>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
