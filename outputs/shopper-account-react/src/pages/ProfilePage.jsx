import { Save } from "lucide-react";
import { useState } from "react";
import { useAuth } from "../context/AuthContext.jsx";

export default function ProfilePage() {
  const { currentUser, updateProfile } = useAuth();
  const [saved, setSaved] = useState(false);
  const [form, setForm] = useState({
    name: currentUser.name,
    email: currentUser.email,
    phone: currentUser.phone,
    dateOfBirth: currentUser.profile.dateOfBirth,
    gender: currentUser.profile.gender,
    preferredCategory: currentUser.profile.preferredCategory,
    language: currentUser.profile.language
  });

  const update = (event) => {
    setSaved(false);
    setForm((previous) => ({ ...previous, [event.target.name]: event.target.value }));
  };

  const submit = (event) => {
    event.preventDefault();
    updateProfile(form);
    setSaved(true);
  };

  return (
    <div className="page-stack">
      <div className="page-title">
        <div>
          <span className="eyebrow">Profile edit</span>
          <h2>Personal information</h2>
        </div>
        <span className="badge">{currentUser.profile.membership} member</span>
      </div>

      <form className="panel form-grid" onSubmit={submit}>
        <label>
          Full name
          <input name="name" value={form.name} onChange={update} required />
        </label>
        <label>
          Email
          <input name="email" type="email" value={form.email} onChange={update} required />
        </label>
        <label>
          Phone
          <input name="phone" value={form.phone} onChange={update} required />
        </label>
        <label>
          Date of birth
          <input name="dateOfBirth" type="date" value={form.dateOfBirth} onChange={update} />
        </label>
        <label>
          Gender
          <select name="gender" value={form.gender} onChange={update}>
            <option>Female</option>
            <option>Male</option>
            <option>Non-binary</option>
            <option>Prefer not to say</option>
          </select>
        </label>
        <label>
          Preferred category
          <select name="preferredCategory" value={form.preferredCategory} onChange={update}>
            <option>All</option>
            <option>Fashion</option>
            <option>Electronics</option>
            <option>Home</option>
            <option>Beauty</option>
            <option>Sports</option>
          </select>
        </label>
        <label>
          Language
          <select name="language" value={form.language} onChange={update}>
            <option>English</option>
            <option>Hindi</option>
            <option>Kannada</option>
            <option>Tamil</option>
            <option>Telugu</option>
          </select>
        </label>

        <div className="form-footer">
          {saved ? <span className="form-message success">Profile saved.</span> : null}
          <button className="primary-action" type="submit">
            <Save size={18} aria-hidden="true" />
            Save profile
          </button>
        </div>
      </form>
    </div>
  );
}
