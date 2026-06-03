import { CheckCircle2, Edit3, MapPin, Plus, Trash2 } from "lucide-react";
import { useState } from "react";
import { useAuth } from "../context/AuthContext.jsx";

const blankAddress = {
  label: "",
  receiver: "",
  phone: "",
  street: "",
  city: "",
  state: "",
  zip: "",
  country: "India",
  isDefault: false
};

export default function AddressesPage() {
  const { currentUser, addAddress, updateAddress, deleteAddress, setDefaultAddress } = useAuth();
  const [form, setForm] = useState(blankAddress);
  const [editingId, setEditingId] = useState(null);

  const update = (event) => {
    const value = event.target.type === "checkbox" ? event.target.checked : event.target.value;
    setForm((previous) => ({ ...previous, [event.target.name]: value }));
  };

  const reset = () => {
    setEditingId(null);
    setForm(blankAddress);
  };

  const submit = (event) => {
    event.preventDefault();
    if (editingId) updateAddress(editingId, form);
    else addAddress(form);
    reset();
  };

  const edit = (address) => {
    setEditingId(address.id);
    setForm({
      label: address.label,
      receiver: address.receiver,
      phone: address.phone,
      street: address.street,
      city: address.city,
      state: address.state,
      zip: address.zip,
      country: address.country,
      isDefault: address.isDefault
    });
  };

  return (
    <div className="page-stack">
      <div className="page-title">
        <div>
          <span className="eyebrow">Address book</span>
          <h2>Delivery addresses</h2>
        </div>
      </div>

      <section className="section-grid two-columns align-start">
        <form className="panel form-grid compact-form" onSubmit={submit}>
          <h3>{editingId ? "Edit address" : "Add address"}</h3>
          <label>
            Label
            <input name="label" value={form.label} onChange={update} required placeholder="Home, Office" />
          </label>
          <label>
            Receiver
            <input name="receiver" value={form.receiver} onChange={update} required />
          </label>
          <label>
            Phone
            <input name="phone" value={form.phone} onChange={update} required />
          </label>
          <label className="span-2">
            Street
            <input name="street" value={form.street} onChange={update} required />
          </label>
          <label>
            City
            <input name="city" value={form.city} onChange={update} required />
          </label>
          <label>
            State
            <input name="state" value={form.state} onChange={update} required />
          </label>
          <label>
            ZIP
            <input name="zip" value={form.zip} onChange={update} required />
          </label>
          <label>
            Country
            <input name="country" value={form.country} onChange={update} required />
          </label>
          <label className="checkbox-line span-2">
            <input name="isDefault" type="checkbox" checked={form.isDefault} onChange={update} />
            Make this the default address
          </label>
          <div className="button-row span-2">
            <button className="primary-action" type="submit">
              <Plus size={18} aria-hidden="true" />
              {editingId ? "Save address" : "Add address"}
            </button>
            {editingId ? (
              <button className="secondary-action" type="button" onClick={reset}>
                Cancel
              </button>
            ) : null}
          </div>
        </form>

        <div className="address-list">
          {currentUser.addresses.map((address) => (
            <article className="panel address-card" key={address.id}>
              <div className="section-heading">
                <div className="address-title">
                  <MapPin size={18} aria-hidden="true" />
                  <h3>{address.label}</h3>
                </div>
                {address.isDefault ? <span className="badge">Default</span> : null}
              </div>
              <p>{address.receiver}</p>
              <p>{address.street}, {address.city}, {address.state} {address.zip}</p>
              <p>{address.country} · {address.phone}</p>
              <div className="button-row">
                {!address.isDefault ? (
                  <button className="secondary-action" type="button" onClick={() => setDefaultAddress(address.id)}>
                    <CheckCircle2 size={17} aria-hidden="true" />
                    Default
                  </button>
                ) : null}
                <button className="secondary-action" type="button" onClick={() => edit(address)}>
                  <Edit3 size={17} aria-hidden="true" />
                  Edit
                </button>
                <button className="secondary-action danger" type="button" onClick={() => deleteAddress(address.id)}>
                  <Trash2 size={17} aria-hidden="true" />
                  Delete
                </button>
              </div>
            </article>
          ))}
          {currentUser.addresses.length === 0 ? <p className="panel empty-text">No addresses saved yet.</p> : null}
        </div>
      </section>
    </div>
  );
}
