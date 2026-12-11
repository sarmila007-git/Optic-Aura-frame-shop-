import { X, Heart, Trash2, Eye } from 'lucide-react';
import { formatINR } from '../data/frames';

export default function WishlistDrawer({ open, onClose, wishlistFrames, onRemove, onSelectFrame }) {
  if (!open) return null;

  return (
    <div className="drawer-backdrop" onClick={onClose}>
      <aside className="drawer-panel" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <Heart size={18} color="#dc2626" fill="#dc2626" />
            <h2 style={{ fontSize: '1.35rem' }}>Saved Wishlist ({wishlistFrames.length})</h2>
          </div>
          <button className="icon-close" onClick={onClose} aria-label="Close wishlist">
            <X size={18} />
          </button>
        </div>

        <div className="sidebar-body">
          {wishlistFrames.length === 0 ? (
            <div className="info-card" style={{ textAlign: 'center', padding: '2rem' }}>
              <p style={{ color: 'var(--ink-muted)' }}>
                Your wishlist is empty. Tap the heart icon on any frame to save it here!
              </p>
            </div>
          ) : (
            wishlistFrames.map((frame) => (
              <div key={frame.id} className="cart-item">
                <div className="cart-item-head" style={{ justifyContent: 'space-between' }}>
                  <div style={{ display: 'flex', gap: '0.75rem', alignItems: 'center' }}>
                    <img src={frame.image} alt={frame.name} />
                    <div>
                      <strong>{frame.name}</strong>
                      <div style={{ fontSize: '0.8rem', color: 'var(--ink-muted)' }}>
                        {frame.productType} • {frame.shape}
                      </div>
                      <div style={{ fontWeight: 700, color: 'var(--accent-dark)' }}>
                        {formatINR(frame.price)}
                      </div>
                    </div>
                  </div>
                  <button
                    className="icon-btn"
                    onClick={() => onRemove(frame.id)}
                    aria-label="Remove from wishlist"
                  >
                    <Trash2 size={15} color="var(--danger)" />
                  </button>
                </div>
                <button
                  className="btn-buy"
                  onClick={() => {
                    onClose();
                    onSelectFrame(frame);
                  }}
                >
                  <Eye size={15} /> Customize Lens &amp; Buy
                </button>
              </div>
            ))
          )}
        </div>
      </aside>
    </div>
  );
}
