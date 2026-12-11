import { useState } from 'react';
import { Trash2, CreditCard, Banknote, CheckCircle2 } from 'lucide-react';
import { formatINR } from '../data/frames';

export default function CartView({ cart, onRemoveItem, onPlaceOrder, onBrowseHome }) {
  const [paymentMethod, setPaymentMethod] = useState('Online Payment (UPI / Card / NetBanking)');

  const grandTotal = cart.reduce((sum, item) => sum + item.totalPrice, 0);

  return (
    <section className="page-container">
      <div style={{ marginBottom: '1.25rem' }}>
        <h2 style={{ fontSize: '2rem', fontWeight: 700 }}>Cart List &amp; Checkout</h2>
        <p style={{ color: 'var(--ink-muted)', fontSize: '0.92rem' }}>
          Review your selected frames, hospital/clinic eyesight prescriptions, and choose Online Payment or Cash on Delivery (COD).
        </p>
      </div>

      {cart.length === 0 ? (
        <div className="info-card" style={{ textAlign: 'center', padding: '2.5rem', alignItems: 'center' }}>
          <p style={{ color: 'var(--ink-muted)', marginBottom: '1rem' }}>
            Your cart list is empty. Browse our frames and attach your hospital prescription to customize your lenses.
          </p>
          <button className="btn-buy" style={{ width: 'auto', padding: '0.7rem 1.5rem' }} onClick={onBrowseHome}>
            Browse Lens Frames
          </button>
        </div>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
          {cart.map((item) => (
            <div key={item.cartItemId} className="order-card">
              <div className="cart-item-head" style={{ justifyContent: 'space-between' }}>
                <div style={{ display: 'flex', gap: '0.9rem', alignItems: 'center' }}>
                  <img src={item.frame.image} alt={item.frame.name} />
                  <div>
                    <strong style={{ fontSize: '1.08rem' }}>{item.frame.name}</strong>
                    <div style={{ fontSize: '0.84rem', color: 'var(--ink-muted)' }}>
                      Frame: {formatINR(item.frame.price)} + {item.lensType.name}: {formatINR(item.lensType.price)}
                      {item.coating.price > 0 ? ` + Coating: ${formatINR(item.coating.price)}` : ''}
                    </div>
                    <div style={{ fontWeight: 700, color: 'var(--accent-dark)', marginTop: '0.2rem' }}>
                      Subtotal: {formatINR(item.totalPrice)}
                    </div>
                  </div>
                </div>
                <button
                  className="icon-btn"
                  onClick={() => onRemoveItem(item.cartItemId)}
                  aria-label="Remove item"
                  title="Remove from cart"
                >
                  <Trash2 size={16} color="var(--danger)" />
                </button>
              </div>

              <div className="rx-pill">
                <div>
                  <strong>Customer:</strong> {item.identity.name} • {item.identity.phone} • {item.identity.email}
                </div>
                <div>
                  <strong>Address:</strong> {item.identity.address}
                </div>
                <div>
                  <strong>Hospital Rx:</strong> {item.prescription.hospitalName} ({item.prescription.doctorName}) • OD SPH{' '}
                  {item.prescription.od.sph || '0.00'} | OS SPH {item.prescription.os.sph || '0.00'}
                  {item.prescription.fileName ? ` • File: ${item.prescription.fileName}` : ''}
                </div>
              </div>
            </div>
          ))}

          {/* Payment Method (Online or COD) */}
          <div className="order-card">
            <h3 style={{ fontSize: '1.25rem', fontWeight: 700 }}>Select Payment Method</h3>
            <div className="payment-grid">
              <button
                type="button"
                className={`payment-card ${paymentMethod.startsWith('Online') ? 'selected' : ''}`}
                onClick={() => setPaymentMethod('Online Payment (UPI / Card / NetBanking)')}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontWeight: 700 }}>
                  <CreditCard size={18} color="var(--accent-dark)" /> Online Payment
                </div>
                <small style={{ color: 'var(--ink-muted)' }}>
                  UPI (GPay, PhonePe, Paytm), Credit/Debit Card, NetBanking
                </small>
              </button>

              <button
                type="button"
                className={`payment-card ${paymentMethod.startsWith('Cash') ? 'selected' : ''}`}
                onClick={() => setPaymentMethod('Cash on Delivery (COD)')}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontWeight: 700 }}>
                  <Banknote size={18} color="var(--success)" /> Cash on Delivery (COD)
                </div>
                <small style={{ color: 'var(--ink-muted)' }}>
                  Pay via Cash or UPI at your doorstep upon delivery
                </small>
              </button>
            </div>

            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                flexWrap: 'wrap',
                gap: '1rem',
                paddingTop: '0.75rem',
                borderTop: '1px solid var(--border)'
              }}
            >
              <div>
                <small style={{ color: 'var(--ink-muted)' }}>Grand Total ({cart.length} item{cart.length > 1 ? 's' : ''})</small>
                <div style={{ fontSize: '1.5rem', fontWeight: 700 }}>{formatINR(grandTotal)}</div>
              </div>
              <button
                className="btn-buy"
                style={{ width: 'auto', padding: '0.85rem 1.8rem' }}
                onClick={() => onPlaceOrder(paymentMethod)}
              >
                <CheckCircle2 size={18} /> Place Custom Order ({formatINR(grandTotal)})
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
