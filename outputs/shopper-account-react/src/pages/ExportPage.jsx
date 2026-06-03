import { Download, FileJson, TableProperties } from "lucide-react";
import { useMemo } from "react";
import { useAuth } from "../context/AuthContext.jsx";

const downloadFile = (filename, mimeType, data) => {
  const blob = new Blob([data], { type: mimeType });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = filename;
  link.click();
  URL.revokeObjectURL(url);
};

const toCsv = (account) => {
  const rows = [
    ["Section", "Key", "Value"],
    ["Profile", "Name", account.name],
    ["Profile", "Email", account.email],
    ["Profile", "Phone", account.phone],
    ["Profile", "Membership", account.profile.membership],
    ["Security", "2FA", account.security.twoFactor ? "Enabled" : "Disabled"],
    ["Orders", "Total orders", account.orders.length],
    ["Wishlist", "Saved products", account.wishlist.length],
    ["Addresses", "Saved addresses", account.addresses.length]
  ];
  return rows.map((row) => row.map((cell) => `"${String(cell).replaceAll('"', '""')}"`).join(",")).join("\n");
};

export default function ExportPage() {
  const { exportAccount } = useAuth();
  const account = exportAccount();
  const preview = useMemo(() => JSON.stringify(account, null, 2), [account]);

  return (
    <div className="page-stack">
      <div className="page-title">
        <div>
          <span className="eyebrow">Data export</span>
          <h2>Download account data</h2>
        </div>
      </div>

      <section className="section-grid two-columns align-start">
        <article className="panel export-panel">
          <h3>Export options</h3>
          <p className="muted">Exports include profile, addresses, orders, wishlist, notifications, and security settings. Passwords are excluded.</p>
          <div className="button-row">
            <button
              className="primary-action"
              type="button"
              onClick={() => downloadFile("shopmate-account-export.json", "application/json", preview)}
            >
              <FileJson size={18} aria-hidden="true" />
              JSON
            </button>
            <button
              className="secondary-action"
              type="button"
              onClick={() => downloadFile("shopmate-account-summary.csv", "text/csv", toCsv(account))}
            >
              <TableProperties size={18} aria-hidden="true" />
              CSV
            </button>
          </div>
        </article>

        <article className="panel">
          <div className="section-heading">
            <div className="address-title">
              <Download size={18} aria-hidden="true" />
              <h3>Preview</h3>
            </div>
          </div>
          <pre className="export-preview">{preview}</pre>
        </article>
      </section>
    </div>
  );
}
