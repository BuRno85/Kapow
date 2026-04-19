import React, { useState, useEffect } from 'react';
import { 
  ShoppingBag, 
  Flame, 
  Star, 
  Plus, 
  ToyBrick, 
  Gamepad2, 
  Rabbit, 
  ChevronLeft,
  Trash2,
  Download
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { PRODUCTS } from './products';
import { Product, CartItem } from './types';

export default function App() {
  const [activeTab, setActiveTab] = useState<'figures' | 'plushies' | 'games'>('figures');
  const [isBagOpen, setIsBagOpen] = useState(false);
  const [isInstallInfoOpen, setIsInstallInfoOpen] = useState(false);
  const [deferredPrompt, setDeferredPrompt] = useState<any>(null);
  const [cart, setCart] = useState<CartItem[]>(() => {
    const saved = localStorage.getItem('kapow_cart');
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    localStorage.setItem('kapow_cart', JSON.stringify(cart));
  }, [cart]);

  useEffect(() => {
    const handleBeforeInstallPrompt = (e: any) => {
      e.preventDefault();
      setDeferredPrompt(e);
    };

    window.addEventListener('beforeinstallprompt', handleBeforeInstallPrompt);

    return () => {
      window.removeEventListener('beforeinstallprompt', handleBeforeInstallPrompt);
    };
  }, []);

  const handleInstallApp = async () => {
    if (deferredPrompt) {
      deferredPrompt.prompt();
      const { outcome } = await deferredPrompt.userChoice;
      if (outcome === 'accepted') {
        setDeferredPrompt(null);
      }
    } else {
      setIsInstallInfoOpen(true);
    }
  };

  const addToBag = (product: Product) => {
    setCart(prev => {
      const existing = prev.find(item => item.id === product.id);
      if (existing) {
        return prev.map(item => 
          item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [...prev, { ...product, quantity: 1 }];
    });
  };

  const removeFromCart = (id: string) => {
    setCart(prev => prev.filter(item => item.id !== id));
  };

  const updateQuantity = (id: string, delta: number) => {
    setCart(prev => prev.map(item => {
      if (item.id === id) {
        const newQty = Math.max(1, item.quantity + delta);
        return { ...item, quantity: newQty };
      }
      return item;
    }));
  };

  const cartTotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <div className="bg-surface min-h-screen font-body text-on-surface selection:bg-primary-container selection:text-on-primary-container overflow-x-hidden">
      {/* Top App Bar */}
      <header className="fixed top-0 w-full z-[100] bg-surface dark:bg-gray-900 shadow-md">
        <div className="flex justify-between items-center px-6 py-4 w-full max-w-screen-2xl mx-auto">
          <div 
            className="flex items-center gap-3 hover:scale-105 transition-transform cursor-pointer"
            onClick={() => { setActiveTab('figures'); setIsBagOpen(false); }}
          >
            <img 
              alt="Deadpool character logo" 
              className="w-10 h-10 rounded-full bg-primary p-0.5 border-2 border-black" 
              src="https://i.pinimg.com/1200x/5f/39/35/5f39358ec59dbc1f0842591f5c382ce1.jpg" 
              referrerPolicy="no-referrer"
            />
            <h1 className="font-headline font-black tracking-tighter uppercase text-3xl italic text-primary dark:text-primary-container drop-shadow-[2px_2px_0px_rgba(0,0,0,1)]">
              KAPOW! TOYS
            </h1>
          </div>
          <div className="flex items-center gap-4">
            <button 
              onClick={handleInstallApp}
              className="bg-primary hover:bg-primary-dim text-white font-headline font-bold text-[10px] sm:text-xs px-3 py-1.5 rounded-lg uppercase tracking-tight shadow-md hover:scale-105 active:scale-95 transition-all flex items-center gap-1.5 border border-black/10"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Get App</span>
            </button>
            <button 
              className="text-primary hover:scale-105 hover:rotate-1 transition-transform relative"
              onClick={() => setIsBagOpen(true)}
            >
              <ShoppingBag className="w-8 h-8" />
              {cartCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-primary text-white text-[10px] w-5 h-5 flex items-center justify-center rounded-full border border-white font-bold">
                  {cartCount}
                </span>
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Main Content Area */}
      <main className="pt-20 pb-24 min-h-screen">
        <AnimatePresence mode="wait">
          {!isBagOpen ? (
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="px-6 py-8"
            >
              {activeTab === 'figures' && <FiguresScreen onAddToCart={addToBag} onNext={() => setActiveTab('plushies')} />}
              {activeTab === 'plushies' && <PlushiesScreen onAddToCart={addToBag} onNext={() => setActiveTab('games')} />}
              {activeTab === 'games' && <GamesScreen onAddToCart={addToBag} />}
            </motion.div>
          ) : (
            <motion.div
              key="bag"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 30 }}
              className="px-6 py-8"
            >
              <BagPage 
                cart={cart} 
                onClose={() => setIsBagOpen(false)} 
                onRemove={removeFromCart}
                onUpdateQty={updateQuantity}
                total={cartTotal}
              />
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      {/* Install Instructions Modal */}
      <AnimatePresence>
        {isInstallInfoOpen && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[200] flex items-center justify-center p-6 bg-black/60 backdrop-blur-sm"
            onClick={() => setIsInstallInfoOpen(false)}
          >
            <motion.div 
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="bg-white rounded-3xl p-8 max-w-sm w-full shadow-2xl relative border-4 border-primary"
              onClick={e => e.stopPropagation()}
            >
              <button 
                onClick={() => setIsInstallInfoOpen(false)}
                className="absolute top-4 right-4 p-2 bg-surface rounded-full text-secondary"
              >
                <Plus className="rotate-45" />
              </button>
              
              <div className="text-center space-y-4">
                <div className="w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center mx-auto mb-6">
                  <Download className="w-8 h-8 text-primary" />
                </div>
                <h2 className="font-headline text-3xl font-black uppercase italic tracking-tighter text-primary">Install Kapow!</h2>
                <p className="font-body text-sm text-secondary font-medium leading-relaxed">
                  Take the official Merc collection with you! To add this app to your home screen:
                </p>
                
                <div className="space-y-4 pt-4">
                  <div className="bg-surface p-4 rounded-2xl text-left border-l-4 border-primary">
                    <p className="font-label font-bold text-[10px] uppercase text-primary mb-1">On Android</p>
                    <p className="text-xs font-medium">Tap the menu icon (three dots) and select <span className="font-bold whitespace-nowrap">"Add to Home Screen"</span>.</p>
                  </div>
                  <div className="bg-surface p-4 rounded-2xl text-left border-l-4 border-black">
                    <p className="font-label font-bold text-[10px] uppercase text-on-background mb-1">On Desktop</p>
                    <p className="text-xs font-medium text-secondary">Click the <span className="font-bold whitespace-nowrap underline">Install Icon</span> in your browser's address bar.</p>
                  </div>
                </div>

                <button 
                  onClick={() => setIsInstallInfoOpen(false)}
                  className="w-full bg-primary text-white py-4 rounded-xl font-headline font-black uppercase italic tracking-widest shadow-lg active:scale-95 transition-all mt-6"
                >
                  Got it!
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Bottom Navigation */}
      <nav className="fixed bottom-0 w-full z-[100] rounded-t-[32px] border-t-2 border-primary/10 bg-white/80 dark:bg-gray-900/80 backdrop-blur-md shadow-[0_-8px_30px_rgba(0,0,0,0.12)]">
        <div className="flex justify-around items-end px-4 pb-6 pt-2 h-20">
          <NavItem 
            isActive={activeTab === 'figures' && !isBagOpen} 
            label="Figures" 
            icon={<ToyBrick />}
            onClick={() => { setActiveTab('figures'); setIsBagOpen(false); }}
          />
          <NavItem 
            isActive={activeTab === 'plushies' && !isBagOpen} 
            label="Plushies" 
            icon={<Rabbit />}
            onClick={() => { setActiveTab('plushies'); setIsBagOpen(false); }}
          />
          <NavItem 
            isActive={activeTab === 'games' && !isBagOpen} 
            label="Games" 
            icon={<Gamepad2 />}
            onClick={() => { setActiveTab('games'); setIsBagOpen(false); }}
          />
        </div>
      </nav>
    </div>
  );
}

const NavItem: React.FC<{ isActive: boolean, label: string, icon: React.ReactNode, onClick: () => void }> = ({ isActive, label, icon, onClick }) => {
  return (
    <button 
      className={`flex flex-col items-center justify-center px-4 py-2 transition-all duration-300 ${
        isActive 
          ? 'bg-primary text-white rounded-full -translate-y-2 shadow-[0_10px_20px_rgba(186,0,21,0.4)] scale-110' 
          : 'text-secondary dark:text-gray-500'
      }`}
      onClick={onClick}
    >
      <span className="mb-1">{icon}</span>
      <span className="font-label font-bold text-[10px] uppercase tracking-widest">{label}</span>
    </button>
  );
};

const FiguresScreen: React.FC<{ onAddToCart: (p: Product) => void, onNext: () => void }> = ({ onAddToCart, onNext }) => {
  const figures = PRODUCTS.filter(p => p.category === 'figures');
  return (
    <div className="space-y-12">
      {/* Hero Section */}
      <div className="relative bg-surface-container-lowest rounded-xl p-8 border-b-4 border-r-4 border-on-background shadow-[12px_12px_0px_rgba(0,0,0,0.1)]">
        <div className="flex flex-col items-center text-center">
          <div className="relative w-full aspect-square mb-6">
            <div className="absolute top-0 right-0 bg-tertiary-container text-on-tertiary-container px-4 py-1 rounded-full font-label font-bold text-xs uppercase tracking-widest -rotate-6 z-20 shadow-sm">
              Limited Edition!
            </div>
            <img 
              alt="Cute Mini Deadpool" 
              className="w-full h-full object-contain hover:scale-110 transition-transform duration-300" 
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuC63cRBh1LK5yPM-tds8DFbbFy83StfjADkpfu6kao9_kfbBQUCjSeePDc_W4UNcb6L0SmtdYvI_12kbdQR45eKElwcLuyIGb2toCKiR4yqZlOQ4gODCInbq7stdeaA6ZB_Qypn0dWqHjk919Ja25mLE12oVjQjgW0EQuKnyIcnZCzjaj2bHrvFgt3646ipR3EUaS6643Ey--8EZMtOjlXo2vH1qAWHa-843YREHWfeWU5g9MnMbujQWoVwcNMfsw3f9rOPl94nT8fH" 
              referrerPolicy="no-referrer"
            />
          </div>
          <h2 className="font-headline text-4xl sm:text-5xl font-black text-primary leading-tight -rotate-1 mb-4 uppercase tracking-tighter">
            Unleash the <span className="bg-primary text-on-primary px-2 inline-block">Hero</span> Within!
          </h2>
          <p className="font-body text-secondary mb-8 text-lg font-medium">Maximum effort, minimum size. The Merc with a Mouth just got cuter.</p>
          <button 
            className="bg-gradient-to-r from-primary to-primary-container text-on-primary font-headline font-bold text-xl px-10 py-4 rounded-xl shadow-[0_10px_20px_rgba(186,0,21,0.3)] hover:scale-105 active:scale-95 transition-all uppercase tracking-tight"
            onClick={onNext}
          >
            Explore Plushies
          </button>
        </div>
      </div>

      <div className="relative -mt-8 -left-2 inline-block bg-on-background text-surface px-6 py-2 font-headline font-black italic text-2xl uppercase skew-x-12 z-10 shadow-lg">
        BANG!
      </div>

      {/* Merc Deals */}
      <section>
        <div className="flex items-center gap-2 mb-6">
          <Flame className="w-6 h-6 text-primary fill-primary" />
          <h3 className="font-headline font-black text-3xl uppercase italic tracking-tighter">Merc Deals</h3>
        </div>
        <div className="relative bg-primary overflow-hidden rounded-xl p-6 flex items-center justify-between group">
          <div className="absolute top-0 right-0 p-2 opacity-10">
            <span className="text-9xl rotate-12 font-black">%</span>
          </div>
          <div className="relative z-10">
            <p className="font-label text-white/80 font-bold uppercase tracking-widest text-xs mb-1">Chimichanga Special</p>
            <h4 className="font-headline text-on-primary font-black text-4xl uppercase leading-none mb-2">40% OFF</h4>
            <p className="font-body text-white font-medium">On all plushies this week!</p>
          </div>
          <div className="relative z-10">
            <button 
              className="bg-white text-primary font-headline font-black px-4 py-2 rounded-lg hover:bg-surface-container-lowest transition-colors shadow-lg active:scale-95"
              onClick={onNext}
            >
              GRAB IT!
            </button>
          </div>
        </div>
      </section>

      {/* Recommended Items */}
      <section>
        <div className="flex justify-between items-end mb-6">
          <div>
            <span className="font-label text-secondary font-bold uppercase tracking-[0.2em] text-[10px]">Recommended For You</span>
            <h3 className="font-headline font-black text-3xl uppercase italic tracking-tighter">Top Missions</h3>
          </div>
          <button className="text-secondary font-label font-bold text-xs uppercase hover:text-primary underline underline-offset-4">See All</button>
        </div>
        <div className="grid grid-cols-2 gap-4">
          {figures.map(product => (
            <ProductCard key={product.id} product={product} onAddToCart={onAddToCart} />
          ))}
        </div>
      </section>
    </div>
  );
};

const PlushiesScreen: React.FC<{ onAddToCart: (p: Product) => void, onNext: () => void }> = ({ onAddToCart, onNext }) => {
  const plushies = PRODUCTS.filter(p => p.category === 'plushies');
  const featured = plushies.find(p => p.badgeType === 'limited');
  const others = plushies.filter(p => !p.badgeType || p.badgeType !== 'limited');

  return (
    <div className="space-y-12">
      <div className="flex flex-col gap-2 mb-8">
        <span className="font-label text-primary font-bold uppercase tracking-[0.2em] text-[10px]">Premium Collection</span>
        <h2 className="font-headline text-5xl italic uppercase text-on-background tracking-tighter leading-none comic-slant">
          Soft & <span className="text-primary underline decoration-4 decoration-surface-container">Snarky</span>
        </h2>
        <p className="mt-4 text-sm text-secondary font-medium leading-relaxed max-w-xs">
          Who said mercenaries can't be cuddly? High-quality plushies with Maximum Effort™.
        </p>
      </div>

      {featured && (
        <div className="bg-surface-container-lowest rounded-3xl overflow-hidden shadow-lg border border-surface-container-high/50">
          <div className="p-6">
            <div className="flex justify-between items-start mb-4">
              <span className="bg-tertiary-container text-on-tertiary-container font-label font-bold px-3 py-1 rounded-full text-[10px] uppercase tracking-widest">
                {featured.badge}
              </span>
              <div className="flex items-center gap-1 text-tertiary-container">
                <Star className="w-3 h-3 fill-current" />
                <span className="text-xs font-bold text-on-surface">{featured.rating}</span>
              </div>
            </div>
            <h3 className="font-headline text-2xl italic uppercase mb-2">{featured.name}</h3>
            <div className="flex items-baseline gap-2 mb-4">
              <span className="text-2xl font-headline italic text-primary">${featured.price}</span>
              {featured.originalPrice && (
                <span className="text-secondary line-through text-xs font-bold">${featured.originalPrice}</span>
              )}
            </div>
            <img 
              alt={featured.name} 
              className="w-full h-48 object-contain mb-6 transition-transform hover:scale-110" 
              src={featured.image}
              referrerPolicy="no-referrer"
            />
            <button 
              className="w-full bg-primary text-on-primary py-4 rounded-xl font-headline italic uppercase tracking-wider text-lg shadow-lg active:scale-95 transition-all"
              onClick={() => onAddToCart(featured)}
            >
              Add to Bag
            </button>
          </div>
        </div>
      )}

      <div className="grid grid-cols-2 gap-4">
        {others.map(p => (
          <div key={p.id} className="bg-surface-container-low rounded-2xl p-4 flex flex-col group">
            <div className={`text-white text-[8px] font-bold px-1.5 py-0.5 rounded-sm self-start mb-2 rotate-[-3deg] ${p.badgeType === 'hot' ? 'bg-primary' : 'bg-on-background'}`}>
              {p.badge}
            </div>
            <h3 className="font-headline text-lg uppercase leading-none mb-4">{p.name}</h3>
            <img 
              alt={p.name} 
              className="w-full h-24 object-contain mb-4 group-hover:scale-105 transition-transform" 
              src={p.image}
              referrerPolicy="no-referrer"
            />
            <div className="mt-auto flex justify-between items-center">
              <span className="text-lg font-headline italic">${p.price}</span>
              <button 
                className="w-8 h-8 bg-on-background text-surface rounded-sm flex items-center justify-center active:scale-90"
                onClick={() => onAddToCart(p)}
              >
                <Plus className="w-5 h-5" />
              </button>
            </div>
          </div>
        ))}
      </div>

      <div className="text-center pt-8">
        <button 
          className="bg-on-background text-surface px-8 py-3 rounded-full font-headline font-black uppercase italic tracking-tighter hover:bg-primary transition-colors"
          onClick={onNext}
        >
          Check Out Games
        </button>
      </div>
    </div>
  );
};

const GamesScreen: React.FC<{ onAddToCart: (p: Product) => void }> = ({ onAddToCart }) => {
  const games = PRODUCTS.filter(p => p.category === 'games');

  return (
    <div className="relative pt-8 pb-12 space-y-8">
      <div className="absolute inset-0 halftone-bg opacity-10 pointer-events-none" />
      
      <div className="relative z-10 comic-skew-reverse">
        <div className="inline-block bg-tertiary-container text-on-tertiary-container font-label text-[10px] font-bold px-3 py-1 rounded-full uppercase tracking-widest mb-4">
          Exclusive Drop
        </div>
        <h2 className="font-headline text-5xl font-black text-primary uppercase tracking-tighter leading-none mb-4">
          GAME ON, <br /><span className="text-on-background">CHIMICHANGA!</span>
        </h2>
        <p className="font-body text-sm text-secondary mb-6 max-w-[250px]">
          Strategy, chaos, and probably too many explosions.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-6">
        {games.map(p => (
          <div key={p.id} className="bg-surface-container-high rounded-2xl overflow-hidden border-b-4 border-primary">
            <div className="p-6">
              <img 
                alt={p.name} 
                className="w-full h-40 object-cover rounded-lg mb-4" 
                src={p.image}
                referrerPolicy="no-referrer"
              />
              <h3 className="font-headline text-xl font-black text-on-background uppercase mb-2">{p.name}</h3>
              <p className="text-secondary font-body text-xs mb-4">{p.description}</p>
              <div className="flex items-center justify-between">
                <span className="text-xl font-headline font-black text-primary">${p.price}</span>
                <button 
                  className="bg-primary text-white p-3 rounded-full shadow-lg active:scale-90"
                  onClick={() => onAddToCart(p)}
                >
                  <ShoppingBag className="w-5 h-5" />
                </button>
              </div>
            </div>
          </div>
        ))}
        
        {/* Newsletter Bubble */}
        <div className="relative bg-white p-8 rounded-3xl border-2 border-on-background shadow-[8px_8px_0px_rgba(0,0,0,0.1)] mt-8">
          <p className="font-headline text-2xl font-black text-primary leading-tight uppercase mb-6 italic">
            "WANT 20% OFF YOUR FIRST GAME? I WON'T USE YOUR EMAIL TO ORDER PIZZA. PROBABLY."
          </p>
          <div className="flex flex-col gap-3">
            <input 
              className="w-full border-2 border-on-background px-4 py-3 rounded-xl font-label text-xs uppercase" 
              placeholder="YOUR@AWESOME.EMAIL" 
              type="email" 
            />
            <button className="bg-primary text-white font-headline py-3 rounded-xl font-bold uppercase tracking-widest shadow-lg active:scale-95">
              SUBSCRIBE
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

const ProductCard: React.FC<{ product: Product, onAddToCart: (p: Product) => void }> = ({ product, onAddToCart }) => {
  return (
    <div className="bg-surface-container-lowest rounded-xl p-4 border-b-2 border-surface-container-highest hover:border-primary transition-all flex flex-col group">
      <div className="aspect-square bg-surface-container rounded-lg mb-4 overflow-hidden relative">
        <img 
          alt={product.name} 
          className="w-full h-full object-cover group-hover:scale-110 transition-transform" 
          src={product.image}
          referrerPolicy="no-referrer"
        />
        {product.badge && (
          <div className={`absolute top-2 left-2 ${product.badgeType === 'new' ? 'bg-on-background' : 'bg-primary'} text-white font-label font-bold text-[10px] px-2 py-0.5 rounded`}>
            {product.badge}
          </div>
        )}
      </div>
      <h5 className="font-body font-bold text-on-background leading-tight mb-1 h-10 overflow-hidden">{product.name}</h5>
      <div className="mt-auto flex flex-col gap-3">
        <span className="font-headline font-black text-primary text-xl">${product.price}</span>
        <button 
          className="w-full bg-surface-container text-on-surface font-label font-bold text-[10px] py-2 rounded-lg uppercase tracking-widest hover:bg-primary hover:text-white transition-all flex items-center justify-center gap-2"
          onClick={() => onAddToCart(product)}
        >
          <Plus className="w-3 h-3" /> Add to Bag
        </button>
      </div>
    </div>
  );
};

const BagPage: React.FC<{ 
  cart: CartItem[], 
  onClose: () => void, 
  onRemove: (id: string) => void,
  onUpdateQty: (id: string, delta: number) => void,
  total: number
}> = ({ cart, onClose, onRemove, onUpdateQty, total }) => {
  return (
    <div className="space-y-8 pb-20">
      <div className="flex items-center gap-4">
        <button onClick={onClose} className="p-2 bg-white rounded-full shadow-md">
          <ChevronLeft className="w-6 h-6" />
        </button>
        <h2 className="font-headline text-3xl font-black uppercase italic tracking-tighter">Your Bag</h2>
      </div>

      {cart.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-20 text-center space-y-4">
          <ShoppingBag className="w-20 h-20 text-surface-container-highest" />
          <p className="font-headline text-2xl font-bold uppercase text-secondary">Your bag is empty!</p>
          <button 
            onClick={onClose}
            className="bg-primary text-white font-headline px-8 py-3 rounded-xl uppercase tracking-widest shadow-lg"
          >
            Start Shopping
          </button>
        </div>
      ) : (
        <>
          <div className="space-y-4">
            {cart.map(item => (
              <div key={item.id} className="bg-white rounded-2xl p-4 flex gap-4 shadow-sm relative border-r-4 border-b-4 border-on-background/5">
                <img 
                  src={item.image} 
                  alt={item.name} 
                  className="w-20 h-20 object-contain bg-surface rounded-lg"
                  referrerPolicy="no-referrer"
                />
                <div className="flex-1 flex flex-col justify-between">
                  <div>
                    <h3 className="font-headline font-black uppercase text-sm leading-tight pr-8">{item.name}</h3>
                    <p className="text-primary font-headline font-bold mt-1">${item.price}</p>
                  </div>
                  <div className="flex justify-between items-center mt-2">
                    <div className="flex items-center gap-3 bg-surface rounded-lg px-3 py-1">
                      <button onClick={() => onUpdateQty(item.id, -1)} className="text-secondary"><Plus className="w-4 h-4 rotate-45" /></button>
                      <span className="font-label font-bold text-sm">{item.quantity}</span>
                      <button onClick={() => onUpdateQty(item.id, 1)} className="text-secondary"><Plus className="w-4 h-4" /></button>
                    </div>
                    <button 
                      onClick={() => onRemove(item.id)}
                      className="text-error-dim p-2 rounded-full hover:bg-red-50"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="bg-white rounded-3xl p-6 shadow-xl space-y-4 border-t-8 border-primary">
            <div className="flex justify-between items-center">
              <span className="font-label text-secondary font-bold uppercase text-xs">Subtotal</span>
              <span className="font-headline font-bold">${total.toFixed(2)}</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="font-label text-secondary font-bold uppercase text-xs">Shipping</span>
              <span className="font-headline font-bold text-green-600 uppercase text-xs tracking-widest">Free</span>
            </div>
            <div className="h-px bg-surface-container" />
            <div className="flex justify-between items-center">
              <span className="font-headline font-black uppercase text-xl">Total</span>
              <span className="font-headline font-black text-primary text-2xl">${total.toFixed(2)}</span>
            </div>
            <button className="w-full bg-primary text-white py-4 rounded-2xl font-headline font-black text-xl uppercase italic tracking-widest shadow-lg active:scale-95 transition-all mt-4">
              Checkout Now
            </button>
          </div>
        </>
      )}
    </div>
  );
}
