export default function StatCard({ label, value, helper, tone = "blue", icon: Icon }) {
  return (
    <article className={`stat-card ${tone}`}>
      <div>
        <span>{label}</span>
        <strong>{value}</strong>
        <small>{helper}</small>
      </div>
      {Icon ? (
        <div className="stat-icon">
          <Icon size={22} aria-hidden="true" />
        </div>
      ) : null}
    </article>
  );
}
