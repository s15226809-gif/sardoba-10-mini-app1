import { useEffect, useMemo, useState } from 'react';
import { categories, formatPrice, products, Category, Product } from './data/products';
import { shop } from './data/shop';

type Tab = 'home' | 'catalog' | 'cart' | 'shop';
interface CartItem { id: string; qty: number }

const tg = (window as any).Telegram?.WebApp;

export default function App() {
  const [tab, setTab] = useState<Tab>('home');
  const [cat, setCat] = useState<Category | 'all'>('all');
  const [cart, setCart] = useState<CartItem[]>(() => {
    try {
      return JSON.parse(localStorage.getItem('cart') || '[]');
    } catch {
      return [];
    }
  });
  const [status, setStatus] = useState<'idle' | 'sending' | 'ok' | 'error'>('idle');

  useEffect(() => {
    tg?.ready?.();
    tg?.expand?.();
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem('cart', JSON.stringify(cart));
    } catch {
      /* xotira ishlamasa, savat faqat shu sessiyada saqlanadi */
    }
  }, [cart]);

  const byId = useMemo(() => new Map(products.map((p) => [p.id, p])), []);
  const cartLines = cart
    .map((c) => ({ item: byId.get(c.id)!, qty: c.qty }))
    .filter((l) => l.item);
  const total = cartLines.reduce((s, l) => s + l.item.price * l.qty, 0);

  const add = (id: string) =>
    setCart((prev) => {
      const found = prev.find((c) => c.id === id);
      return found
        ? prev.map((c) => (c.id === id ? { ...c, qty: c.qty + 1 } : c))
        : [...prev, { id, qty: 1 }];
    });

  const changeQty = (id: string, delta: number) =>
    setCart((prev) =>
      prev
        .map((c) => (c.id === id ? { ...c, qty: c.qty + delta } : c))
        .filter((c) => c.qty > 0),
    );

  const placeOrder = async () => {
    if (cartLines.length === 0) return;
    setStatus('sending');
    const order = {
      items: cartLines.map((l) => ({ name: l.item.name, qty: l.qty, price: l.item.price })),
      total,
      user: tg?.initDataUnsafe?.user ?? null,
    };
    try {
      const res = await fetch('/api/order', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ initData: tg?.initData ?? '', order }),
      });
      if (!res.ok) throw new Error(String(res.status));
      setCart([]);
      setStatus('ok');
    } catch {
      setStatus('error');
    }
  };

  const shown = cat === 'all' ? products : products.filter((p) => p.category === cat);

  return (
    <div className="app">
      <header className="top">
        <h1>{shop.name}</h1>
        <p className="muted">Ish vaqti: {shop.hours}</p>
      </header>

      <main>
        {tab === 'home' && (
          <section>
            <div className="hero">
              <h2>Bayram va tadbir bezaklari</h2>
              <p>Sharlar, shamlar va yangi kelgan mahsulotlar bir joyda.</p>
              <button className="btn" onClick={() => setTab('catalog')}>Katalogga o'tish</button>
            </div>
          </section>
        )}

        {tab === 'catalog' && (
          <section>
            <div className="chips">
              <button className={cat === 'all' ? 'chip on' : 'chip'} onClick={() => setCat('all')}>
                Hammasi
              </button>
              {categories.map((c) => (
                <button
                  key={c.id}
                  className={cat === c.id ? 'chip on' : 'chip'}
                  onClick={() => setCat(c.id)}
                >
                  {c.label}
                </button>
              ))}
            </div>
            <div className="grid">
              {shown.map((p: Product) => (
                <article className="card" key={p.id}>
                  <div className="thumb" aria-hidden>🎈</div>
                  <h3>{p.name}</h3>
                  <p className="price">{formatPrice(p.price)}</p>
                  {p.inStock ? (
                    <button className="btn small" onClick={() => add(p.id)}>Savatga</button>
                  ) : (
                    <span className="muted">Tugagan</span>
                  )}
                </article>
              ))}
            </div>
          </section>
        )}

        {tab === 'cart' && (
          <section>
            <h2>Savat</h2>
            {cartLines.length === 0 && <p className="muted">Savat bo'sh.</p>}
            {cartLines.map((l) => (
              <div className="row" key={l.item.id}>
                <div className="grow">
                  <strong>{l.item.name}</strong>
                  <div className="muted">{formatPrice(l.item.price)}</div>
                </div>
                <div className="qty">
                  <button onClick={() => changeQty(l.item.id, -1)} aria-label="Kamaytirish">−</button>
                  <span>{l.qty}</span>
                  <button onClick={() => changeQty(l.item.id, 1)} aria-label="Ko'paytirish">+</button>
                </div>
              </div>
            ))}
            {cartLines.length > 0 && (
              <>
                <p className="total">Jami: {total.toLocaleString('uz-UZ')} so'm</p>
                <p className="muted">
                  Narxi so'ralgan mahsulotlar jamiga kirmaydi. Buyurtma Telegram orqali tasdiqlanadi.
                </p>
                <a
                  className="btn"
                  href={`https://t.me/${shop.telegramUsername}?text=${encodeURIComponent(
                    'Buyurtma:\n' +
                      cartLines.map((l) => `• ${l.item.name} × ${l.qty}`).join('\n') +
                      `\nJami: ${total.toLocaleString('uz-UZ')} so'm`,
                  )}`}
                  target="_blank"
                  rel="noreferrer"
                >
                  Telegram orqali buyurtma berish
                </a>
              </>
            )}
            {status === 'ok' && <p className="ok">Buyurtmangiz qabul qilindi. Tez orada bog'lanamiz.</p>}
            {status === 'error' && <p className="err">Xatolik yuz berdi. Qayta urinib ko'ring.</p>}
          </section>
        )}

        {tab === 'shop' && (
          <section>
            <h2>Do'kon</h2>
            <p><strong>Manzil:</strong> {shop.address}</p>
            <p><strong>Ish vaqti:</strong> {shop.hours}</p>
            {shop.telegramUsername && (
              <a className="btn" href={`https://t.me/${shop.telegramUsername}`} target="_blank" rel="noreferrer">
                Telegram orqali yozish
              </a>
            )}
            <p className="muted">Xarita tez orada qo'shiladi.</p>
          </section>
        )}
      </main>

      <nav className="bottom">
        <button className={tab === 'home' ? 'on' : ''} onClick={() => setTab('home')}>Bosh sahifa</button>
        <button className={tab === 'catalog' ? 'on' : ''} onClick={() => setTab('catalog')}>Katalog</button>
        <button className={tab === 'cart' ? 'on' : ''} onClick={() => setTab('cart')}>
          Savat{cart.length > 0 ? ` (${cart.reduce((s, c) => s + c.qty, 0)})` : ''}
        </button>
        <button className={tab === 'shop' ? 'on' : ''} onClick={() => setTab('shop')}>Do'kon</button>
      </nav>
    </div>
  );
}
