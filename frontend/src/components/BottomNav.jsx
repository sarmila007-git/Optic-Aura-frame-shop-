import { Home, LayoutGrid, PackageCheck, ShoppingBag } from 'lucide-react';

export default function BottomNav({ activeTab, onChangeTab, cartCount, ordersCount }) {
  const tabs = [
    { id: 'home', label: 'Home', icon: Home },
    { id: 'categories', label: 'Categories', icon: LayoutGrid },
    { id: 'orders', label: 'Orders', icon: PackageCheck, badge: ordersCount },
    { id: 'cart', label: 'Cart List', icon: ShoppingBag, badge: cartCount }
  ];

  return (
    <nav className="bottom-nav" aria-label="Primary bottom navigation">
      {tabs.map((tab) => {
        const Icon = tab.icon;
        const isActive = activeTab === tab.id;
        return (
          <button
            key={tab.id}
            className={`bottom-nav-btn ${isActive ? 'active' : ''}`}
            onClick={() => onChangeTab(tab.id)}
          >
            <Icon size={20} />
            <span>{tab.label}</span>
            {tab.badge > 0 && <span className="bottom-badge">{tab.badge}</span>}
          </button>
        );
      })}
    </nav>
  );
}
