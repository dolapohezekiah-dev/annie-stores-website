
import React, { useState, useMemo } from 'react';
import { HashRouter as Router, Routes, Route, Link, useLocation, useNavigate } from 'react-router-dom';
import { Product, CartItem } from './types';
import { PRODUCTS, CATEGORIES } from './constants';
import { ProductCard } from './components/ProductCard';
import { ProductDetail } from './components/ProductDetail';
import { Checkout } from './components/Checkout';
import { AIShoppingAssistant } from './components/AIShoppingAssistant';

// --- Static Co ntent Pages ---
 
const AboutUs = () => (
  <div className="p-8 max-w-3xl mx-auto space-y-6">
    <h1 className="text-3xl font-black text-orange-600">About Annie Stores</h1>
    <p className="text-gray-600 leading-relaxed">
      Founded in Lagos in 2022, Annie Stores has grown to become Nigeria's premier destination for high-quality female footwear. We believe that every woman deserves to walk in comfort and style without breaking the bank.
    </p>
    <p className="text-gray-600 leading-relaxed">
      Our mission is to democratize high-end fashion by sourcing the best materials and latest designs directly from global manufacturers. From breathable sneakers for your morning run to elegant pumps for that special wedding, we have got you covered.
    </p>
    <img src="https://images.unsplash.com/photo-1441986300917-64674bd600d8?q=80&w=1200" className="rounded-2xl shadow-lg" alt="Store front" />
  </div>
);

const FAQs = () => (
  <div className="p-8 max-w-3xl mx-auto space-y-6">
    <h1 className="text-3xl font-black text-orange-600">Frequently Asked Questions</h1>
    {[
      { q: "How long does delivery take?", a: "Within Lagos, delivery takes 24-48 hours. Outside Lagos, expect 3-5 business days." },
      { q: "What is your return policy?", a: "We offer a 7-day hassle-free return policy if the shoes are unworn and in their original packaging." },
      { q: "Do you have physical stores?", a: "We are currently an online-first store with pick-up points in Ikeja and Lekki." }
    ].map((item, i) => (
      <div key={i} className="bg-white p-4 rounded-xl border border-gray-100 shadow-sm">
        <h3 className="font-bold mb-2">Q: {item.q}</h3>
        <p className="text-sm text-gray-500">A: {item.a}</p>
      </div>
    ))}
  </div>
);

const ContactUs = () => (
  <div className="p-8 max-w-3xl mx-auto space-y-6">
    <h1 className="text-3xl font-black text-orange-600">Contact Us</h1>
    <div className="grid md:grid-cols-2 gap-8">
      <div className="space-y-4">
        <p className="text-gray-600">Need help with your order? Reach out to our 24/7 support team.</p>
        <div>
          <h4 className="font-bold text-sm">Email</h4>
          <p className="text-orange-600 underline">hello@anniestores.ng</p>
        </div>
        <div>
          <h4 className="font-bold text-sm">WhatsApp</h4>
          <p className="text-green-600 underline">+234 813 651 3488</p>
        </div>
      </div>
      <form className="space-y-4">
        <input type="text" placeholder="Your Name" className="w-full bg-white border rounded-xl p-3 focus:ring-2 focus:ring-orange-500" />
        <textarea placeholder="Your Message" rows={4} className="w-full bg-white border rounded-xl p-3 focus:ring-2 focus:ring-orange-500" />
        <button className="bg-orange-600 text-white font-bold py-3 px-8 rounded-xl w-full">Send Message</button>
      </form>
    </div>
  </div>
);

// --- Page Components ---

const Home: React.FC = () => {
  return (
    <div className="space-y-6 pb-20">
      <div className="px-4 pt-4">
        <div className="relative h-44 bg-gradient-to-r from-orange-500 to-red-600 rounded-2xl overflow-hidden flex items-center p-6 text-white shadow-xl shadow-orange-100">
          <div className="z-10">
            <h2 className="text-2xl sm:text-3xl font-extrabold mb-1">ANNIE MEGA SALE</h2>
            <p className="text-sm opacity-90">Up to 70% off on premium footwear</p>
            <Link to="/explore" className="mt-4 inline-block bg-white text-orange-600 px-6 py-2 rounded-full font-bold text-sm shadow-lg hover:scale-105 transition-transform">Shop Now</Link>
          </div>
          <div className="absolute right-0 bottom-0 opacity-20 transform translate-x-1/4 translate-y-1/4">
            <span className="text-[140px]">👠</span>
          </div>
        </div>
      </div>

      <div className="flex gap-4 overflow-x-auto px-4 hide-scrollbar">
        {CATEGORIES.slice(1).map((cat) => (
          <Link to="/explore" key={cat.name} className="flex flex-col items-center gap-2 min-w-[70px]">
            <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center text-2xl shadow-sm border border-gray-100 hover:border-orange-500 transition-colors">
              {cat.icon}
            </div>
            <span className="text-[11px] font-medium text-gray-600">{cat.name}</span>
          </Link>
        ))}
      </div>

      <div className="px-4">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-bold">Today's Deals</h3>
          <Link to="/explore" className="text-orange-600 text-sm font-medium">See all</Link>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-3">
          {PRODUCTS.map(product => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </div>
  );
};

const Explore: React.FC = () => {
  const [activeTab, setActiveTab] = useState('All');
  
  const filteredProducts = useMemo(() => {
    if (activeTab === 'All') return PRODUCTS;
    return PRODUCTS.filter(p => p.category === activeTab);
  }, [activeTab]);

  return (
    <div className="pb-24">
      <div className="sticky top-0 bg-white z-30 border-b border-gray-100 pt-2 shadow-sm">
        <div className="px-4 flex items-center gap-3 pb-2 overflow-x-auto hide-scrollbar">
          {CATEGORIES.map(cat => (
            <button
              key={cat.name}
              onClick={() => setActiveTab(cat.name)}
              className={`px-4 py-1.5 rounded-full text-sm font-medium whitespace-nowrap transition-colors ${
                activeTab === cat.name ? 'bg-orange-600 text-white' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
              }`}
            >
              {cat.name}
            </button>
          ))}
        </div>
      </div>

      <div className="p-4 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3">
        {filteredProducts.concat(filteredProducts).map((p, i) => (
          <ProductCard key={`${p.id}-${i}`} product={p} />
        ))}
      </div>
    </div>
  );
};

const Cart: React.FC<{ items: CartItem[]; updateQuantity: (id: string, size: string, newQuantity: number) => void; onRemove: (id: string, size: string) => void }> = ({ items, updateQuantity, onRemove }) => {
  const navigate = useNavigate();
  const total = items.reduce((acc, item) => acc + item.price * item.quantity, 0);

  const handleCheckout = () => {
    navigate('/checkout', { state: { items, total } });
  };

  return (
    <div className="p-4 pb-24 max-w-2xl mx-auto">
      <h2 className="text-2xl font-bold mb-6">Your Shopping Bag ({items.length})</h2>
      {items.length === 0 ? (
        <div className="text-center py-20">
          <span className="text-6xl block mb-4">🛍️</span>
          <p className="text-gray-500 mb-6">Your cart is empty!</p>
          <Link to="/" className="bg-orange-600 text-white px-8 py-3 rounded-full font-bold">Start Shopping</Link>
        </div>
      ) : (
        <div className="space-y-4">
          {items.map((item) => (
            <div key={`${item.id}-${item.selectedSize}`} className="bg-white p-4 rounded-xl flex gap-4 shadow-sm border border-gray-100">
              <img src={item.image} className="w-20 h-20 object-cover rounded-lg" />
              <div className="flex-grow">
                <div className="flex justify-between">
                  <h4 className="font-medium text-sm">{item.name}</h4>
                  <button onClick={() => onRemove(item.id, item.selectedSize)} className="text-gray-400 hover:text-red-500">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                      <path fillRule="evenodd" d="M9 2a1 1 0 00-.894.553L7.382 4H4a1 1 0 000 2v10a2 2 0 002 2h8a2 2 0 002-2V6a1 1 0 100-2h-3.382l-.724-1.447A1 1 0 0011 2H9zM7 8a1 1 0 012 0v6a1 1 0 11-2 0V8zm5-1a1 1 0 00-1 1v6a1 1 0 102 0V8a1 1 0 00-1-1z" clipRule="evenodd" />
                    </svg>
                  </button>
                </div>
                <p className="text-xs text-gray-400 mb-2">Size: {item.selectedSize}</p>
                <div className="flex justify-between items-center">
                  <span className="font-bold text-orange-600">₦{item.price.toLocaleString()}</span>
                  <div className="flex items-center gap-3 border rounded-lg px-2 py-1">
                    <button onClick={() => updateQuantity(item.id, item.selectedSize, item.quantity - 1)} className="text-gray-400 text-lg w-6">-</button>
                    <span className="text-sm font-bold w-6 text-center">{item.quantity}</span>
                    <button onClick={() => updateQuantity(item.id, item.selectedSize, item.quantity + 1)} className="text-orange-600 text-lg w-6">+</button>
                  </div>
                </div>
              </div>
            </div>
          ))}
          
          <div className="mt-8 bg-white p-6 rounded-2xl shadow-sm border border-gray-100 space-y-3">
            <div className="flex justify-between text-sm">
              <span className="text-gray-500">Subtotal</span>
              <span className="font-medium">₦{total.toLocaleString()}</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-gray-500">Shipping</span>
              <span className="text-green-600 font-medium">FREE</span>
            </div>
            <hr className="border-gray-100" />
            <div className="flex justify-between text-lg font-bold">
              <span>Total</span>
              <span className="text-orange-600">₦{total.toLocaleString()}</span>
            </div>
            <button onClick={handleCheckout} className="w-full bg-orange-600 text-white py-4 rounded-full font-bold text-lg mt-4 shadow-lg shadow-orange-200 hover:bg-orange-700 transition-colors">
              Checkout Now
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

// --- Menu Component ---

const Sidebar: React.FC<{ isOpen: boolean; onClose: () => void }> = ({ isOpen, onClose }) => {
  return (
    <>
      <div 
        onClick={onClose}
        className={`fixed inset-0 bg-black/50 z-50 transition-opacity ${isOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'}`} 
      />
      <div className={`fixed top-0 left-0 bottom-0 w-72 bg-white z-[60] transform transition-transform duration-300 ease-out ${isOpen ? 'translate-x-0' : '-translate-x-full'}`}>
        <div className="p-6 bg-orange-600 text-white flex justify-between items-center">
          <h2 className="text-xl font-bold">Menu</h2>
          <button onClick={onClose}>
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>
        <div className="p-4 space-y-2">
          {[
            { to: "/", label: "Home", icon: "🏠" },
            { to: "/explore", label: "Shop All", icon: "🛒" },
            { to: "/about", label: "About Us", icon: "ℹ️" },
            { to: "/faq", label: "FAQs", icon: "❓" },
            { to: "/contact", label: "Contact Us", icon: "📞" },
          ].map(link => (
            <Link 
              key={link.to} 
              to={link.to} 
              onClick={onClose}
              className="flex items-center gap-4 p-4 hover:bg-orange-50 rounded-xl transition-colors font-medium text-gray-700"
            >
              <span className="text-xl">{link.icon}</span>
              {link.label}
            </Link>
          ))}
        </div>
      </div>
    </>
  );
};

// --- Layout Wrapper ---

const Layout: React.FC<{ children: React.ReactNode; cartCount: number }> = ({ children, cartCount }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();
  const isHomePage = location.pathname === '/';

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      <Sidebar isOpen={isMenuOpen} onClose={() => setIsMenuOpen(false)} />
      
      <nav className="sticky top-0 z-40 bg-white border-b border-gray-100 px-4 py-3 flex items-center justify-between shadow-sm">
        {isHomePage ? (
          <Link to="/" className="text-xl font-black text-orange-600 tracking-tighter">ANNIE STORES</Link>
        ) : (
          <button onClick={() => navigate(-1)} className="p-2 text-gray-600 flex items-center gap-1 -ml-2">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
            </svg>
             <span className="font-semibold text-base">Back</span>
          </button>
        )}
        
        <div className="flex items-center gap-2">
          <Link to="/cart" className="relative p-2 text-gray-600 hover:text-orange-600">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
            </svg>
            {cartCount > 0 && (
              <span className="absolute -top-1 -right-1 bg-orange-600 text-white text-[10px] font-bold w-5 h-5 flex items-center justify-center rounded-full border-2 border-white">
                {cartCount}
              </span>
            )}
          </Link>
          <button onClick={() => setIsMenuOpen(true)} className="p-2 text-gray-600">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16m-7 6h7" />
            </svg>
          </button>
        </div>
      </nav>

      <main className="flex-grow">
        {children}
      </main>

      <AIShoppingAssistant />
    </div>
  );
};

export default function App() {
  const [cartItems, setCartItems] = useState<CartItem[]>([]);

  const addToCart = (product: Product, size: string, quantity: number) => {
    setCartItems(prev => {
      const existingItem = prev.find(i => i.id === product.id && i.selectedSize === size);
      if (existingItem) {
        return prev.map(i => 
          i.id === product.id && i.selectedSize === size 
          ? { ...i, quantity: i.quantity + quantity } 
          : i
        );
      }
      return [...prev, { ...product, quantity, selectedSize: size }];
    });
    alert(`${quantity} x ${product.name} (Size ${size}) added to cart!`);
  };

  const removeFromCart = (productId: string, size: string) => {
    setCartItems(prev => prev.filter(item => !(item.id === productId && item.selectedSize === size)));
  };

  const updateCartQuantity = (productId: string, size: string, newQuantity: number) => {
    if (newQuantity < 1) {
      removeFromCart(productId, size);
      return;
    }
    setCartItems(prev => prev.map(item => 
      item.id === productId && item.selectedSize === size 
      ? { ...item, quantity: newQuantity } 
      : item
    ));
  };

  return (
    <Router>
      <Layout cartCount={cartItems.reduce((a, b) => a + b.quantity, 0)}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/explore" element={<Explore />} />
          <Route path="/cart" element={<Cart items={cartItems} updateQuantity={updateCartQuantity} onRemove={removeFromCart} />} />
          <Route path="/product/:id" element={<ProductDetail onAddToCart={addToCart} />} />
          <Route path="/checkout" element={<Checkout />} />
          <Route path="/about" element={<AboutUs />} />
          <Route path="/faq" element={<FAQs />} />
          <Route path="/contact" element={<ContactUs />} />
        </Routes>
      </Layout>
    </Router>
  );
}
