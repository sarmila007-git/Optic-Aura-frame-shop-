import { useState } from 'react';
import { X, Upload, PlusCircle, Trash2, CheckCircle2, Shield } from 'lucide-react';
import {
  PRODUCT_TYPES,
  COLORS,
  SHAPES,
  LENS_MATERIALS,
  FRAME_MATERIALS,
  formatINR
} from '../data/frames';

export default function AdminPortalModal({
  open,
  onClose,
  dbItems,
  onProductCreated,
  onProductDeleted
}) {
  const [form, setForm] = useState({
    title: '',
    category: 'Normal Glass Frames',
    price: 1500,
    image_url: '/images/frame-classic-tortoise.jpg',
    shape: 'Rectangular',
    color: 'Tortoiseshell',
    lens_material: 'Polycarbonate',
    frame_material: 'Full-rim frames',
    warranty: '1-Year Frame & Lens Warranty',
    description: ''
  });

  const [uploading, setUploading] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [statusMsg, setStatusMsg] = useState('');
  const [errorMsg, setErrorMsg] = useState('');

  if (!open) return null;

  const handleImageUpload = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploading(true);
    setErrorMsg('');
    try {
      const fd = new FormData();
      fd.append('image', file);
      const res = await fetch('http://localhost:5000/api/upload', {
        method: 'POST',
        body: fd
      });
      if (!res.ok) throw new Error('Upload failed');
      const data = await res.json();
      setForm((prev) => ({ ...prev, image_url: data.url }));
      setStatusMsg('Image uploaded to server!');
    } catch {
      setErrorMsg('Could not upload image. Ensure Backend (port 5000) is running.');
    } finally {
      setUploading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.title.trim()) {
      setErrorMsg('Product name is required.');
      return;
    }
    setSubmitting(true);
    setErrorMsg('');
    setStatusMsg('');

    try {
      const res = await fetch('http://localhost:5000/api/items', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form)
      });
      if (!res.ok) throw new Error('Failed to save product');
      const created = await res.json();
      onProductCreated(created);
      setStatusMsg(`Saved "${created.title}" to SQLite database!`);
      setForm({
        title: '',
        category: 'Normal Glass Frames',
        price: 1500,
        image_url: '/images/frame-classic-tortoise.jpg',
        shape: 'Rectangular',
        color: 'Tortoiseshell',
        lens_material: 'Polycarbonate',
        frame_material: 'Full-rim frames',
        warranty: '1-Year Frame & Lens Warranty',
        description: ''
      });
    } catch {
      setErrorMsg('Failed to save to database. Ensure Backend (port 5000) is running.');
    } finally {
      setSubmitting(false);
    }
  };

  const handleDelete = async (id) => {
    try {
      const res = await fetch(`http://localhost:5000/api/items/${id}`, {
        method: 'DELETE'
      });
      if (res.ok) {
        onProductDeleted(id);
      }
    } catch {
      setErrorMsg('Could not delete item from database.');
    }
  };

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal-panel" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.55rem' }}>
            <Shield size={20} color="var(--accent-dark)" />
            <div>
              <h2>Admin Portal — Add Product to Database</h2>
              <small style={{ color: 'var(--ink-muted)' }}>
                Upload product photos from your device and save directly to SQLite
              </small>
            </div>
          </div>
          <button className="icon-close" onClick={onClose} aria-label="Close Admin Portal">
            <X size={18} />
          </button>
        </div>

        <div className="modal-body">
          <form onSubmit={handleSubmit} className="form-section">
            <div className="section-title">
              <PlusCircle size={18} color="var(--accent-dark)" />
              Add New Eyewear Product
            </div>

            <div className="form-grid" style={{ marginTop: '0.75rem' }}>
              <div className="form-field">
                <label>Product Name / Title *</label>
                <input
                  value={form.title}
                  onChange={(e) => setForm({ ...form, title: e.target.value })}
                  placeholder="e.g. RayBan Classic Aviator"
                  required
                />
              </div>

              <div className="form-field">
                <label>Category *</label>
                <select
                  value={form.category}
                  onChange={(e) => setForm({ ...form, category: e.target.value })}
                >
                  {PRODUCT_TYPES.filter((t) => t !== 'All').map((t) => (
                    <option key={t} value={t}>{t}</option>
                  ))}
                </select>
              </div>

              <div className="form-field">
                <label>Price (₹ INR) *</label>
                <input
                  type="number"
                  min={500}
                  max={50000}
                  value={form.price}
                  onChange={(e) => setForm({ ...form, price: Number(e.target.value) })}
                  required
                />
              </div>

              <div className="form-field">
                <label>Shape</label>
                <select
                  value={form.shape}
                  onChange={(e) => setForm({ ...form, shape: e.target.value })}
                >
                  {SHAPES.filter((s) => s !== 'All').map((s) => (
                    <option key={s} value={s}>{s}</option>
                  ))}
                </select>
              </div>

              <div className="form-field">
                <label>Color</label>
                <select
                  value={form.color}
                  onChange={(e) => setForm({ ...form, color: e.target.value })}
                >
                  {COLORS.filter((c) => c !== 'All').map((c) => (
                    <option key={c} value={c}>{c}</option>
                  ))}
                </select>
              </div>

              <div className="form-field">
                <label>Lens Material</label>
                <select
                  value={form.lens_material}
                  onChange={(e) => setForm({ ...form, lens_material: e.target.value })}
                >
                  {LENS_MATERIALS.filter((l) => l !== 'All').map((l) => (
                    <option key={l} value={l}>{l}</option>
                  ))}
                </select>
              </div>

              <div className="form-field">
                <label>Frame Material</label>
                <select
                  value={form.frame_material}
                  onChange={(e) => setForm({ ...form, frame_material: e.target.value })}
                >
                  {FRAME_MATERIALS.filter((fm) => fm !== 'All').map((fm) => (
                    <option key={fm} value={fm}>{fm}</option>
                  ))}
                </select>
              </div>

              <div className="form-field">
                <label>Warranty</label>
                <input
                  value={form.warranty}
                  onChange={(e) => setForm({ ...form, warranty: e.target.value })}
                />
              </div>

              <div className="form-field full">
                <label>Product Image (Upload from Computer)</label>
                <div className="upload-box" style={{ marginTop: 0 }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                    <img
                      src={form.image_url}
                      alt="Preview"
                      style={{ width: 64, height: 48, objectFit: 'contain', borderRadius: 6, background: '#f5f2ec' }}
                    />
                    <span style={{ fontSize: '0.8rem', color: 'var(--ink-muted)' }}>
                      {uploading ? 'Uploading...' : form.image_url}
                    </span>
                  </div>
                  <label className="pill-btn" style={{ cursor: 'pointer' }}>
                    <Upload size={15} /> Choose Image
                    <input
                      type="file"
                      accept="image/*"
                      style={{ display: 'none' }}
                      onChange={handleImageUpload}
                    />
                  </label>
                </div>
              </div>

              <div className="form-field full">
                <label>Description / Features</label>
                <textarea
                  rows={2}
                  value={form.description}
                  onChange={(e) => setForm({ ...form, description: e.target.value })}
                  placeholder="Describe frame material, UV protection, and fit..."
                />
              </div>
            </div>

            {errorMsg && <div className="error-text" style={{ marginTop: '0.6rem' }}>{errorMsg}</div>}
            {statusMsg && (
              <div style={{ color: 'var(--success)', fontSize: '0.85rem', fontWeight: 600, marginTop: '0.6rem', display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
                <CheckCircle2 size={16} /> {statusMsg}
              </div>
            )}

            <button
              type="submit"
              className="btn-buy"
              disabled={submitting || uploading}
              style={{ marginTop: '0.9rem' }}
            >
              <PlusCircle size={16} /> {submitting ? 'Saving...' : 'Save Product to Database'}
            </button>
          </form>

          {/* Database Products List */}
          <div className="form-section">
            <div className="section-title">Database Products ({dbItems.length})</div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem', marginTop: '0.6rem' }}>
              {dbItems.map((item) => (
                <div
                  key={item.id}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    gap: '0.75rem',
                    padding: '0.6rem 0.75rem',
                    border: '1px solid var(--border)',
                    borderRadius: 10
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.7rem' }}>
                    <img
                      src={item.image_url || '/images/frame-classic-tortoise.jpg'}
                      alt={item.title}
                      style={{ width: 52, height: 39, objectFit: 'contain', borderRadius: 6, background: '#f5f2ec' }}
                    />
                    <div>
                      <strong style={{ fontSize: '0.9rem' }}>{item.title}</strong>
                      <div style={{ fontSize: '0.78rem', color: 'var(--ink-muted)' }}>
                        {item.category} • {formatINR(item.price)}
                      </div>
                    </div>
                  </div>
                  <button
                    type="button"
                    className="icon-btn"
                    onClick={() => handleDelete(item.id)}
                    title="Delete from database"
                  >
                    <Trash2 size={15} color="var(--danger)" />
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
