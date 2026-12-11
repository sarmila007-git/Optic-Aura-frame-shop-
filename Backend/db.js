const path = require('path');
const Database = require('better-sqlite3');

const dbPath = path.join(__dirname, 'database.sqlite');
const db = new Database(dbPath);

db.exec(`
  CREATE TABLE IF NOT EXISTS items (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    title TEXT NOT NULL,
    category TEXT DEFAULT 'Normal Glass Frames',
    price INTEGER DEFAULT 1500,
    image_url TEXT DEFAULT '/images/frame-classic-tortoise.jpg',
    shape TEXT DEFAULT 'Rectangular',
    color TEXT DEFAULT 'Tortoiseshell',
    lens_material TEXT DEFAULT 'Polycarbonate',
    frame_material TEXT DEFAULT 'Full-rim frames',
    warranty TEXT DEFAULT '1-Year Frame & Lens Warranty',
    description TEXT DEFAULT '',
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
  )
`);

// Safely add new columns if upgrading an existing database.sqlite
const existingCols = db
  .prepare("PRAGMA table_info('items')")
  .all()
  .map((c) => c.name);

const extraCols = [
  ['image_url', "TEXT DEFAULT '/images/frame-classic-tortoise.jpg'"],
  ['shape', "TEXT DEFAULT 'Rectangular'"],
  ['color', "TEXT DEFAULT 'Tortoiseshell'"],
  ['lens_material', "TEXT DEFAULT 'Polycarbonate'"],
  ['frame_material', "TEXT DEFAULT 'Full-rim frames'"],
  ['warranty', "TEXT DEFAULT '1-Year Frame & Lens Warranty'"],
  ['description', "TEXT DEFAULT ''"]
];

for (const [col, def] of extraCols) {
  if (!existingCols.includes(col)) {
    db.exec(`ALTER TABLE items ADD COLUMN ${col} ${def}`);
  }
}

const countRow = db.prepare('SELECT COUNT(*) AS count FROM items').get();
if (countRow.count === 0) {
  const insert = db.prepare(
    'INSERT INTO items (title, category, price, image_url, shape, color) VALUES (?, ?, ?, ?, ?, ?)'
  );
  insert.run(
    'Aurelia Classic — Tortoiseshell',
    'Normal Glass Frames',
    2499,
    '/images/frame-classic-tortoise.jpg',
    'Rectangular',
    'Tortoiseshell'
  );
  insert.run(
    'VINCENT CHASE EYEWEAR (VC S13112)',
    'Sunglasses',
    1500,
    'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRRm_r_9dm1ujyE_GjN383VJZnPTL1jKwRjTRhpIF1MVA&s=10',
    'Round',
    'Obsidian'
  );
}

module.exports = db;
