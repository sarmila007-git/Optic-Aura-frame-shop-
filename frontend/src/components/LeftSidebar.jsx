import { useState } from 'react';
import {
  X,
  Settings,
  User,
  ShieldCheck,
  LogOut,
  CheckCircle2,
  UserPlus,
  Upload,
  KeyRound,
  Edit3
} from 'lucide-react';
import { PRESET_AVATARS } from '../data/frames';

export default function LeftSidebar({
  open,
  onClose,
  accounts,
  activeAccountIndex,
  onSwitchAccount,
  onAddAccount,
  onUpdateActiveAccount,
  savedPrescription,
  settings,
  onUpdateSettings,
  onLogout
}) {
  const [activeSection, setActiveSection] = useState('about');
  const activeAccount = accounts[activeAccountIndex] || accounts[0];

  const [profileForm, setProfileForm] = useState({
    name: activeAccount.name,
    phone: activeAccount.phone,
    email: activeAccount.email,
    address: activeAccount.address
  });

  const [otpSent, setOtpSent] = useState(false);
  const [demoOtp, setDemoOtp] = useState('');
  const [otpInput, setOtpInput] = useState('');
  const [otpVerified, setOtpVerified] = useState(Boolean(activeAccount.phoneVerified));
  const [otpError, setOtpError] = useState('');

  const [newAccForm, setNewAccForm] = useState({
    name: '',
    phone: '',
    email: '',
    address: ''
  });
  const [savedNotice, setSavedNotice] = useState('');

  if (!open) return null;

  const handlePhotoUpload = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      onUpdateActiveAccount({ ...activeAccount, avatarImage: reader.result });
    };
    reader.readAsDataURL(file);
  };

  const handleSendOtp = () => {
    const code = String(Math.floor(100000 + Math.random() * 900000));
    setDemoOtp(code);
    setOtpSent(true);
    setOtpVerified(false);
    setOtpError('');
  };

  const handleVerifyOtp = () => {
    if (otpInput.trim() === demoOtp) {
      setOtpVerified(true);
      setOtpError('');
    } else {
      setOtpError('Incorrect OTP. Enter the 6-digit demo code.');
    }
  };

  const handleSaveProfile = (e) => {
    e.preventDefault();
    if (!otpVerified) {
      setOtpError('Please verify your phone number via OTP first.');
      return;
    }
    onUpdateActiveAccount({
      ...activeAccount,
      ...profileForm,
      phoneVerified: true
    });
    setSavedNotice('Profile updated!');
    setTimeout(() => setSavedNotice(''), 2200);
  };

  const handleCreateAccount = (e) => {
    e.preventDefault();
    onAddAccount({
      ...newAccForm,
      avatarId: 'av2',
      avatarImage: '',
      phoneVerified: false
    });
    setNewAccForm({ name: '', phone: '', email: '', address: '' });
    setSavedNotice('New account added & activated!');
    setTimeout(() => setSavedNotice(''), 2200);
  };

  const selectedPreset =
    PRESET_AVATARS.find((a) => a.id === activeAccount.avatarId) || PRESET_AVATARS[0];

  return (
    <div className="sidebar-backdrop" onClick={onClose}>
      <aside className="sidebar-panel" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <div>
            <h2 style={{ fontSize: '1.35rem' }}>OpticAura Menu</h2>
            <small style={{ color: 'var(--ink-muted)' }}>Account, Profile &amp; Settings</small>
          </div>
          <button className="icon-close" onClick={onClose} aria-label="Close menu">
            <X size={18} />
          </button>
        </div>

        <div className="sidebar-tabs">
          <button
            className={`sidebar-nav-btn ${activeSection === 'about' ? 'active' : ''}`}
            onClick={() => setActiveSection('about')}
          >
            <span style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
              <User size={17} /> About User
            </span>
          </button>
          <button
            className={`sidebar-nav-btn ${activeSection === 'profile' ? 'active' : ''}`}
            onClick={() => {
              setProfileForm({
                name: activeAccount.name,
                phone: activeAccount.phone,
                email: activeAccount.email,
                address: activeAccount.address
              });
              setOtpVerified(Boolean(activeAccount.phoneVerified));
              setOtpSent(false);
              setActiveSection('profile');
            }}
          >
            <span style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
              <Edit3 size={17} /> Edit Profile (Username, Phone, Email)
            </span>
          </button>
          <button
            className={`sidebar-nav-btn ${activeSection === 'manage' ? 'active' : ''}`}
            onClick={() => setActiveSection('manage')}
          >
            <span style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
              <ShieldCheck size={17} /> Manage Account (+ Add Account)
            </span>
          </button>
          <button
            className={`sidebar-nav-btn ${activeSection === 'settings' ? 'active' : ''}`}
            onClick={() => setActiveSection('settings')}
          >
            <span style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
              <Settings size={17} /> Settings
            </span>
          </button>
        </div>

        <div className="sidebar-body">
          {activeSection === 'about' && (
            <>
              {/* Profile Image with Default + Gallery/Local Drive Browse */}
              <div className="info-card">
                <strong style={{ fontSize: '0.95rem' }}>Profile Image</strong>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.9rem', margin: '0.35rem 0' }}>
                  {activeAccount.avatarImage ? (
                    <img
                      src={activeAccount.avatarImage}
                      alt="User Profile"
                      style={{ width: 62, height: 62, borderRadius: '50%', objectFit: 'cover', border: '2px solid var(--accent)' }}
                    />
                  ) : (
                    <div
                      style={{
                        width: 62,
                        height: 62,
                        borderRadius: '50%',
                        background: selectedPreset.bg,
                        color: selectedPreset.text,
                        display: 'grid',
                        placeItems: 'center',
                        fontWeight: 700,
                        fontSize: '1.1rem'
                      }}
                    >
                      {activeAccount.name
                        ? activeAccount.name.slice(0, 2).toUpperCase()
                        : selectedPreset.initials}
                    </div>
                  )}
                  <label className="pill-btn" style={{ cursor: 'pointer', fontSize: '0.8rem' }}>
                    <Upload size={14} /> Browse Gallery / Drive
                    <input
                      type="file"
                      accept="image/*"
                      style={{ display: 'none' }}
                      onChange={handlePhotoUpload}
                    />
                  </label>
                </div>

                <small style={{ color: 'var(--ink-muted)' }}>Or choose a default avatar:</small>
                <div className="avatar-grid">
                  {PRESET_AVATARS.map((av) => (
                    <button
                      key={av.id}
                      type="button"
                      className={`avatar-option ${
                        !activeAccount.avatarImage && activeAccount.avatarId === av.id ? 'selected' : ''
                      }`}
                      style={{ background: av.bg, color: av.text }}
                      onClick={() =>
                        onUpdateActiveAccount({ ...activeAccount, avatarId: av.id, avatarImage: '' })
                      }
                      title={av.label}
                    >
                      {av.initials}
                    </button>
                  ))}
                </div>
              </div>

              <div className="info-card">
                <strong style={{ fontSize: '0.95rem' }}>User Identity</strong>
                {activeAccount.name ? (
                  <>
                    <div><strong>Username:</strong> {activeAccount.name}</div>
                    <div>
                      <strong>Phone:</strong> {activeAccount.phone}{' '}
                      {activeAccount.phoneVerified && (
                        <span style={{ color: 'var(--success)', fontWeight: 700, fontSize: '0.76rem' }}>
                          (OTP Verified)
                        </span>
                      )}
                    </div>
                    <div><strong>Email ID:</strong> {activeAccount.email}</div>
                    <div><strong>Address:</strong> {activeAccount.address}</div>
                  </>
                ) : (
                  <p style={{ color: 'var(--ink-muted)' }}>
                    No identity saved yet. Edit your profile or enter it when buying a frame.
                  </p>
                )}
              </div>

              <div className="info-card">
                <strong style={{ fontSize: '0.95rem' }}>Hospital / Clinic Eyesight Rx</strong>
                {savedPrescription?.hospitalName ? (
                  <>
                    <div><strong>Hospital/Clinic:</strong> {savedPrescription.hospitalName}</div>
                    <div><strong>Doctor:</strong> {savedPrescription.doctorName}</div>
                    <div>
                      <strong>Right (OD):</strong> SPH {savedPrescription.od.sph || '0.00'} / CYL {savedPrescription.od.cyl || '0.00'}
                    </div>
                    <div>
                      <strong>Left (OS):</strong> SPH {savedPrescription.os.sph || '0.00'} / CYL {savedPrescription.os.cyl || '0.00'}
                    </div>
                  </>
                ) : (
                  <p style={{ color: 'var(--ink-muted)' }}>
                    No hospital prescription saved yet.
                  </p>
                )}
              </div>

              {/* Red Logout Button at Bottom of About User */}
              <button
                type="button"
                className="btn-logout-red"
                onClick={() => {
                  onClose();
                  onLogout();
                }}
              >
                <LogOut size={17} /> Logout
              </button>
            </>
          )}

          {activeSection === 'profile' && (
            <form onSubmit={handleSaveProfile} style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <div className="form-field">
                <label>Username / Full Name *</label>
                <input
                  value={profileForm.name}
                  onChange={(e) => setProfileForm({ ...profileForm, name: e.target.value })}
                  placeholder="Enter username"
                  required
                />
              </div>
              <div className="form-field">
                <label>Phone Number (OTP Verification) *</label>
                <div style={{ display: 'flex', gap: '0.4rem' }}>
                  <input
                    style={{ flex: 1 }}
                    value={profileForm.phone}
                    onChange={(e) => {
                      setProfileForm({ ...profileForm, phone: e.target.value });
                      setOtpVerified(false);
                    }}
                    placeholder="+91 98765 43210"
                    required
                  />
                  <button type="button" className="pill-btn" onClick={handleSendOtp}>
                    <KeyRound size={14} /> OTP
                  </button>
                </div>
                {otpVerified && (
                  <span className="otp-verified-badge">
                    <CheckCircle2 size={14} /> Verified
                  </span>
                )}
                {otpSent && !otpVerified && (
                  <div className="otp-row">
                    <input
                      style={{ width: '115px', padding: '0.35rem 0.5rem' }}
                      placeholder="6-digit OTP"
                      value={otpInput}
                      onChange={(e) => setOtpInput(e.target.value)}
                    />
                    <button type="button" className="pill-btn primary" onClick={handleVerifyOtp}>
                      Verify
                    </button>
                    <small style={{ color: 'var(--accent-dark)' }}>Demo: {demoOtp}</small>
                  </div>
                )}
                {otpError && <span className="error-text">{otpError}</span>}
              </div>
              <div className="form-field">
                <label>Email ID *</label>
                <input
                  type="email"
                  value={profileForm.email}
                  onChange={(e) => setProfileForm({ ...profileForm, email: e.target.value })}
                  placeholder="user@example.in"
                  required
                />
              </div>
              <div className="form-field">
                <label>Delivery Address *</label>
                <textarea
                  rows={2}
                  value={profileForm.address}
                  onChange={(e) => setProfileForm({ ...profileForm, address: e.target.value })}
                  required
                />
              </div>
              <button type="submit" className="btn-buy">
                Save Profile Changes
              </button>
              {savedNotice && (
                <div style={{ color: 'var(--success)', fontSize: '0.84rem', fontWeight: 600 }}>
                  <CheckCircle2 size={15} style={{ verticalAlign: 'middle' }} /> {savedNotice}
                </div>
              )}
            </form>
          )}

          {activeSection === 'manage' && (
            <>
              <div className="info-card">
                <strong style={{ fontSize: '0.95rem' }}>Switch Active Account ({accounts.length})</strong>
                {accounts.map((acc, idx) => (
                  <button
                    key={`${acc.email}-${idx}`}
                    type="button"
                    className={`sidebar-nav-btn ${idx === activeAccountIndex ? 'active' : ''}`}
                    style={{ border: '1px solid var(--border)' }}
                    onClick={() => onSwitchAccount(idx)}
                  >
                    <span>
                      <strong>{acc.name || `Account ${idx + 1}`}</strong>
                      <div style={{ fontSize: '0.75rem', color: 'var(--ink-muted)' }}>{acc.email || acc.phone}</div>
                    </span>
                    {idx === activeAccountIndex && <CheckCircle2 size={16} color="var(--success)" />}
                  </button>
                ))}
              </div>

              <form onSubmit={handleCreateAccount} className="info-card" style={{ gap: '0.65rem' }}>
                <strong style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                  <UserPlus size={16} color="var(--accent-dark)" /> Add One More Account
                </strong>
                <div className="form-field">
                  <label>Username / Full Name *</label>
                  <input
                    value={newAccForm.name}
                    onChange={(e) => setNewAccForm({ ...newAccForm, name: e.target.value })}
                    placeholder="e.g. Kavya Verma"
                    required
                  />
                </div>
                <div className="form-field">
                  <label>Phone Number *</label>
                  <input
                    value={newAccForm.phone}
                    onChange={(e) => setNewAccForm({ ...newAccForm, phone: e.target.value })}
                    placeholder="+91 98111 22334"
                    required
                  />
                </div>
                <div className="form-field">
                  <label>Email ID *</label>
                  <input
                    type="email"
                    value={newAccForm.email}
                    onChange={(e) => setNewAccForm({ ...newAccForm, email: e.target.value })}
                    placeholder="kavya@example.in"
                    required
                  />
                </div>
                <div className="form-field">
                  <label>Address *</label>
                  <input
                    value={newAccForm.address}
                    onChange={(e) => setNewAccForm({ ...newAccForm, address: e.target.value })}
                    placeholder="City, State, PIN"
                    required
                  />
                </div>
                <button type="submit" className="btn-buy">
                  <UserPlus size={15} /> Add Account
                </button>
                {savedNotice && (
                  <div style={{ color: 'var(--success)', fontSize: '0.84rem', fontWeight: 600 }}>
                    {savedNotice}
                  </div>
                )}
              </form>
            </>
          )}

          {activeSection === 'settings' && (
            <div>
              <div className="toggle-row">
                <div>
                  <strong>Order &amp; Arrival SMS/Email Alerts</strong>
                  <div style={{ fontSize: '0.76rem', color: 'var(--ink-muted)' }}>
                    Live location &amp; arrival date updates
                  </div>
                </div>
                <input
                  type="checkbox"
                  checked={settings.orderAlerts}
                  onChange={(e) => onUpdateSettings({ ...settings, orderAlerts: e.target.checked })}
                />
              </div>
              <div className="toggle-row">
                <div>
                  <strong>Prescription Renewal Reminder</strong>
                  <div style={{ fontSize: '0.76rem', color: 'var(--ink-muted)' }}>
                    Remind every 12 months for eye checkup
                  </div>
                </div>
                <input
                  type="checkbox"
                  checked={settings.rxReminder}
                  onChange={(e) => onUpdateSettings({ ...settings, rxReminder: e.target.checked })}
                />
              </div>
              <div className="toggle-row">
                <div>
                  <strong>Region &amp; Currency</strong>
                  <div style={{ fontSize: '0.76rem', color: 'var(--ink-muted)' }}>India (₹ INR)</div>
                </div>
                <span style={{ fontWeight: 600, fontSize: '0.85rem' }}>₹ INR</span>
              </div>
            </div>
          )}
        </div>
      </aside>
    </div>
  );
}
