import { Heart, Trash2, TrendingUp } from "lucide-react";
import { useAuth } from "../context/AuthContext.jsx";
import { currency } from "../utils/format.js";

export default function WishlistPage() {
  const { currentUser, removeWishlistItem, toggleWishlistPriority } = useAuth();

  return (
    <div className="page-stack">
      <div className="page-title">
        <div>
          <span className="eyebrow">Wishlist</span>
          <h2>Saved products</h2>
        </div>
        <span className="badge">{currentUser.wishlist.length} saved</span>
      </div>

      <section className="wishlist-grid">
        {currentUser.wishlist.map((item) => (
          <article className="product-card" key={item.id}>
            <img src={item.image} alt={item.name} />
            <div className="product-body">
              <span className="eyebrow">{item.category}</span>
              <h3>{item.name}</h3>
              <p>{item.brand}</p>
              <div className="product-meta">
                <strong>{currency(item.price)}</strong>
                <span className={`priority ${item.priority.toLowerCase()}`}>{item.priority}</span>
              </div>
              <div className="button-row">
                <button className="secondary-action" type="button" onClick={() => toggleWishlistPriority(item.id)}>
                  <TrendingUp size={17} aria-hidden="true" />
                  Priority
                </button>
                <button className="secondary-action danger" type="button" onClick={() => removeWishlistItem(item.id)}>
                  <Trash2 size={17} aria-hidden="true" />
                  Remove
                </button>
              </div>
            </div>
          </article>
        ))}
        {currentUser.wishlist.length === 0 ? (
          <p className="panel empty-text">
            <Heart size={18} aria-hidden="true" />
            Wishlist is empty.
          </p>
        ) : null}
      </section>
    </div>
  );
}
