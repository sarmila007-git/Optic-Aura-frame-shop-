import { useEffect, useMemo, useRef, useState } from 'react';
import {
  Menu,
  Search,
  Glasses,
  LogOut,
  UserCheck,
  Heart,
  Camera,
  FolderOpen,
  SlidersHorizontal,
  X,
  Shield
} from 'lucide-react';
import {
  FRAMES,
  PRODUCT_TYPES,
  COLORS,
  SHAPES,
  MODELS,
  LENS_MATERIALS,
  FRAME_MATERIALS,
  INITIAL_ORDERS,
  formatINR
} from './data/frames';
import FrameSplashScreen from './components/FrameSplashScreen';
import LeftSidebar from './components/LeftSidebar';
import BottomNav from './components/BottomNav';
import FrameCard from './components/FrameCard';
import CustomizeModal from './components/CustomizeModal';
import OrdersView from './components/OrdersView';
import CartView from './components/CartView';
import WishlistDrawer from './components/WishlistDrawer';
import AdminPortalModal from './components/AdminPortalModal';

export default function App() {
  const [splashMode, setSplashMode] = useState('welcome'); // 'welcome' | 'none' | 'thankyou'
  const [activeTab, setActiveTab] = useState('home'); // 'home' | 'categories' | 'orders' | 'cart'
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [wishlistOpen, setWishlistOpen] = useState(false);
  const [showFilters, setShowFilters] = useState(true);

  const [searchQuery, setSearchQuery] = useState('');
  const [visualSearchImage, setVisualSearchImage] = useState('');
  const cameraInputRef = useRef(null);
  const browseInputRef = useRef(null);

  const [productType, setProductType] = useState('All');
  const [maxPrice, setMaxPrice] = useState(10000);
  const [selectedColor, setSelectedColor] = useState('All');
  const [selectedShape, setSelectedShape] = useState('All');
  const [selectedModel, setSelectedModel] = useState('All');
  const [selectedLensMat, setSelectedLensMat] = useState('All');
  const [selectedFrameMat, setSelectedFrameMat] = useState('All');

  const [selectedFrame, setSelectedFrame] = useState(null);
  const [wishlistIds, setWishlistIds] = useState(['aurelia-tortoise', 'solis-sun-aviator']);

  const [accounts, setAccounts] = useState([
    {
      name: 'Aarav Sharma',
      phone: '+91 98765 43210',
      email: 'aarav.sharma@example.in',
      address: '42 Indiranagar 100ft Rd, Bengaluru, Karnataka 560038',
      avatarId: 'av1',
      avatarImage: '',
      phoneVerified: true
    }
  ]);
  const [activeAccountIndex, setActiveAccountIndex] = useState(0);
  const activeAccount = accounts[activeAccountIndex] || accounts[0];

  const [savedPrescription, setSavedPrescription] = useState(null);
  const [settings, setSettings] = useState({
    orderAlerts: true,
    rxReminder: true
  });

  const [cart, setCart] = useState([]);
  const [orders, setOrders] = useState(INITIAL_ORDERS);
  const [apiConnected, setApiConnected] = useState(false);
  const [adminOpen, setAdminOpen] = useState(false);
  const [dbItems, setDbItems] = useState([]);

  useEffect(() => {
    fetch('http://localhost:5000/api/health')
      .then((res) => (res.ok ? res.json() : Promise.reject()))
      .then((data) => {
        if (data?.status === 'ok') setApiConnected(true);
      })
      .catch(() => setApiConnected(false));

    fetch('http://localhost:5000/api/items')
      .then((res) => (res.ok ? res.json() : []))
      .then((rows) => {
        if (Array.isArray(rows)) setDbItems(rows);
      })
      .catch(() => {});
  }, []);

  const handleVisualSearchFile = (e) => {
    const file = e.target.files?.[0];
    if (file) {
      setVisualSearchImage(file.name);
      setActiveTab('home');
    }
  };

  const toggleWishlist = (frameId) => {
    setWishlistIds((prev) =>
      prev.includes(frameId) ? prev.filter((id) => id !== frameId) : [...prev, frameId]
    );
  };

  const wishlistFrames = useMemo(
    () => FRAMES.filter((f) => wishlistIds.includes(f.id)),
    [wishlistIds]
  );

  const allFrames = useMemo(() => {
    const customFromDb = dbItems
      .filter((item) => !FRAMES.some((f) => f.name === item.title))
      .map((item) => ({
        id: `db-${item.id}`,
        name: item.title,
        model: 'Atelier',
        productType: item.category || 'Normal Glass Frames',
        shape: item.shape || 'Rectangular',
        color: item.color || 'Tortoiseshell',
        lensMaterial: item.lens_material || 'Polycarbonate',
        frameMaterialType: item.frame_material || 'Full-rim frames',
        materialDetail: item.description || 'Added via Admin Portal.',
        features: ['Added via Admin Portal', item.warranty || '1-Year Warranty'],
        warranty: item.warranty || '1-Year Frame & Lens Warranty',
        wornByLabel: 'Admin Added Product',
        price: Number(item.price) || 1500,
        rating: 4.8,
        dimensions: 'Standard Fit',
        image: item.image_url || '/images/frame-classic-tortoise.jpg',
        tintOverlay: 'none',
        description: item.description || 'Custom product added from Admin Portal.'
      }));
    return [...customFromDb, ...FRAMES];
  }, [dbItems]);

  const filteredFrames = useMemo(() => {
    return allFrames.filter((f) => {
      if (productType !== 'All' && f.productType !== productType) return false;
      if (f.price > maxPrice || f.price < 1000) return false;
      if (selectedColor !== 'All' && f.color !== selectedColor) return false;
      if (selectedShape !== 'All' && f.shape !== selectedShape) return false;
      if (selectedModel !== 'All' && f.model !== selectedModel) return false;
      if (selectedLensMat !== 'All' && f.lensMaterial !== selectedLensMat) return false;
      if (selectedFrameMat !== 'All' && f.frameMaterialType !== selectedFrameMat) return false;

      const q = searchQuery.trim().toLowerCase();
      if (!q) return true;
      return (
        f.name.toLowerCase().includes(q) ||
        f.productType.toLowerCase().includes(q) ||
        f.shape.toLowerCase().includes(q) ||
        f.color.toLowerCase().includes(q) ||
        f.model.toLowerCase().includes(q) ||
        f.lensMaterial.toLowerCase().includes(q)
      );
    });
  }, [
    productType,
    maxPrice,
    selectedColor,
    selectedShape,
    selectedModel,
    selectedLensMat,
    selectedFrameMat,
    searchQuery
  ]);

  const resetFilters = () => {
    setProductType('All');
    setMaxPrice(10000);
    setSelectedColor('All');
    setSelectedShape('All');
    setSelectedModel('All');
    setSelectedLensMat('All');
    setSelectedFrameMat('All');
    setSearchQuery('');
    setVisualSearchImage('');
  };

  const handleAddToCart = (cartItem) => {
    setAccounts((prev) =>
      prev.map((acc, idx) =>
        idx === activeAccountIndex ? { ...acc, ...cartItem.identity } : acc
      )
    );
    setSavedPrescription(cartItem.prescription);
    setCart((prev) => [...prev, cartItem]);
    setSelectedFrame(null);
    setActiveTab('cart');
  };

  const handleRemoveCartItem = (cartItemId) => {
    setCart((prev) => prev.filter((item) => item.cartItemId !== cartItemId));
  };

  const handlePlaceOrder = (paymentMethod) => {
    const today = new Date();
    const arrival = new Date(today);
    arrival.setDate(today.getDate() + 5);
    const formatDate = (d) => d.toISOString().split('T')[0];

    const newOrders = cart.map((item, idx) => ({
      orderId: `OA-IND-${Math.floor(1000 + Math.random() * 9000)}-${idx + 1}`,
      createdAt: formatDate(today),
      arrivalDate: formatDate(arrival),
      etaText: 'Arriving in 5 days',
      currentLocation: 'Chennai Optical Lab — Hospital Prescription Received',
      stageIndex: 0,
      paymentMethod,
      totalAmount: item.totalPrice,
      frame: item.frame,
      lensType: item.lensType,
      coating: item.coating,
      identity: item.identity,
      prescription: item.prescription,
      productRating: 0,
      deliverySatisfaction: 0
    }));

    setOrders((prev) => [...newOrders, ...prev]);
    cart.forEach((item) => {
      fetch('http://localhost:5000/api/items', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          title: `${item.frame.name} (${item.lensType.name})`,
          category: item.frame.productType,
          price: item.totalPrice
        })
      }).catch(() => {});
    });
    setCart([]);
    setActiveTab('orders');
  };

  const handleRateOrder = (orderId, field, value) => {
    setOrders((prev) =>
      prev.map((o) => (o.orderId === orderId ? { ...o, [field]: value } : o))
    );
  };

  const renderFilterPanel = () => (
    <div className="filter-panel">
      <div className="filter-field">
        <label>Amount (₹1,000 – {formatINR(maxPrice)})</label>
        <input
          type="range"
          min={1000}
          max={10000}
          step={250}
          value={maxPrice}
          onChange={(e) => setMaxPrice(Number(e.target.value))}
        />
      </div>

      <div className="filter-field">
        <label>Color</label>
        <select value={selectedColor} onChange={(e) => setSelectedColor(e.target.value)}>
          {COLORS.map((c) => (
            <option key={c} value={c}>{c}</option>
          ))}
        </select>
      </div>

      <div className="filter-field">
        <label>Shape</label>
        <select value={selectedShape} onChange={(e) => setSelectedShape(e.target.value)}>
          {SHAPES.map((s) => (
            <option key={s} value={s}>{s}</option>
          ))}
        </select>
      </div>

      <div className="filter-field">
        <label>Model</label>
        <select value={selectedModel} onChange={(e) => setSelectedModel(e.target.value)}>
          {MODELS.map((m) => (
            <option key={m} value={m}>{m}</option>
          ))}
        </select>
      </div>

      <div className="filter-field">
        <label>Lens Material</label>
        <select value={selectedLensMat} onChange={(e) => setSelectedLensMat(e.target.value)}>
          {LENS_MATERIALS.map((lm) => (
            <option key={lm} value={lm}>{lm}</option>
          ))}
        </select>
      </div>

      <div className="filter-field">
        <label>Frame Material</label>
        <select value={selectedFrameMat} onChange={(e) => setSelectedFrameMat(e.target.value)}>
          {FRAME_MATERIALS.map((fm) => (
            <option key={fm} value={fm}>{fm}</option>
          ))}
        </select>
      </div>
    </div>
  );

  return (
    <>
      {splashMode !== 'none' && (
        <FrameSplashScreen
          mode={splashMode}
          onContinue={() => setSplashMode('none')}
        />
      )}

      <header className="site-header">
        <div className="header-inner">
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
            <button
              className="icon-btn"
              onClick={() => setSidebarOpen(true)}
              aria-label="Open left menu"
              title="About User, Edit Profile, Manage Account, Settings"
            >
              <Menu size={20} />
            </button>
            <button className="brand-btn" onClick={() => setActiveTab('home')}>
              <span className="brand-icon">
                <Glasses size={20} />
              </span>
              <span>
                <span className="brand-name" style={{ display: 'block' }}>OpticAura</span>
                <span className="brand-tag">Frames • Sunglasses • Coolers • Contacts</span>
              </span>
            </button>
          </div>

          <div className="header-actions" style={{ flexWrap: 'wrap' }}>
            {/* Search Bar with Camera & Browse Visual Search */}
            <div className="search-visual-wrap">
              <Search size={16} color="var(--ink-muted)" />
              <input
                type="text"
                placeholder="Search frames, shapes, materials..."
                value={searchQuery}
                onChange={(e) => {
                  setSearchQuery(e.target.value);
                  if (activeTab !== 'home' && activeTab !== 'categories') {
                    setActiveTab('home');
                  }
                }}
              />
              <button
                type="button"
                className="search-icon-btn"
                title="Search using Camera"
                aria-label="Search using Camera"
                onClick={() => cameraInputRef.current?.click()}
              >
                <Camera size={15} />
              </button>
              <button
                type="button"
                className="search-icon-btn"
                title="Browse image from device"
                aria-label="Browse image from device"
                onClick={() => browseInputRef.current?.click()}
              >
                <FolderOpen size={15} />
              </button>
              <input
                ref={cameraInputRef}
                type="file"
                accept="image/*"
                capture="environment"
                style={{ display: 'none' }}
                onChange={handleVisualSearchFile}
              />
              <input
                ref={browseInputRef}
                type="file"
                accept="image/*"
                style={{ display: 'none' }}
                onChange={handleVisualSearchFile}
              />
            </div>

            {/* Admin Button next to Search Bar in Purple Text */}
            <button
              className="pill-btn"
              onClick={() => setAdminOpen(true)}
              title="Open Admin Portal"
              style={{ color: '#7c3aed', borderColor: '#ddd6fe', fontWeight: 700 }}
            >
              <Shield size={15} color="#7c3aed" /> Admin
            </button>

            {/* Top-Right Wishlist */}
            <button
              className="pill-btn"
              onClick={() => setWishlistOpen(true)}
              aria-label="Open Wishlist"
              title="Saved Wishlist"
            >
              <Heart size={16} color="#dc2626" fill={wishlistIds.length > 0 ? '#dc2626' : 'none'} />
              <span>Wishlist</span>
              <span className="badge">{wishlistIds.length}</span>
            </button>

            <button
              className="pill-btn"
              onClick={() => setSidebarOpen(true)}
              title="View or edit your profile"
            >
              <UserCheck size={16} />
              <span>{activeAccount.name ? activeAccount.name.split(' ')[0] : 'Profile'}</span>
            </button>

            <button
              className="pill-btn"
              onClick={() => setSplashMode('thankyou')}
              title="Close App"
            >
              <LogOut size={15} /> Exit
            </button>
            {apiConnected && (
              <span
                className="status-chip"
                title="Connected to http://localhost:5000"
                style={{ fontSize: '0.75rem' }}
              >
                API: Connected
              </span>
            )}
          </div>
        </div>
      </header>

      <main className="app-main">
        {activeTab === 'home' && (
          <>
            <section className="home-hero">
              <div className="hero-card">
                <div>
                  <h1>Frames, Sunglasses, Coolers &amp; Contact Lenses</h1>
                  <p>
                    Real product photography with front, back, side &amp; worn views. Pair any frame with custom lenses crafted from your hospital or clinic eyesight prescription.
                  </p>
                  <div className="hero-steps">
                    <span className="hero-step-chip">₹1,000–₹10,000 Filter</span>
                    <span className="hero-step-chip">OTP Verified Identity</span>
                    <span className="hero-step-chip">Hospital Rx</span>
                    <span className="hero-step-chip">Online Pay &amp; COD</span>
                  </div>
                </div>
                <img
                  src="/images/splash-hero.jpg"
                  alt="Signature Optical Frame"
                  className="hero-preview-img"
                />
              </div>
            </section>

            <section className="catalog-section">
              {visualSearchImage && (
                <div
                  className="info-card"
                  style={{
                    flexDirection: 'row',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    marginBottom: '1rem'
                  }}
                >
                  <span>
                    <strong>Visual Search Active:</strong> Showing closest matching frames for{' '}
                    <code>{visualSearchImage}</code>
                  </span>
                  <button className="pill-btn" onClick={() => setVisualSearchImage('')}>
                    <X size={14} /> Clear
                  </button>
                </div>
              )}

              <div className="filter-bar">
                <div className="category-pills">
                  {PRODUCT_TYPES.map((pt) => (
                    <button
                      key={pt}
                      className={`cat-pill ${productType === pt ? 'active' : ''}`}
                      onClick={() => setProductType(pt)}
                    >
                      {pt}
                    </button>
                  ))}
                </div>
                <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
                  <button className="pill-btn" onClick={() => setShowFilters((s) => !s)}>
                    <SlidersHorizontal size={15} /> {showFilters ? 'Hide Filters' : 'Show Filters'}
                  </button>
                  <button className="pill-btn" onClick={resetFilters}>
                    Reset
                  </button>
                  <span className="results-count">
                    {filteredFrames.length} of {FRAMES.length} items
                  </span>
                </div>
              </div>

              {showFilters && renderFilterPanel()}

              <div className="frames-grid">
                {filteredFrames.map((frame) => (
                  <FrameCard
                    key={frame.id}
                    frame={frame}
                    isWishlisted={wishlistIds.includes(frame.id)}
                    onToggleWishlist={toggleWishlist}
                    onSelect={(f) => setSelectedFrame(f)}
                  />
                ))}
              </div>
            </section>
          </>
        )}

        {activeTab === 'categories' && (
          <section className="page-container">
            <div style={{ marginBottom: '1.25rem' }}>
              <h2 style={{ fontSize: '2rem', fontWeight: 700 }}>Shop by Category &amp; Material</h2>
              <p style={{ color: 'var(--ink-muted)', fontSize: '0.92rem' }}>
                Explore Normal Glass Frames, Sunglasses, Contact Lenses, and Coolers in INR (₹).
              </p>
            </div>

            <div className="category-showcase-grid">
              {PRODUCT_TYPES.map((pt) => {
                const list = pt === 'All' ? FRAMES : FRAMES.filter((f) => f.productType === pt);
                const minPrice = Math.min(...list.map((f) => f.price));
                return (
                  <button
                    key={pt}
                    className={`category-tile ${productType === pt ? 'active' : ''}`}
                    onClick={() => setProductType(pt)}
                  >
                    <strong style={{ fontSize: '1.08rem' }}>{pt}</strong>
                    <span style={{ fontSize: '0.84rem', color: 'var(--ink-muted)' }}>
                      {list.length} item{list.length > 1 ? 's' : ''} • From {formatINR(minPrice)}
                    </span>
                  </button>
                );
              })}
            </div>

            {renderFilterPanel()}

            <div className="frames-grid">
              {filteredFrames.map((frame) => (
                <FrameCard
                  key={frame.id}
                  frame={frame}
                  isWishlisted={wishlistIds.includes(frame.id)}
                  onToggleWishlist={toggleWishlist}
                  onSelect={(f) => setSelectedFrame(f)}
                />
              ))}
            </div>
          </section>
        )}

        {activeTab === 'orders' && (
          <OrdersView orders={orders} onRateOrder={handleRateOrder} />
        )}

        {activeTab === 'cart' && (
          <CartView
            cart={cart}
            onRemoveItem={handleRemoveCartItem}
            onPlaceOrder={handlePlaceOrder}
            onBrowseHome={() => setActiveTab('home')}
          />
        )}
      </main>

      <BottomNav
        activeTab={activeTab}
        onChangeTab={setActiveTab}
        cartCount={cart.length}
        ordersCount={orders.length}
      />

      <LeftSidebar
        open={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
        accounts={accounts}
        activeAccountIndex={activeAccountIndex}
        onSwitchAccount={setActiveAccountIndex}
        onAddAccount={(newAcc) => {
          setAccounts((prev) => [...prev, newAcc]);
          setActiveAccountIndex(accounts.length);
        }}
        onUpdateActiveAccount={(updated) =>
          setAccounts((prev) =>
            prev.map((acc, idx) => (idx === activeAccountIndex ? updated : acc))
          )
        }
        savedPrescription={savedPrescription}
        settings={settings}
        onUpdateSettings={setSettings}
        onLogout={() => setSplashMode('thankyou')}
      />

      <WishlistDrawer
        open={wishlistOpen}
        onClose={() => setWishlistOpen(false)}
        wishlistFrames={wishlistFrames}
        onRemove={toggleWishlist}
        onSelectFrame={(f) => setSelectedFrame(f)}
      />

      {selectedFrame && (
        <CustomizeModal
          frame={selectedFrame}
          userIdentity={activeAccount}
          savedPrescription={savedPrescription}
          onClose={() => setSelectedFrame(null)}
          onAddToCart={handleAddToCart}
        />
      )}

      <AdminPortalModal
        open={adminOpen}
        onClose={() => setAdminOpen(false)}
        dbItems={dbItems}
        onProductCreated={(created) => setDbItems((prev) => [created, ...prev])}
        onProductDeleted={(id) => setDbItems((prev) => prev.filter((i) => i.id !== id))}
      />
    </>
  );
}
