import { useEffect, useMemo, useState } from 'react';
import './styles/commerce.css';

const API_BASE = import.meta.env.VITE_API_URL || import.meta.env.VITE_API_BASE_URL || '/api';

const products = [
  { id: 'sonic-pro', name: 'Sonic Pro Headphones', category: 'Audio', brand: 'Northstar', price: 249, oldPrice: 299, rating: '4.9', reviews: 128, tag: 'BEST SELLER', color: 'Stone', image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=900&q=85', description: 'Immersive sound, adaptive noise cancellation, and up to 40 hours of listening in a refined, comfortable design.' },
  { id: 'arc-speaker', name: 'Arc Portable Speaker', category: 'Audio', brand: 'Northstar', price: 129, oldPrice: null, rating: '4.8', reviews: 86, tag: 'NEW', color: 'Graphite', image: 'https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?auto=format&fit=crop&w=900&q=85', description: 'Room-filling sound in a compact, weather-ready speaker made for slow mornings and long weekends.' },
  { id: 'studio-buds', name: 'Studio Buds', category: 'Audio', brand: 'Forma', price: 119, oldPrice: 149, rating: '4.7', reviews: 94, tag: 'SAVE 20%', color: 'Cloud', image: 'https://images.unsplash.com/photo-1606220945770-b5b6c2c55bf1?auto=format&fit=crop&w=900&q=85', description: 'Clear calls and balanced sound with a light, secure fit that stays comfortable all day.' },
  { id: 'field-camera', name: 'Field Camera 35', category: 'Cameras', brand: 'Forma', price: 589, oldPrice: null, rating: '4.9', reviews: 52, tag: 'LIMITED', color: 'Silver', image: 'https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&w=900&q=85', description: 'A thoughtful everyday camera with tactile controls, vivid color, and a beautifully crisp 35mm lens.' },
  { id: 'arc-watch', name: 'Arc Smartwatch', category: 'Wearables', brand: 'Northstar', price: 329, oldPrice: 379, rating: '4.8', reviews: 77, tag: 'POPULAR', color: 'Midnight', image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=900&q=85', description: 'A considered companion for your day, with wellness insights, precise tracking, and a week of battery life.' },
  { id: 'linen-desk', name: 'Linen Desk Mat', category: 'Workspace', brand: 'Everyday', price: 49, oldPrice: null, rating: '4.6', reviews: 41, tag: '', color: 'Sand', image: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=900&q=85', description: 'Give your workspace a calmer feel with a durable, soft-touch mat made from recycled materials.' },
  { id: 'halo-lamp', name: 'Halo Task Light', category: 'Workspace', brand: 'Everyday', price: 89, oldPrice: null, rating: '4.7', reviews: 63, tag: 'NEW', color: 'Warm white', image: 'https://images.unsplash.com/photo-1507473885765-e6ed057f782c?auto=format&fit=crop&w=900&q=85', description: 'Warm, adjustable light with a compact footprint, designed for reading, working, and everything between.' },
  { id: 'travel-case', name: 'Form Travel Case', category: 'Accessories', brand: 'Forma', price: 39, oldPrice: null, rating: '4.8', reviews: 35, tag: '', color: 'Olive', image: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=900&q=85', description: 'Keep your everyday essentials close and organized with a durable case that travels anywhere.' },
];
const productCache = Object.fromEntries(products.map((product) => [product.id, product]));
products.forEach((product, index) => { product.stock = [24, 8, 46, 13, 32, 54, 3, 41][index]; });
const productById = (id) => productCache[id] || products.find((item) => item.id === id);
const categories = ['All products', 'Audio', 'Cameras', 'Wearables', 'Workspace', 'Accessories'];
const money = (value) => new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 }).format(value);

function Icon({ name, size = 19 }) {
  const common = { width: size, height: size, viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', strokeWidth: 1.7, strokeLinecap: 'round', strokeLinejoin: 'round', 'aria-hidden': true };
  const paths = {
    search: <><circle cx="10.8" cy="10.8" r="6.8"/><path d="m16 16 4.5 4.5"/></>,
    bag: <><path d="M5 8h14l1 13H4L5 8Z"/><path d="M9 9V6a3 3 0 0 1 6 0v3"/></>,
    heart: <path d="M20.8 8.6c0 5.2-8.8 10.2-8.8 10.2S3.2 13.8 3.2 8.6a4.6 4.6 0 0 1 8.8-1.8 4.6 4.6 0 0 1 8.8 1.8Z"/>,
    arrow: <><path d="M4 12h15"/><path d="m13 6 6 6-6 6"/></>,
    close: <><path d="m6 6 12 12M18 6 6 18"/></>,
    plus: <><path d="M12 5v14M5 12h14"/></>,
    minus: <path d="M5 12h14"/>,
    trend: <><path d="m3 17 6-6 4 4 8-9"/><path d="M15 6h6v6"/></>,
    grid: <><rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/></>,
    package: <><path d="m12 3 8 4.5v9L12 21l-8-4.5v-9L12 3Z"/><path d="m4.5 7.8 7.5 4.3 7.5-4.3M12 12v8.5M8 5.3l8 4.5"/></>,
    bars: <><path d="M4 19V5M4 19h17"/><path d="M8 15v-4m4 4V7m4 8v-6m4 6V4"/></>,
    menu: <><path d="M4 7h16M4 12h16M4 17h16"/></>,
  };
  return <svg {...common}>{paths[name]}</svg>;
}

function Header({ count, wishCount, onWish, onCart, query, setQuery, view, setView }) {
  const [searchOpen, setSearchOpen] = useState(false);
  return <header className="store-header">
    <a href="#shop" className="brandmark" onClick={() => setView('shop')}><span className="brand-symbol">c</span><span>commerce<span className="brand-light">os</span></span></a>
    <nav className="main-nav" aria-label="Main navigation">
      <button className={view === 'shop' ? 'nav-link active' : 'nav-link'} onClick={() => setView('shop')}>Shop</button>
      <a className="nav-link" href="#story">Our story</a>
      <button className={view === 'admin' ? 'nav-link active' : 'nav-link'} onClick={() => setView('admin')}>Studio</button>
    </nav>
    <div className="header-actions">
      <div className={`search-wrap ${searchOpen ? 'open' : ''}`}>
        {searchOpen && <input aria-label="Search products" placeholder="Search products" value={query} onChange={(event) => setQuery(event.target.value)} autoFocus />}
        <button className="icon-btn" aria-label={searchOpen ? 'Close search' : 'Search'} onClick={() => { setSearchOpen(!searchOpen); if (searchOpen) setQuery(''); }}><Icon name={searchOpen ? 'close' : 'search'} /></button>
      </div>
      <button className="icon-btn wish-head wish-indicator" aria-label={`Wishlist, ${wishCount} saved products`} onClick={onWish}><Icon name="heart" />{wishCount > 0 && <b>{wishCount}</b>}</button>
      <button className="bag-button" onClick={onCart} aria-label={`Shopping bag, ${count} items`}><Icon name="bag" /><span>Bag</span><b>{count}</b></button>
    </div>
  </header>;
}

function ProductCard({ product, onSelect, onAdd, wished, onWish }) {
  return <article className="product-card">
    <div className="product-image-wrap" onClick={() => onSelect(product)} role="button" tabIndex="0" onKeyDown={(event) => event.key === 'Enter' && onSelect(product)}>
      <img src={product.image} alt={product.name} loading="lazy" />
      {product.tag && <span className="product-tag">{product.tag}</span>}
      <button className={`wish-btn ${wished ? 'wished' : ''}`} aria-label={wished ? 'Remove from wishlist' : 'Add to wishlist'} onClick={(event) => { event.stopPropagation(); onWish(product.id); }}><Icon name="heart" size={18} /></button>
      <button className="quick-add" onClick={(event) => { event.stopPropagation(); onAdd(product); }}>Quick add <Icon name="plus" size={16} /></button>
    </div>
    <div className="product-copy"><div><h3>{product.name}</h3><p>{product.color} · {product.category}</p></div><div className="product-price">{product.oldPrice && <del>{money(product.oldPrice)}</del>}<strong>{money(product.price)}</strong></div></div>
    <div className="product-rating"><span>★★★★★</span> {product.rating} <span className="rating-count">({product.reviews})</span></div>
  </article>;
}

function Shop({ query, setQuery, cart, setCart, onCart, wishes, setWishes, wishlistOnly, setWishlistOnly }) {
  const [catalog, setCatalog] = useState(products);
  const [apiState, setApiState] = useState('loading');
  const [category, setCategory] = useState('All products');
  const [sort, setSort] = useState('Featured');
  const [selected, setSelected] = useState(null);
  const [selectedQty, setSelectedQty] = useState(1);
  useEffect(() => {
    const controller = new AbortController();
    const params = new URLSearchParams({ limit: '48', page: '1' });
    if (category !== 'All products') params.set('category', category);
    if (query.trim()) params.set('q', query.trim());
    if (sort === 'Price: low to high') params.set('sort', 'price_asc');
    if (sort === 'Price: high to low') params.set('sort', 'price_desc');
    if (sort === 'Featured') params.set('sort', 'latest');
    fetch(`${API_BASE}/products?${params}`, { signal: controller.signal, credentials: 'include' })
      .then((response) => { if (!response.ok) throw new Error('API unavailable'); return response.json(); })
      .then((payload) => {
        const rows = payload.data || payload;
        if (Array.isArray(rows) && rows.length) {
          const liveRows = rows.map((row) => ({ ...row, price: Math.round(row.priceCents / 100), oldPrice: row.compareAtCents ? Math.round(row.compareAtCents / 100) : null, image: row.imageUrl, rating: '4.8', reviews: 0, color: row.brand }));
          liveRows.forEach((product) => { productCache[product.id] = product; });
          setCatalog(liveRows);
          setApiState('connected');
        } else { setCatalog([]); setApiState('connected'); }
      })
      .catch((error) => { if (error.name !== 'AbortError') setApiState('offline'); });
    return () => controller.abort();
  }, [category, query, sort]);
  const shown = useMemo(() => {
    const q = query.trim().toLowerCase();
    const result = catalog.filter((item) => (category === 'All products' || item.category === category) && (!wishlistOnly || wishes.includes(item.id)) && (!q || `${item.name} ${item.category} ${item.brand}`.toLowerCase().includes(q)));
    if (sort === 'Price: low to high') result.sort((a, b) => a.price - b.price);
    if (sort === 'Price: high to low') result.sort((a, b) => b.price - a.price);
    if (sort === 'Top rated') result.sort((a, b) => Number(b.rating) - Number(a.rating));
    return result;
  }, [catalog, category, query, sort, wishlistOnly, wishes]);
  const add = (product, qty = 1) => { productCache[product.id] = product; setCart((current) => ({ ...current, [product.id]: Math.min(product.stock ?? 99, (current[product.id] || 0) + qty) })); };
  const wish = (id) => setWishes((current) => current.includes(id) ? current.filter((item) => item !== id) : [...current, id]);
  const openProduct = (product) => { setSelected(product); setSelectedQty(1); };
  return <>
    <main id="shop">
      <section className="hero">
        <div className="hero-image"><img src="https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=1800&q=90" alt="Premium headphones from the CommerceOS audio collection" /></div>
        <div className="hero-shade" />
        <div className="hero-content"><span className="eyebrow light-eyebrow">OBJECTS FOR EVERYDAY</span><h1>Good things.<br /><em>Better made.</em></h1><p>Considered technology for the way you live, work, and unwind.</p><button className="button button-light" onClick={() => { setCategory('Audio'); document.getElementById('collection')?.scrollIntoView({ behavior: 'smooth' }); }}>Explore the collection <Icon name="arrow" size={17} /></button></div>
        <div className="hero-meta"><span>01 — 04</span><span>Thoughtfully selected since 2021</span></div>
      </section>
      <section className="trust-row"><div><span className="trust-mark">01</span><span>Considered quality<br /><small>Made to stay with you</small></span></div><div><span className="trust-mark">02</span><span>Complimentary delivery<br /><small>On every order over $100</small></span></div><div><span className="trust-mark">03</span><span>Easy returns<br /><small>30 days to decide</small></span></div></section>
      <section className="collection section-shell" id="collection">
        <div className="section-heading"><div><span className="eyebrow">{wishlistOnly ? 'YOUR SAVED EDIT' : 'THE EDIT'}</span><h2>{wishlistOnly ? 'Things you love.' : 'Things we love.'}</h2><p>{wishlistOnly ? 'Your considered picks, all in one place.' : 'Everyday essentials, elevated in all the right ways.'}</p></div><button className="text-link" onClick={() => { setCategory('All products'); setQuery(''); setWishlistOnly(false); }}>View all products <Icon name="arrow" size={17} /></button></div>
        <div className="catalog-toolbar"><div className="category-tabs" role="tablist" aria-label="Filter by category">{categories.map((item) => <button role="tab" aria-selected={category === item} className={category === item ? 'category-tab chosen' : 'category-tab'} key={item} onClick={() => setCategory(item)}>{item}</button>)}</div><label className="sort-control">Sort by <select value={sort} onChange={(event) => setSort(event.target.value)}><option>Featured</option><option>Price: low to high</option><option>Price: high to low</option><option>Top rated</option></select></label></div>
        {apiState === 'offline' && <div className="api-note">API is offline. The storefront is using its local demo catalogue.</div>}{apiState === 'loading' && <div className="api-note">Loading the live catalogue…</div>}{shown.length ? <div className="product-grid">{shown.map((product) => <ProductCard key={product.id} product={product} onSelect={openProduct} onAdd={add} wished={wishes.includes(product.id)} onWish={wish} />)}</div> : <div className="empty-state"><span>Nothing in this edit yet.</span><p>Try another search or browse the full collection.</p><button className="button button-dark" onClick={() => { setCategory('All products'); setQuery(''); }}>Browse everything</button></div>}
      </section>
      <section className="story-band" id="story"><div className="story-image"><img src="https://images.unsplash.com/photo-1494438639946-1ebd1d20bf85?auto=format&fit=crop&w=1200&q=85" alt="A quiet, thoughtfully arranged home interior" loading="lazy" /></div><div className="story-copy"><span className="eyebrow">LESS, BUT LOVELIER</span><h2>Keep the things<br />that make your day.</h2><p>We believe the best objects earn their place. Our small, growing collection is chosen for thoughtful design, lasting quality, and the little details that make everyday feel a bit more yours.</p><a className="text-link" href="#collection">A little about us <Icon name="arrow" size={17} /></a></div></section>
      <section className="newsletter"><span className="eyebrow">A NOTE FROM US</span><h2>Good things, occasionally.</h2><p>New finds and considered ideas, chosen for the everyday.</p><a className="text-link" href="#collection">Explore the latest edit <Icon name="arrow" size={17} /></a></section>
    </main>
    <footer className="store-footer"><a href="#shop" className="brandmark"><span className="brand-symbol">c</span><span>commerce<span className="brand-light">os</span></span></a><span>Independent finds for a more considered everyday.</span><span>© 2025 CommerceOS · Demo storefront</span></footer>
    {selected && <div className="modal-backdrop" onClick={() => setSelected(null)}><div className="product-modal" role="dialog" aria-modal="true" aria-label={selected.name} onClick={(event) => event.stopPropagation()}><button className="modal-close icon-btn" aria-label="Close product details" onClick={() => setSelected(null)}><Icon name="close" /></button><img src={selected.image} alt={selected.name} /><div className="modal-info"><span className="eyebrow">{selected.brand} · {selected.category}</span><h2>{selected.name}</h2><div className="modal-rating">★★★★★ <span>{selected.rating} ({selected.reviews} reviews)</span></div><p>{selected.description}</p><div className="modal-price">{money(selected.price)} {selected.oldPrice && <del>{money(selected.oldPrice)}</del>}</div><div className="availability"><i /> {selected.stock > 0 ? `${selected.stock} in stock · ships in 1–2 days` : 'Currently unavailable'}</div><div className="modal-quantity"><span>Quantity</span><div className="quantity-control"><button aria-label="Decrease quantity" disabled={selectedQty <= 1} onClick={() => setSelectedQty((qty) => Math.max(1, qty - 1))}><Icon name="minus" size={15} /></button><span>{selectedQty}</span><button aria-label="Increase quantity" disabled={selectedQty >= selected.stock} onClick={() => setSelectedQty((qty) => Math.min(selected.stock, qty + 1))}><Icon name="plus" size={15} /></button></div></div><button className="button button-dark modal-add" disabled={selected.stock < 1} onClick={() => { add(selected, selectedQty); setSelected(null); onCart(); }}>Add to bag <Icon name="arrow" size={18} /></button><span className="modal-note">Free delivery over $100 · 30-day returns</span></div></div></div>}
  </>;
}

function CartDrawer({ cart, setCart, open, setOpen, onCheckout }) {
  const entries = Object.entries(cart).filter(([, qty]) => qty > 0).map(([id, qty]) => ({ ...productById(id), qty }));
  const total = entries.reduce((sum, item) => sum + item.price * item.qty, 0);
  const update = (id, qty) => setCart((current) => ({ ...current, [id]: Math.max(0, qty) }));
  return <>{open && <div className="drawer-overlay" onClick={() => setOpen(false)}><aside className="cart-drawer" role="dialog" aria-modal="true" aria-label="Shopping bag" onClick={(event) => event.stopPropagation()}><div className="drawer-head"><div><span className="eyebrow">YOUR SELECTION</span><h2>Your bag <span>({entries.reduce((sum, item) => sum + item.qty, 0)})</span></h2></div><button className="icon-btn" aria-label="Close bag" onClick={() => setOpen(false)}><Icon name="close" /></button></div>{entries.length ? <><div className="cart-items">{entries.map((item) => <div className="cart-item" key={item.id}><img src={item.image} alt="" /><div className="cart-item-info"><h3>{item.name}</h3><span>{money(item.price)} · {item.color}</span><div className="quantity-control"><button aria-label={`Decrease ${item.name} quantity`} onClick={() => update(item.id, item.qty - 1)}><Icon name="minus" size={15} /></button><span>{item.qty}</span><button aria-label={`Increase ${item.name} quantity`} disabled={item.qty >= item.stock} onClick={() => update(item.id, item.qty + 1)}><Icon name="plus" size={15} /></button><button className="remove-item" onClick={() => update(item.id, 0)}>Remove</button></div></div><strong>{money(item.price * item.qty)}</strong></div>)}</div><div className="cart-summary"><div className="delivery-progress"><div><span>Complimentary delivery</span><span>{total >= 100 ? 'Unlocked' : `${money(100 - total)} away`}</span></div><div className="progress-track"><span style={{ width: `${Math.min(total, 100)}%` }} /></div></div><div className="summary-line"><span>Subtotal</span><strong>{money(total)}</strong></div><p>Delivery and discounts calculated at checkout.</p><button className="button button-dark checkout-button" onClick={onCheckout}>Continue to checkout <Icon name="arrow" size={18} /></button><button className="continue-shopping" onClick={() => setOpen(false)}>Continue browsing</button></div></> : <div className="cart-empty"><div className="empty-bag"><Icon name="bag" size={30} /></div><h3>Your bag is taking a breather.</h3><p>Find something considered for your everyday.</p><button className="button button-dark" onClick={() => setOpen(false)}>Explore the edit <Icon name="arrow" size={17} /></button></div>}</aside></div>}</>;
}

function Checkout({ cart, setCart, onDone, onBack }) {
  const entries = Object.entries(cart).filter(([, qty]) => qty > 0).map(([id, qty]) => ({ ...productById(id), qty }));
  const total = entries.reduce((sum, item) => sum + item.price * item.qty, 0);
  const [placed, setPlaced] = useState(false);
  const [payment, setPayment] = useState('success');
  const [email, setEmail] = useState('customer@commerceos.local');
  const [password, setPassword] = useState('');
  const [apiError, setApiError] = useState('');
  const [orderId, setOrderId] = useState('');
  const [idempotencyKey] = useState(() => crypto.randomUUID());
  const [busy, setBusy] = useState(false);
  const placeOrder = async (event) => {
    event.preventDefault();
    setApiError('');
    if (payment === 'cancelled') { setPlaced(true); return; }
    const idsAreLive = entries.every((item) => /^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i.test(item.id));
    if (!idsAreLive) { setPlaced(true); return; }
    setBusy(true);
    try {
      const login = await fetch(`${API_BASE}/auth/login`, { method: 'POST', credentials: 'include', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ email, password }) });
      if (!login.ok) { const payload = await login.json().catch(() => ({})); throw new Error(payload.message || 'Sign in with the seeded customer account to place this order.'); }
      const response = await fetch(`${API_BASE}/orders/checkout`, { method: 'POST', credentials: 'include', headers: { 'Content-Type': 'application/json', 'Idempotency-Key': idempotencyKey }, body: JSON.stringify({ items: entries.map((item) => ({ productId: item.id, quantity: item.qty })), paymentScenario: payment }) });
      const payload = await response.json().catch(() => ({}));
      if (!response.ok) throw new Error(Array.isArray(payload.message) ? payload.message.join(', ') : payload.message || 'Checkout could not be completed.');
      setOrderId(payload.id);
      if (payload.status === 'PAYMENT_FAILED') setPayment('failure');
      setPlaced(true);
    } catch (error) { setApiError(error.message || 'Could not reach the CommerceOS API.'); }
    finally { setBusy(false); }
  };
  if (placed) return <main className="checkout-page success-page"><div className="success-mark">{payment === 'success' ? '✓' : '!'}</div><span className="eyebrow">{orderId ? `ORDER ${orderId.slice(0, 8).toUpperCase()}` : 'DEMO CHECKOUT'}</span><h1>{payment === 'success' ? 'You’re all set.' : payment === 'cancelled' ? 'Checkout cancelled.' : 'Payment didn’t go through.'}</h1><p>{payment === 'success' ? 'Your order is confirmed. We’ll send your delivery details shortly.' : payment === 'failure' && orderId ? 'The simulated payment failed. Inventory was left unchanged.' : 'No order was placed and your bag is still saved.'}</p><button className="button button-dark" onClick={() => { if (payment === 'success') setCart({}); onDone(); }}>Back to the shop <Icon name="arrow" size={18} /></button></main>;
  return <main className="checkout-page"><button className="checkout-back" onClick={onBack}>← Back to your bag</button><div className="checkout-layout"><div className="checkout-form"><span className="eyebrow">ALMOST YOURS</span><h1>Checkout</h1><p className="checkout-demo-note">Demo checkout · no real payment details are collected</p><form onSubmit={placeOrder}><h2>Delivery details</h2><div className="form-grid"><label>First name<input required autoComplete="given-name" defaultValue="Alex" /></label><label>Last name<input required autoComplete="family-name" defaultValue="Morgan" /></label><label className="full-field">Email address<input required type="email" autoComplete="email" defaultValue="alex@example.com" /></label><label className="full-field">Street address<input required autoComplete="street-address" defaultValue="24 Garden Lane" /></label><label>City<input required defaultValue="Portland" /></label><label>Postal code<input required defaultValue="97205" /></label></div><h2 className="payment-title">Customer demo sign in</h2><p className="checkout-demo-note">Use the customer email and password configured in the backend .env file.</p><div className="form-grid"><label className="full-field">Account email<input required type="email" value={email} onChange={(event) => setEmail(event.target.value)} /></label><label className="full-field">Account password<input type="password" minLength="8" value={password} onChange={(event) => setPassword(event.target.value)} /></label></div><h2 className="payment-title">Demo payment</h2><label className="payment-select">Choose a simulation<select value={payment} onChange={(event) => setPayment(event.target.value)}><option value="success">Payment succeeds</option><option value="failure">Payment fails</option><option value="cancelled">Customer cancels</option></select></label>{apiError && <p className="checkout-error" role="alert">{apiError}</p>}<button className="button button-dark place-order" disabled={busy} type="submit">{busy ? 'Placing order…' : payment === 'success' ? 'Place demo order' : payment === 'cancelled' ? 'Cancel checkout' : 'Test failed payment'} · {money(total)} <Icon name="arrow" size={18} /></button></form></div><aside className="checkout-summary"><span className="eyebrow">ORDER SUMMARY</span><h2>Your selection</h2>{entries.map((item) => <div className="checkout-item" key={item.id}><img src={item.image} alt="" /><div><strong>{item.name}</strong><span>Qty {item.qty}</span></div><b>{money(item.price * item.qty)}</b></div>)}<div className="summary-line"><span>Subtotal</span><b>{money(total)}</b></div><div className="summary-line"><span>Delivery</span><b>{total >= 100 ? 'Complimentary' : '$8'}</b></div><div className="summary-line total-line"><span>Total</span><b>{money(total + (total >= 100 ? 0 : 8))}</b></div></aside></div></main>;
}

function Dashboard({ setView }) {
  const [period, setPeriod] = useState('30 days');
  const [activeNav, setActiveNav] = useState('Overview');
  const [notice, setNotice] = useState('');
  const sales = [22, 35, 27, 46, 38, 53, 47, 62, 45, 69, 58, 76, 61, 83, 70, 88, 68, 94, 74, 99, 80, 92, 77, 100];
  return <main className="admin-layout"><aside className="admin-sidebar"><a href="#admin" className="brandmark admin-brand"><span className="brand-symbol">c</span><span>commerce<span className="brand-light">os</span></span></a><span className="admin-store-label">WORKSPACE</span><div className="admin-nav">{[['Overview', 'grid'], ['Products', 'package'], ['Analytics', 'bars']].map(([name, icon]) => <button key={name} className={activeNav === name ? 'admin-nav-item selected' : 'admin-nav-item'} onClick={() => { setActiveNav(name); setNotice(name === 'Overview' ? '' : `${name} management screens are not included in this portfolio preview yet.`); }}><Icon name={icon} size={18} />{name}</button>)}</div><div className="sidebar-bottom"><span className="demo-pill"><i /> DEMO WORKSPACE</span><button className="admin-user"><span className="user-avatar">AM</span><span><b>Alex Morgan</b><small>Store owner</small></span><span className="user-dots">···</span></button></div></aside><div className="admin-main"><header className="admin-topbar"><div className="admin-breadcrumb"><span>Workspace</span><b>/</b><strong>{activeNav}</strong></div><div className="admin-top-actions"><span className="live-indicator"><i /> Preview mode · illustrative data</span><button className="admin-outline-button" onClick={() => setView('shop')}>View storefront <Icon name="arrow" size={15} /></button></div></header><section className="admin-content"><div className="admin-welcome"><div><span className="eyebrow">DEMO PERIOD · JUNE 2025</span><h1>Good morning, Alex <span>✳</span></h1><p>Here’s what’s happening with your store today.</p></div><button className="admin-primary" onClick={() => { setActiveNav('Products'); setNotice('Product routes are protected in the API, but the admin form is not included in this preview yet.'); }}>Add product <Icon name="plus" size={17} /></button></div>{notice && <div className="admin-notice">{notice}<button onClick={() => setNotice('')}>×</button></div>}<div className="admin-toolbar"><div className="report-caption"><span className="eyebrow">STORE OVERVIEW</span><span>Illustrative dashboard preview</span></div><div className="period-control">{['7 days', '30 days', '90 days'].map((label) => <button key={label} className={period === label ? 'period-active' : ''} onClick={() => setPeriod(label)}>{label}</button>)}</div></div><div className="admin-stat-grid"><div className="stat-card"><div className="stat-card-top"><span>Simulated revenue</span><span className="stat-icon">$</span></div><strong>$24,580<span>.00</span></strong><div className="stat-foot"><span className="positive"><Icon name="trend" size={14} /> 12.8%</span><span>vs. previous period</span></div></div><div className="stat-card"><div className="stat-card-top"><span>Orders</span><span className="stat-icon"><Icon name="bag" size={17} /></span></div><strong>384</strong><div className="stat-foot"><span className="positive"><Icon name="trend" size={14} /> 8.2%</span><span>vs. previous period</span></div></div><div className="stat-card"><div className="stat-card-top"><span>Customers</span><span className="stat-icon">↗</span></div><strong>1,248</strong><div className="stat-foot"><span className="positive"><Icon name="trend" size={14} /> 6.4%</span><span>vs. previous period</span></div></div><div className="stat-card"><div className="stat-card-top"><span>Average order</span><span className="stat-icon">◎</span></div><strong>$64<span>.01</span></strong><div className="stat-foot"><span className="positive"><Icon name="trend" size={14} /> 3.1%</span><span>vs. previous period</span></div></div></div><div className="admin-panels"><section className="admin-panel sales-panel"><div className="panel-heading"><div><span className="eyebrow">PERFORMANCE</span><h2>Sales overview</h2></div><button className="period-dropdown" onClick={() => setPeriod(period === 'This month' ? 'Last month' : 'This month')}>{period}⌄</button></div><div className="sales-total">$24,580.00 <span><Icon name="trend" size={15} /> 12.8%</span></div><div className="chart-wrap"><div className="chart-y-labels"><span>$3k</span><span>$2k</span><span>$1k</span><span>$0</span></div><svg className="sales-chart" viewBox="0 0 760 220" preserveAspectRatio="none" role="img" aria-label="Illustrative sales trend chart"><defs><linearGradient id="sales-fill" x1="0" x2="0" y1="0" y2="1"><stop offset="0%" stopColor="#6dd5b2" stopOpacity=".24"/><stop offset="100%" stopColor="#6dd5b2" stopOpacity="0"/></linearGradient></defs>{[25, 82, 139, 196].map((y) => <line key={y} x1="0" y1={y} x2="760" y2={y} stroke="#e8ece9" strokeDasharray="4 5"/>)}<polygon points={`0,196 ${sales.map((v, i) => `${i * 33},${196 - v * 1.55}`).join(' ')} 760,196`} fill="url(#sales-fill)"/><polyline points={sales.map((v, i) => `${i * 33},${196 - v * 1.55}`).join(' ')} fill="none" stroke="#188767" strokeWidth="3" vectorEffect="non-scaling-stroke" strokeLinejoin="round" strokeLinecap="round"/></svg></div><div className="chart-x-labels"><span>Jun 1</span><span>Jun 5</span><span>Jun 10</span><span>Jun 15</span><span>Jun 20</span><span>Jun 25</span><span>Jun 30</span></div></section><section className="admin-panel activity-panel"><div className="panel-heading"><div><span className="eyebrow">NEEDS ATTENTION</span><h2>Store activity</h2></div><button className="dots-button" aria-label="More activity options">···</button></div><div className="activity-row"><span className="activity-icon mint"><Icon name="package" size={17} /></span><div><strong>Low stock items</strong><span>4 products need a restock</span></div><b className="activity-count">04</b></div><div className="activity-row"><span className="activity-icon peach">↗</span><div><strong>Orders to fulfill</strong><span>Ready for packing</span></div><b className="activity-count">12</b></div><div className="activity-row"><span className="activity-icon blue">↺</span><div><strong>Returns to review</strong><span>Customer requests</span></div><b className="activity-count">02</b></div><button className="activity-link" onClick={() => setNotice('The dashboard data shown here is a design preview, not connected to a database yet.')}>View all activity <Icon name="arrow" size={15} /></button></section></div><section className="admin-panel inventory-panel"><div className="panel-heading"><div><span className="eyebrow">INVENTORY</span><h2>Popular products</h2></div><button className="panel-link" onClick={() => setActiveNav('Products')}>View products <Icon name="arrow" size={15} /></button></div><div className="table-wrap"><table><thead><tr><th>PRODUCT</th><th>SKU</th><th>STOCK</th><th>PRICE</th><th>SALES</th><th>STATUS</th></tr></thead><tbody>{products.slice(0, 4).map((product, index) => <tr key={product.id}><td><div className="table-product"><img src={product.image} alt="" /><span><b>{product.name}</b><small>{product.category}</small></span></div></td><td>CM-{String(1042 + index)}</td><td>{[24, 8, 46, 3][index]} units</td><td>{money(product.price)}</td><td>{[128, 96, 74, 52][index]}</td><td><span className={[24, 8, 46, 3][index] > 10 ? 'status-good' : 'status-low'}>{[24, 8, 46, 3][index] > 10 ? 'In stock' : 'Low stock'}</span></td></tr>)}</tbody></table></div></section><div className="demo-disclaimer">This dashboard uses illustrative portfolio demo data and is not connected to a production store.</div></section></div></main>;
}

export default function App() {
  const [view, setView] = useState(window.location.pathname.startsWith('/admin') ? 'admin' : 'shop');
  const [query, setQuery] = useState('');
  const [cart, setCart] = useState({});
  const [wishes, setWishes] = useState([]);
  const [wishlistOnly, setWishlistOnly] = useState(false);
  const [cartOpen, setCartOpen] = useState(false);
  const [checkout, setCheckout] = useState(false);
  const count = Object.values(cart).reduce((sum, qty) => sum + qty, 0);
  const navigate = (next) => { setView(next); setCheckout(false); window.history.pushState({}, '', next === 'admin' ? '/admin' : '/'); window.scrollTo({ top: 0, behavior: 'smooth' }); };
  return <div className="commerce-app">{!checkout && view === 'shop' && <Header count={count} wishCount={wishes.length} onWish={() => { setWishlistOnly((value) => !value); document.getElementById('collection')?.scrollIntoView({ behavior: 'smooth' }); }} onCart={() => setCartOpen(true)} query={query} setQuery={setQuery} view={view} setView={navigate} />}{checkout ? <Checkout cart={cart} setCart={setCart} onDone={() => navigate('shop')} onBack={() => { setCheckout(false); setCartOpen(true); }} /> : view === 'admin' ? <Dashboard setView={navigate} /> : <Shop query={query} setQuery={setQuery} cart={cart} setCart={setCart} onCart={() => setCartOpen(true)} wishes={wishes} setWishes={setWishes} wishlistOnly={wishlistOnly} setWishlistOnly={setWishlistOnly} />}{!checkout && view === 'shop' && <CartDrawer cart={cart} setCart={setCart} open={cartOpen} setOpen={setCartOpen} onCheckout={() => { setCartOpen(false); setCheckout(true); window.scrollTo({ top: 0 }); }} />}</div>;
}
