import { useState } from 'react';
import { Eye, Star, Heart } from 'lucide-react';
import { formatINR } from '../data/frames';

export default function FrameCard({ frame, onSelect, isWishlisted, onToggleWishlist }) {
  const images =
    frame.slideImages && frame.slideImages.length > 0 ? frame.slideImages : [frame.image];
  const [activeIdx, setActiveIdx] = useState(0);

  return (
    <article className="frame-card">
      <div className="frame-img-wrap">
        <img
          src={images[activeIdx]}
          alt={`${frame.name} — ${frame.color}`}
          loading="lazy"
          style={{
            objectFit: images.length > 1 ? 'contain' : 'cover',
            background: '#f5f2ec'
          }}
        />
        {frame.tintOverlay && frame.tintOverlay !== 'none' && (
          <div className="frame-tint-layer" style={{ background: frame.tintOverlay }} />
        )}
        <span className="frame-cat-tag">{frame.productType}</span>
        <button
          type="button"
          className={`wishlist-heart-btn ${isWishlisted ? 'active' : ''}`}
          onClick={(e) => {
            e.stopPropagation();
            onToggleWishlist(frame.id);
          }}
          aria-label={isWishlisted ? 'Remove from wishlist' : 'Add to wishlist'}
          title={isWishlisted ? 'Saved in Wishlist' : 'Save to Wishlist'}
        >
          <Heart size={16} fill={isWishlisted ? '#dc2626' : 'none'} />
        </button>
      </div>

      {images.length > 1 && (
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: `repeat(${images.length}, 1fr)`,
            gap: '0.45rem',
            padding: '0.55rem 0.9rem 0',
            background: 'var(--surface)'
          }}
        >
          {images.map((imgUrl, idx) => {
            const subLabel =
              idx === 0 ? 'Main' : idx === 1 ? 'Worn by Person' : 'Side Angle';
            return (
              <button
                key={imgUrl}
                type="button"
                onClick={() => setActiveIdx(idx)}
                style={{
                  display: 'flex',
                  flexDirection: 'column',
                  borderRadius: '8px',
                  overflow: 'hidden',
                  border:
                    idx === activeIdx
                      ? '2px solid var(--accent-dark)'
                      : '1px solid var(--border)',
                  background: '#f5f2ec',
                  padding: 0,
                  cursor: 'pointer'
                }}
                aria-label={subLabel}
              >
                <div style={{ width: '100%', aspectRatio: '4 / 3' }}>
                  <img
                    src={imgUrl}
                    alt={`${frame.name} — ${subLabel}`}
                    style={{ width: '100%', height: '100%', objectFit: 'contain' }}
                  />
                </div>
                <span
                  style={{
                    width: '100%',
                    fontSize: '0.68rem',
                    fontWeight: 600,
                    padding: '0.2rem 0.25rem',
                    background: idx === activeIdx ? 'var(--accent-dark)' : '#fff',
                    color: idx === activeIdx ? '#fff' : 'var(--ink-muted)',
                    textAlign: 'center'
                  }}
                >
                  {subLabel}
                </span>
              </button>
            );
          })}
        </div>
      )}

      <div className="frame-body">
        <div className="frame-top-row">
          <h3 className="frame-name">{frame.name}</h3>
          <span className="frame-price">{formatINR(frame.price)}</span>
        </div>
        <div
          className="frame-meta"
          style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}
        >
          <span>{frame.shape} • {frame.color} • {frame.lensMaterial}</span>
          <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.2rem', color: '#b57b1b', fontWeight: 600 }}>
            <Star size={13} fill="#d99326" color="#d99326" /> {frame.rating}
          </span>
        </div>
        <div style={{ fontSize: '0.76rem', color: 'var(--success)', fontWeight: 600, marginBottom: '0.45rem' }}>
          {frame.frameMaterialType} • {frame.warranty}
        </div>
        <p className="frame-desc">{frame.description}</p>
        <button className="btn-buy" onClick={() => onSelect(frame)}>
          <Eye size={16} /> View Angles &amp; Customize
        </button>
      </div>
    </article>
  );
}
