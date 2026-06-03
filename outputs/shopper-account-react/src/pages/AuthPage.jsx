import { LogIn, ShoppingBag, UserPlus } from "lucide-react";
import { useState } from "react";
import { Navigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext.jsx";

const emptyForm = {
  name: "",
  email: "",
  phone: "",
  password: ""
};

export default function AuthPage() {
  const { currentUser, login, signup } = useAuth();
  const [mode, setMode] = useState("login");
  const [form, setForm] = useState(emptyForm);
  const [message, setMessage] = useState("");

  if (currentUser) return <Navigate to="/" replace />;

  const update = (event) => {
    setForm((previous) => ({ ...previous, [event.target.name]: event.target.value }));
  };

  const useDemo = (type) => {
    setMode("login");
    setMessage("");
    setForm({
      name: "",
      email: type === "admin" ? "admin@shopmate.test" : "maya@example.com",
      phone: "",
      password: type === "admin" ? "Admin@123" : "Password@123"
    });
  };

  const submit = (event) => {
    event.preventDefault();
    setMessage("");
    const result = mode === "login" ? login(form) : signup(form);
    if (!result.ok) setMessage(result.message);
  };

  return (
    <main className="auth-screen">
      <section className="auth-hero">
        <div className="auth-brand">
          <div className="brand-mark">SM</div>
          <span>ShopMate</span>
        </div>
        <h1>Shopper account center</h1>
        <p>Register, sign in, manage your profile, orders, addresses, wishlist, security, notifications, and exports.</p>
        <div className="auth-metrics">
          <span>10 modules</span>
          <span>React Router</span>
          <span>LocalStorage</span>
          <span>REST-ready</span>
        </div>
      </section>

      <section className="auth-card" aria-label="Authentication form">
        <div className="tabs">
          <button className={mode === "login" ? "active" : ""} type="button" onClick={() => setMode("login")}>
            <LogIn size={17} aria-hidden="true" />
            Login
          </button>
          <button className={mode === "signup" ? "active" : ""} type="button" onClick={() => setMode("signup")}>
            <UserPlus size={17} aria-hidden="true" />
            Signup
          </button>
        </div>

        <form onSubmit={submit} className="form-stack">
          {mode === "signup" ? (
            <>
              <label>
                Full name
                <input name="name" value={form.name} onChange={update} required placeholder="Enter full name" />
              </label>
              <label>
                Phone
                <input name="phone" value={form.phone} onChange={update} required placeholder="+91 98765 43210" />
              </label>
            </>
          ) : null}

          <label>
            Email
            <input name="email" type="email" value={form.email} onChange={update} required placeholder="you@example.com" />
          </label>
          <label>
            Password
            <input
              name="password"
              type="password"
              value={form.password}
              onChange={update}
              required
              placeholder="Minimum 8 characters"
            />
          </label>

          {message ? <p className="form-message error">{message}</p> : null}

          <button className="primary-action" type="submit">
            {mode === "login" ? <LogIn size={18} aria-hidden="true" /> : <UserPlus size={18} aria-hidden="true" />}
            {mode === "login" ? "Login to account" : "Create account"}
          </button>
        </form>

        <div className="demo-panel">
          <strong>Demo login</strong>
          <div className="button-row">
            <button type="button" className="secondary-action" onClick={() => useDemo("shopper")}>
              <ShoppingBag size={17} aria-hidden="true" />
              Shopper
            </button>
            <button type="button" className="secondary-action" onClick={() => useDemo("admin")}>
              <UserPlus size={17} aria-hidden="true" />
              Admin
            </button>
          </div>
        </div>
      </section>
    </main>
  );
}
