import { useState } from 'react';
import { X, UserCheck, Stethoscope, Upload, CheckCircle2, ShieldCheck, Sparkles, KeyRound } from 'lucide-react';
import { LENS_TYPES, LENS_COATINGS, LENS_MATERIALS, formatINR } from '../data/frames';

const ANGLES = [
  { id: 'front', label: 'Front View', transform: 'scale(1)' },
  { id: 'side', label: 'Side View', transform: 'scale(1.18) translateX(-8%)' },
  { id: 'back', label: 'Back View', transform: 'scaleX(-1) scale(1.06)' },
  { id: 'worn', label: 'Worn by Person', transform: 'scale(1.12)' }
];

export default function CustomizeModal({
  frame,
  userIdentity,
  savedPrescription,
  onClose,
  onAddToCart
}) {
  const [angle, setAngle] = useState('front');
  const [identity, setIdentity] = useState({
    name: userIdentity.name || '',
    phone: userIdentity.phone || '',
    email: userIdentity.email || '',
    address: userIdentity.address || ''
  });

  const [otpSent, setOtpSent] = useState(false);
  const [demoOtp, setDemoOtp] = useState('');
  const [otpInput, setOtpInput] = useState('');
  const [otpVerified, setOtpVerified] = useState(Boolean(userIdentity.phoneVerified));

  const [rx, setRx] = useState({
    hospitalName: savedPrescription?.hospitalName || '',
    doctorName: savedPrescription?.doctorName || '',
    rxDate: savedPrescription?.rxDate || '',
    od: savedPrescription?.od || { sph: '', cyl: '', axis: '', add: '' },
    os: savedPrescription?.os || { sph: '', cyl: '', axis: '', add: '' },
    pd: savedPrescription?.pd || '',
    fileName: savedPrescription?.fileName || ''
  });

  const [lensMaterial, setLensMaterial] = useState(frame.lensMaterial || 'Polycarbonate');
  const [lensTypeId, setLensTypeId] = useState(LENS_TYPES[0].id);
  const [coatingId, setCoatingId] = useState(LENS_COATINGS[0].id);
  const [errors, setErrors] = useState({});

  const selectedLens = LENS_TYPES.find((l) => l.id === lensTypeId);
  const selectedCoating = LENS_COATINGS.find((c) => c.id === coatingId);
  const totalCost = frame.price + selectedLens.price + selectedCoating.price;
  const currentAngle = ANGLES.find((a) => a.id === angle);

  const handleSendOtp = () => {
    if (!/^[+\d\s()-]{8,}$/.test(identity.phone.trim())) {
      setErrors((prev) => ({ ...prev, phone: 'Enter a valid phone number before requesting OTP' }));
      return;
    }
    const code = String(Math.floor(100000 + Math.random() * 900000));
    setDemoOtp(code);
    setOtpSent(true);
    setOtpVerified(false);
    setErrors((prev) => ({ ...prev, phone: undefined, otp: undefined }));
  };

  const handleVerifyOtp = () => {
    if (otpInput.trim() === demoOtp) {
      setOtpVerified(true);
      setErrors((prev) => ({ ...prev, otp: undefined }));
    } else {
      setErrors((prev) => ({ ...prev, otp: 'Incorrect OTP. Please enter the 6-digit code shown.' }));
    }
  };

  const handleFileChange = (e) => {
    const file = e.target.files?.[0];
    if (file) {
      setRx((prev) => ({ ...prev, fileName: file.name }));
    }
  };

  const validate = () => {
    const next = {};
    if (!identity.name.trim()) next.name = 'Full name is required';
    if (!/^[+\d\s()-]{8,}$/.test(identity.phone.trim()))
      next.phone = 'Valid phone number is required';
    if (!otpVerified)
      next.otp = 'Phone number must be verified via OTP before checkout';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(identity.email.trim()))
      next.email = 'Valid Email ID is required';
    if (!identity.address.trim() || identity.address.trim().length < 8)
      next.address = 'Complete delivery address is required';

    if (!rx.hospitalName.trim())
      next.hospitalName = 'Treated hospital or clinic name is required';
    if (!rx.doctorName.trim())
      next.doctorName = 'Treating doctor / optometrist name is required';
    if (!rx.rxDate) next.rxDate = 'Prescription date is required';
    if (!rx.od.sph.trim() && !rx.os.sph.trim() && !rx.fileName) {
      next.rxValues =
        'Enter OD/OS SPH values or upload your hospital/clinic prescription';
    }
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;

    onAddToCart({
      cartItemId: `${frame.id}-${Date.now()}`,
      frame,
      lensMaterial,
      lensType: selectedLens,
      coating: selectedCoating,
      totalPrice: totalCost,
      identity: { ...identity, phoneVerified: true },
      prescription: rx
    });
  };

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal-panel" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <div>
            <h2>{frame.name} — Angles, Warranty &amp; Custom Rx</h2>
            <small style={{ color: 'var(--ink-muted)' }}>
              {frame.productType} • {frame.shape} • {frame.model} Series
            </small>
          </div>
          <button className="icon-close" onClick={onClose} aria-label="Close">
            <X size={18} />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="modal-body">
          {/* Multi-Angle Real Image Viewer + Features & Warranty */}
          <div className="angle-viewer">
            <div>
              <div className="angle-photo-box">
                <img
                  src={angle === 'worn' ? '/images/splash-hero.jpg' : frame.image}
                  alt={`${frame.name} ${currentAngle.label}`}
                  style={{ transform: currentAngle.transform }}
                />
                {frame.tintOverlay && frame.tintOverlay !== 'none' && angle !== 'worn' && (
                  <div className="frame-tint-layer" style={{ background: frame.tintOverlay }} />
                )}
                {angle === 'worn' && (
                  <span
                    className="frame-cat-tag"
                    style={{ background: 'rgba(26,25,23,0.85)', color: '#fff', top: 'auto', bottom: '0.65rem' }}
                  >
                    {frame.wornByLabel}
                  </span>
                )}
              </div>
              <div className="angle-tabs">
                {ANGLES.map((a) => (
                  <button
                    key={a.id}
                    type="button"
                    className={`angle-tab ${angle === a.id ? 'active' : ''}`}
                    onClick={() => setAngle(a.id)}
                  >
                    {a.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="features-box">
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <strong style={{ fontSize: '1.1rem' }}>{frame.name}</strong>
                <strong style={{ fontSize: '1.15rem', color: 'var(--accent-dark)' }}>{formatINR(frame.price)}</strong>
              </div>
              <div>
                <strong>Frame Material ({frame.frameMaterialType}):</strong>
                <div style={{ color: 'var(--ink-muted)', marginTop: '0.15rem' }}>{frame.materialDetail}</div>
              </div>
              <div>
                <strong style={{ display: 'inline-flex', alignItems: 'center', gap: '0.35rem' }}>
                  <Sparkles size={14} color="var(--accent-dark)" /> Key Features:
                </strong>
                <ul className="feature-list" style={{ marginTop: '0.25rem' }}>
                  {frame.features.map((feat) => (
                    <li key={feat}>
                      <CheckCircle2 size={13} color="var(--success)" /> {feat}
                    </li>
                  ))}
                </ul>
              </div>
              <div
                style={{
                  background: '#e9f5ef',
                  color: 'var(--success)',
                  padding: '0.5rem 0.65rem',
                  borderRadius: '8px',
                  fontWeight: 600,
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.4rem',
                  fontSize: '0.8rem'
                }}
              >
                <ShieldCheck size={16} /> {frame.warranty}
              </div>
            </div>
          </div>

          {/* 1. User Identity + Phone OTP Verification */}
          <section className="form-section">
            <div className="section-title">
              <UserCheck size={18} color="var(--accent-dark)" />
              1. Customer Identity &amp; Phone OTP Verification (Required)
            </div>
            <p className="section-sub">
              Verify your phone number via OTP to protect your prescription order.
            </p>
            <div className="form-grid">
              <div className="form-field">
                <label>Full Name *</label>
                <input
                  value={identity.name}
                  onChange={(e) => setIdentity({ ...identity, name: e.target.value })}
                  placeholder="e.g. Rohan Verma"
                />
                {errors.name && <span className="error-text">{errors.name}</span>}
              </div>

              <div className="form-field">
                <label>Phone Number (OTP Required) *</label>
                <div style={{ display: 'flex', gap: '0.45rem' }}>
                  <input
                    style={{ flex: 1 }}
                    value={identity.phone}
                    onChange={(e) => {
                      setIdentity({ ...identity, phone: e.target.value });
                      setOtpVerified(false);
                    }}
                    placeholder="+91 98765 43210"
                  />
                  <button
                    type="button"
                    className="pill-btn"
                    onClick={handleSendOtp}
                    style={{ whiteSpace: 'nowrap' }}
                  >
                    <KeyRound size={14} /> {otpSent ? 'Resend OTP' : 'Send OTP'}
                  </button>
                </div>
                {otpVerified && (
                  <span className="otp-verified-badge">
                    <CheckCircle2 size={14} /> Phone Verified via OTP
                  </span>
                )}
                {otpSent && !otpVerified && (
                  <div className="otp-row">
                    <input
                      style={{ width: '130px', padding: '0.42rem 0.6rem' }}
                      placeholder="Enter 6-digit OTP"
                      value={otpInput}
                      onChange={(e) => setOtpInput(e.target.value)}
                    />
                    <button type="button" className="pill-btn primary" onClick={handleVerifyOtp}>
                      Verify OTP
                    </button>
                    <small style={{ color: 'var(--accent-dark)', fontWeight: 600 }}>
                      Demo OTP: {demoOtp}
                    </small>
                  </div>
                )}
                {errors.phone && <span className="error-text">{errors.phone}</span>}
                {errors.otp && <span className="error-text">{errors.otp}</span>}
              </div>

              <div className="form-field full">
                <label>Email ID *</label>
                <input
                  type="email"
                  value={identity.email}
                  onChange={(e) => setIdentity({ ...identity, email: e.target.value })}
                  placeholder="rohan.verma@example.in"
                />
                {errors.email && <span className="error-text">{errors.email}</span>}
              </div>
              <div className="form-field full">
                <label>Delivery Address *</label>
                <textarea
                  rows={2}
                  value={identity.address}
                  onChange={(e) => setIdentity({ ...identity, address: e.target.value })}
                  placeholder="Flat/House No., Street, Landmark, City, State, PIN Code"
                />
                {errors.address && <span className="error-text">{errors.address}</span>}
              </div>
            </div>
          </section>

          {/* 2. Hospital / Clinic Eyesight Prescription */}
          <section className="form-section">
            <div className="section-title">
              <Stethoscope size={18} color="var(--accent-dark)" />
              2. Treated Hospital / Clinic Eyesight Prescription (Required)
            </div>
            <p className="section-sub">
              Your prescription from your treated eye hospital or clinic is used to custom-grind your lenses.
            </p>

            <div className="form-grid" style={{ marginBottom: '1rem' }}>
              <div className="form-field">
                <label>Treated Hospital / Clinic Name *</label>
                <input
                  value={rx.hospitalName}
                  onChange={(e) => setRx({ ...rx, hospitalName: e.target.value })}
                  placeholder="e.g. Sankara Nethralaya / Apollo Eye Clinic"
                />
                {errors.hospitalName && <span className="error-text">{errors.hospitalName}</span>}
              </div>
              <div className="form-field">
                <label>Doctor / Optometrist Name *</label>
                <input
                  value={rx.doctorName}
                  onChange={(e) => setRx({ ...rx, doctorName: e.target.value })}
                  placeholder="e.g. Dr. Ananya Rao"
                />
                {errors.doctorName && <span className="error-text">{errors.doctorName}</span>}
              </div>
              <div className="form-field">
                <label>Prescription Date *</label>
                <input
                  type="date"
                  value={rx.rxDate}
                  onChange={(e) => setRx({ ...rx, rxDate: e.target.value })}
                />
                {errors.rxDate && <span className="error-text">{errors.rxDate}</span>}
              </div>
              <div className="form-field">
                <label>Pupillary Distance (PD in mm)</label>
                <input
                  value={rx.pd}
                  onChange={(e) => setRx({ ...rx, pd: e.target.value })}
                  placeholder="e.g. 62"
                />
              </div>
            </div>

            <table className="rx-table">
              <thead>
                <tr>
                  <th>Eye</th>
                  <th>SPH (Sphere)</th>
                  <th>CYL (Cylinder)</th>
                  <th>AXIS (1°–180°)</th>
                  <th>ADD (Reading)</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td><strong>Right (OD)</strong></td>
                  <td>
                    <input
                      placeholder="-1.50"
                      value={rx.od.sph}
                      onChange={(e) => setRx({ ...rx, od: { ...rx.od, sph: e.target.value } })}
                    />
                  </td>
                  <td>
                    <input
                      placeholder="-0.50"
                      value={rx.od.cyl}
                      onChange={(e) => setRx({ ...rx, od: { ...rx.od, cyl: e.target.value } })}
                    />
                  </td>
                  <td>
                    <input
                      placeholder="90"
                      value={rx.od.axis}
                      onChange={(e) => setRx({ ...rx, od: { ...rx.od, axis: e.target.value } })}
                    />
                  </td>
                  <td>
                    <input
                      placeholder="+1.25"
                      value={rx.od.add}
                      onChange={(e) => setRx({ ...rx, od: { ...rx.od, add: e.target.value } })}
                    />
                  </td>
                </tr>
                <tr>
                  <td><strong>Left (OS)</strong></td>
                  <td>
                    <input
                      placeholder="-1.25"
                      value={rx.os.sph}
                      onChange={(e) => setRx({ ...rx, os: { ...rx.os, sph: e.target.value } })}
                    />
                  </td>
                  <td>
                    <input
                      placeholder="-0.25"
                      value={rx.os.cyl}
                      onChange={(e) => setRx({ ...rx, os: { ...rx.os, cyl: e.target.value } })}
                    />
                  </td>
                  <td>
                    <input
                      placeholder="85"
                      value={rx.os.axis}
                      onChange={(e) => setRx({ ...rx, os: { ...rx.os, axis: e.target.value } })}
                    />
                  </td>
                  <td>
                    <input
                      placeholder="+1.25"
                      value={rx.os.add}
                      onChange={(e) => setRx({ ...rx, os: { ...rx.os, add: e.target.value } })}
                    />
                  </td>
                </tr>
              </tbody>
            </table>
            {errors.rxValues && (
              <div className="error-text" style={{ marginTop: '0.45rem' }}>
                {errors.rxValues}
              </div>
            )}

            <div className="upload-box">
              <div>
                <strong style={{ fontSize: '0.86rem' }}>Upload Hospital/Clinic Prescription Slip</strong>
                <div style={{ fontSize: '0.78rem', color: 'var(--ink-muted)' }}>
                  {rx.fileName ? (
                    <span style={{ color: 'var(--success)', fontWeight: 600, display: 'inline-flex', alignItems: 'center', gap: '0.3rem' }}>
                      <CheckCircle2 size={14} /> Attached: {rx.fileName}
                    </span>
                  ) : (
                    'JPG, PNG or PDF for optical lab verification'
                  )}
                </div>
              </div>
              <label className="pill-btn" style={{ cursor: 'pointer' }}>
                <Upload size={15} /> Choose File
                <input
                  type="file"
                  accept="image/*,.pdf"
                  style={{ display: 'none' }}
                  onChange={handleFileChange}
                />
              </label>
            </div>
          </section>

          {/* 3. Lens Material, Type & Coatings */}
          <section className="form-section">
            <div className="section-title">3. Lens Material, Type &amp; Add-on Coating</div>
            <p className="section-sub">Choose your preferred lens material and protective coating.</p>

            <div className="form-field" style={{ marginBottom: '0.9rem' }}>
              <label>Lens Material</label>
              <select value={lensMaterial} onChange={(e) => setLensMaterial(e.target.value)}>
                {LENS_MATERIALS.filter((m) => m !== 'All').map((mat) => (
                  <option key={mat} value={mat}>
                    {mat}
                  </option>
                ))}
              </select>
            </div>

            <div className="lens-options">
              {LENS_TYPES.map((lens) => (
                <div
                  key={lens.id}
                  className={`lens-option ${lensTypeId === lens.id ? 'selected' : ''}`}
                  onClick={() => setLensTypeId(lens.id)}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontWeight: 600, fontSize: '0.88rem' }}>
                    <span>{lens.name}</span>
                    <span style={{ color: 'var(--accent-dark)' }}>+{formatINR(lens.price)}</span>
                  </div>
                  <small style={{ color: 'var(--ink-muted)', fontSize: '0.77rem' }}>{lens.subtitle}</small>
                </div>
              ))}
            </div>

            <div className="form-field">
              <label>Common Add-on Coating</label>
              <select value={coatingId} onChange={(e) => setCoatingId(e.target.value)}>
                {LENS_COATINGS.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.name} {c.price === 0 ? '(Included)' : `(+${formatINR(c.price)})`}
                  </option>
                ))}
              </select>
            </div>
          </section>

          <div className="modal-footer" style={{ margin: '0 -1.5rem -1.5rem', padding: '1rem 1.5rem' }}>
            <div className="price-summary">
              <small>
                Frame {formatINR(frame.price)} + Lens {formatINR(selectedLens.price)} + Coating {formatINR(selectedCoating.price)}
              </small>
              <strong>Total: {formatINR(totalCost)}</strong>
            </div>
            <button type="submit" className="btn-buy" style={{ width: 'auto', padding: '0.8rem 1.6rem' }}>
              Add to Cart List
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
