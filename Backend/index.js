const fs = require('fs');
const path = require('path');
const express = require('express');
const cors = require('cors');
const multer = require('multer');
const db = require('./db');

const app = express();
const PORT = 5000;

const uploadsDir = path.join(__dirname, 'uploads');
if (!fs.existsSync(uploadsDir)) {
  fs.mkdirSync(uploadsDir, { recursive: true });
}

const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, uploadsDir),
  filename: (req, file, cb) => {
    const ext = path.extname(file.originalname) || '.jpg';
    cb(null, `frame-${Date.now()}${ext}`);
  }
});
const upload = multer({ storage });

app.use(cors());
app.use(express.json());
app.use('/uploads', express.static(uploadsDir));

app.get('/api/health', (req, res) => {
  res.json({ status: 'ok' });
});

app.post('/api/upload', upload.single('image'), (req, res) => {
  if (!req.file) {
    return res.status(400).json({ error: 'No image file uploaded' });
  }
  res.status(201).json({
    url: `http://localhost:${PORT}/uploads/${req.file.filename}`
  });
});

app.get('/api/items', (req, res) => {
  const rows = db.prepare('SELECT * FROM items ORDER BY id DESC').all();
  res.json(rows);
});

app.post('/api/items', (req, res) => {
  const {
    title,
    category = 'Normal Glass Frames',
    price = 1500,
    image_url = '/images/frame-classic-tortoise.jpg',
    shape = 'Rectangular',
    color = 'Tortoiseshell',
    lens_material = 'Polycarbonate',
    frame_material = 'Full-rim frames',
    warranty = '1-Year Frame & Lens Warranty',
    description = ''
  } = req.body || {};

  if (!title || typeof title !== 'string' || !title.trim()) {
    return res.status(400).json({ error: 'title is required' });
  }

  const info = db
    .prepare(
      `INSERT INTO items (title, category, price, image_url, shape, color, lens_material, frame_material, warranty, description)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`
    )
    .run(
      title.trim(),
      String(category),
      Number(price) || 1500,
      String(image_url),
      String(shape),
      String(color),
      String(lens_material),
      String(frame_material),
      String(warranty),
      String(description)
    );

  const created = db
    .prepare('SELECT * FROM items WHERE id = ?')
    .get(info.lastInsertRowid);

  res.status(201).json(created);
});

app.delete('/api/items/:id', (req, res) => {
  const id = Number(req.params.id);
  if (!Number.isInteger(id)) {
    return res.status(400).json({ error: 'Invalid item ID' });
  }

  const info = db.prepare('DELETE FROM items WHERE id = ?').run(id);
  if (info.changes === 0) {
    return res.status(404).json({ error: 'Item not found' });
  }

  res.json({ deleted: true, id });
});

app.listen(PORT, () => {
  console.log(`Backend server running on http://localhost:${PORT}`);
});
