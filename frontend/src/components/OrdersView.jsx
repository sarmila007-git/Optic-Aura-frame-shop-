import { MapPin, CalendarClock, Star, CheckCircle2, Truck } from 'lucide-react';
import { ORDER_STAGES, formatINR } from '../data/frames';

function StarPicker({ value, onChange }) {
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: '0.2rem' }}>
      {[1, 2, 3, 4, 5].map((star) => (
        <button
          key={star}
          type="button"
          className={`star-btn ${star <= value ? 'filled' : ''}`}
          onClick={() => onChange(star)}
          aria-label={`Rate ${star} stars`}
        >
          <Star size={18} fill={star <= value ? '#d99326' : 'none'} />
        </button>
      ))}
    </div>
  );
}

export default function OrdersView({ orders, onRateOrder }) {
  return (
    <section className="page-container">
      <div style={{ marginBottom: '1.25rem' }}>
        <h2 style={{ fontSize: '2rem', fontWeight: 700 }}>Your Orders &amp; Live Tracking</h2>
        <p style={{ color: 'var(--ink-muted)', fontSize: '0.92rem' }}>
          Track where your custom lens &amp; frame is, view estimated arrival dates, and rate product &amp; delivery satisfaction.
        </p>
      </div>

      {orders.length === 0 ? (
        <div className="info-card" style={{ textAlign: 'center', padding: '2.5rem' }}>
          <p style={{ color: 'var(--ink-muted)' }}>No orders placed yet. Select a frame from Home to customize your lenses!</p>
        </div>
      ) : (
        <div className="orders-list">
          {orders.map((order) => (
            <article key={order.orderId} className="order-card">
              <div className="order-header">
                <div style={{ display: 'flex', gap: '0.9rem', alignItems: 'center' }}>
                  <img
                    src={order.frame.image}
                    alt={order.frame.name}
                    style={{ width: 84, height: 62, objectFit: 'cover', borderRadius: 10, border: '1px solid var(--border)' }}
                  />
                  <div>
                    <div style={{ fontWeight: 700, fontSize: '1.05rem' }}>
                      {order.frame.name} • {order.lensType.name}
                    </div>
                    <div style={{ fontSize: '0.8rem', color: 'var(--ink-muted)' }}>
                      Order ID: <strong>{order.orderId}</strong> • Ordered on {order.createdAt}
                    </div>
                    <div style={{ fontSize: '0.82rem', color: 'var(--ink-muted)' }}>
                      Payment: <strong>{order.paymentMethod}</strong> • Total: <strong style={{ color: 'var(--accent-dark)' }}>{formatINR(order.totalAmount)}</strong>
                    </div>
                  </div>
                </div>
                <span className="status-chip">
                  <Truck size={14} /> {ORDER_STAGES[order.stageIndex]}
                </span>
              </div>

              {/* Where the product is & Arrival Date */}
              <div className="form-grid">
                <div className="info-card">
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.45rem', fontWeight: 600 }}>
                    <MapPin size={16} color="var(--accent-dark)" /> Where Your Product Is
                  </div>
                  <div>{order.currentLocation}</div>
                </div>
                <div className="info-card">
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.45rem', fontWeight: 600 }}>
                    <CalendarClock size={16} color="var(--success)" /> Estimated Arrival Date
                  </div>
                  <div>
                    <strong>{order.arrivalDate}</strong> ({order.etaText})
                  </div>
                </div>
              </div>

              {/* Stage Progress Bar */}
              <div className="stage-tracker">
                {ORDER_STAGES.map((stage, idx) => (
                  <div key={stage} className={`stage-step ${idx <= order.stageIndex ? 'done' : ''}`}>
                    <div className="stage-bar" />
                    <span>{stage}</span>
                  </div>
                ))}
              </div>

              <div className="rx-pill">
                <strong>Hospital Rx:</strong> {order.prescription.hospitalName} ({order.prescription.doctorName}) — OD SPH{' '}
                {order.prescription.od.sph || '0.00'} / OS SPH {order.prescription.os.sph || '0.00'} • Delivering to {order.identity.name} ({order.identity.phone})
              </div>

              {/* Product Rate & Delivery Satisfaction */}
              <div className="rating-grid">
                <div>
                  <div style={{ fontSize: '0.84rem', fontWeight: 600, marginBottom: '0.3rem' }}>
                    Product Rate (Frame &amp; Lens Quality)
                  </div>
                  <StarPicker
                    value={order.productRating}
                    onChange={(val) => onRateOrder(order.orderId, 'productRating', val)}
                  />
                </div>
                <div>
                  <div style={{ fontSize: '0.84rem', fontWeight: 600, marginBottom: '0.3rem' }}>
                    Delivery Satisfaction
                  </div>
                  <StarPicker
                    value={order.deliverySatisfaction}
                    onChange={(val) => onRateOrder(order.orderId, 'deliverySatisfaction', val)}
                  />
                </div>
                {order.productRating > 0 && order.deliverySatisfaction > 0 && (
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', color: 'var(--success)', fontSize: '0.84rem', fontWeight: 600 }}>
                    <CheckCircle2 size={16} /> Thank you for rating this order!
                  </div>
                )}
              </div>
            </article>
          ))}
        </div>
      )}
    </section>
  );
}
