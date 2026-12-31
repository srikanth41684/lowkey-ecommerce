"use client";

import HomeComponent from "@/components/HomeSection/HomeComponent";
import Navbar from "@/components/navbar/Navbar";
import { useEffect, useMemo, useState } from "react";
import type { FormEvent } from "react";

type Product = {
  id: string;
  name: string;
  category: string;
  price: number;
  size: string;
  description: string;
  image: string;
  tone: string;
  badge?: string;
};

type Order = {
  id: string;
  date: string;
  items: { productId: string; quantity: number }[];
  total: number;
};

type Panel = "cart" | "wishlist" | "account" | "orders" | "checkout" | null;

const products: Product[] = [
  {
    id: "vitamin-c-serum",
    name: "Vitamin C Serum",
    category: "Serums",
    price: 699,
    size: "30 ml",
    description:
      "A lightweight daily serum made to brighten dull-looking skin and bring a little more glow to your morning.",
    image:
      "https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?auto=format&fit=crop&w=900&q=85",
    tone: "peach",
    badge: "BESTSELLER",
  },
  {
    id: "gentle-face-wash",
    name: "Gentle Face Wash",
    category: "Cleansers",
    price: 299,
    size: "100 ml",
    description:
      "A gentle, everyday cleanser that leaves skin feeling fresh and comfortable, never tight.",
    image:
      "https://images.unsplash.com/photo-1556228720-195a672e8a03?auto=format&fit=crop&w=900&q=85",
    tone: "sage",
  },
  {
    id: "sunscreen-spf50",
    name: "Sunscreen SPF 50",
    category: "Sun care",
    price: 499,
    size: "50 ml",
    description:
      "Lightweight broad-spectrum SPF 50 protection for the last step in your everyday routine.",
    image:
      "https://images.unsplash.com/photo-1556229010-6c3f2c9ca5f8?auto=format&fit=crop&w=900&q=85",
    tone: "butter",
    badge: "DAILY ESSENTIAL",
  },
  {
    id: "daily-moisturiser",
    name: "Daily Moisturiser",
    category: "Moisturisers",
    price: 449,
    size: "50 g",
    description:
      "A soft, comforting moisturiser that helps keep skin feeling hydrated from morning to night.",
    image:
      "https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?auto=format&fit=crop&w=900&q=85",
    tone: "lilac",
  },
  {
    id: "niacinamide-serum",
    name: "Niacinamide Serum",
    category: "Serums",
    price: 599,
    size: "30 ml",
    description:
      "A simple balancing serum with niacinamide for a smoother-looking, more even-feeling complexion.",
    image:
      "https://images.unsplash.com/photo-1601049541289-9b1b7bbbfe19?auto=format&fit=crop&w=900&q=85",
    tone: "rose",
    badge: "CUSTOMER FAVOURITE",
  },
  {
    id: "rose-toner",
    name: "Rose Toner",
    category: "Toners",
    price: 399,
    size: "150 ml",
    description:
      "A refreshing, alcohol-free toner that brings a light layer of hydration to your routine.",
    image:
      "https://images.unsplash.com/photo-1571781926291-c477ebfd024b?auto=format&fit=crop&w=900&q=85",
    tone: "rose",
  },
  {
    id: "body-lotion",
    name: "Cocoa Body Lotion",
    category: "Body care",
    price: 549,
    size: "200 ml",
    description:
      "A rich-but-easy body lotion with a warm cocoa feel for soft, comfortable skin all day.",
    image:
      "https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?auto=format&fit=crop&w=900&q=85",
    tone: "cocoa",
  },
  {
    id: "charcoal-face-wash",
    name: "Charcoal Face Wash",
    category: "Cleansers",
    price: 329,
    size: "100 ml",
    description:
      "A refreshing gel cleanser for a clean finish after long days, travel, and workouts.",
    image:
      "https://images.unsplash.com/photo-1556228720-195a672e8a03?auto=format&fit=crop&w=900&q=85",
    tone: "slate",
  },
];

const categories = [
  { name: "Cleansers", note: "A fresh start.", tone: "sage", image: 1 },
  { name: "Serums", note: "Targeted care.", tone: "peach", image: 0 },
  { name: "Body care", note: "Soft all day.", tone: "cocoa", image: 6 },
];

const money = (amount: number) =>
  new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(amount);

function Icon({
  name,
  size = 20,
}: {
  name: "search" | "user" | "heart" | "bag" | "close" | "plus" | "minus" | "arrow" | "check" | "menu";
  size?: number;
}) {
  const shared = {
    width: size,
    height: size,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.7,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
    "aria-hidden": true as const,
  };

  switch (name) {
    case "search":
      return <svg {...shared}><circle cx="10.8" cy="10.8" r="6.8" /><path d="m16 16 4.5 4.5" /></svg>;
    case "user":
      return <svg {...shared}><circle cx="12" cy="8" r="3.5" /><path d="M5 21a7 7 0 0 1 14 0" /></svg>;
    case "heart":
      return <svg {...shared}><path d="M20.8 8.8c0 5.2-8.8 10.1-8.8 10.1S3.2 14 3.2 8.8A4.5 4.5 0 0 1 12 6.6a4.5 4.5 0 0 1 8.8 2.2Z" /></svg>;
    case "bag":
      return <svg {...shared}><path d="M5 8h14l1 13H4L5 8Z" /><path d="M9 9V6a3 3 0 0 1 6 0v3" /></svg>;
    case "close":
      return <svg {...shared}><path d="m6 6 12 12M18 6 6 18" /></svg>;
    case "plus":
      return <svg {...shared}><path d="M12 5v14M5 12h14" /></svg>;
    case "minus":
      return <svg {...shared}><path d="M5 12h14" /></svg>;
    case "arrow":
      return <svg {...shared}><path d="M4 12h15M13 5l7 7-7 7" /></svg>;
    case "check":
      return <svg {...shared}><path d="m5 12 4 4L19 6" /></svg>;
    case "menu":
      return <svg {...shared}><path d="M4 7h16M4 12h16M4 17h16" /></svg>;
  }
}

function ProductVisual({
  product,
  compact = false,
}: {
  product: Product;
  compact?: boolean;
}) {
  return (
    <div
      className={`product-visual tone-${product.tone}${compact ? " compact" : ""}`}
      style={{ backgroundImage: `url("${product.image}")` }}
      role="img"
      aria-label={`${product.name} skincare product`}
    >
      <span className="visual-brand">LOWKEY</span>
      <span className="visual-caption">{product.name}</span>
    </div>
  );
}

export default function Home() {
  const [cart, setCart] = useState<Record<string, number>>({});
  const [wishlist, setWishlist] = useState<string[]>([]);
  const [orders, setOrders] = useState<Order[]>([]);
  const [email, setEmail] = useState("");
  const [ready, setReady] = useState(false);
  const [panel, setPanel] = useState<Panel>(null);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("All");
  const [toast, setToast] = useState("");
  const [coupon, setCoupon] = useState("");
  const [couponApplied, setCouponApplied] = useState(false);
  const [registering, setRegistering] = useState(false);
  const [newsletterDone, setNewsletterDone] = useState(false);
  const [orderDone, setOrderDone] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const timeout = window.setTimeout(() => {
      const storedCart = localStorage.getItem("lowkey-cart");
      const storedWishlist = localStorage.getItem("lowkey-wishlist");
      const storedOrders = localStorage.getItem("lowkey-orders");
      const storedEmail = localStorage.getItem("lowkey-email");
      if (storedCart) setCart(JSON.parse(storedCart) as Record<string, number>);
      if (storedWishlist) setWishlist(JSON.parse(storedWishlist) as string[]);
      if (storedOrders) setOrders(JSON.parse(storedOrders) as Order[]);
      if (storedEmail) setEmail(storedEmail);
      setReady(true);
    }, 0);
    return () => window.clearTimeout(timeout);
  }, []);

  useEffect(() => {
    if (!ready) return;
    localStorage.setItem("lowkey-cart", JSON.stringify(cart));
    localStorage.setItem("lowkey-wishlist", JSON.stringify(wishlist));
    localStorage.setItem("lowkey-orders", JSON.stringify(orders));
    if (email) localStorage.setItem("lowkey-email", email);
    else localStorage.removeItem("lowkey-email");
  }, [cart, wishlist, orders, email, ready]);

  const cartCount = Object.values(cart).reduce((total, quantity) => total + quantity, 0);
  const cartItems = products.filter((product) => cart[product.id]);
  const subtotal = cartItems.reduce(
    (total, product) => total + product.price * cart[product.id],
    0,
  );
  const discount = couponApplied ? Math.round(subtotal * 0.1) : 0;
  const shipping = subtotal === 0 || subtotal - discount >= 999 ? 0 : 49;
  const total = subtotal - discount + shipping;
  const visibleProducts = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();
    return products.filter((product) => {
      const matchesCategory = category === "All" || product.category === category;
      const matchesQuery =
        !normalizedQuery ||
        `${product.name} ${product.category} ${product.description}`
          .toLowerCase()
          .includes(normalizedQuery);
      return matchesCategory && matchesQuery;
    });
  }, [category, query]);

  function notify(message: string) {
    setToast(message);
    window.setTimeout(() => setToast(""), 2600);
  }

  function addToCart(productId: string) {
    setCart((current) => ({
      ...current,
      [productId]: (current[productId] ?? 0) + 1,
    }));
    const product = products.find((item) => item.id === productId);
    notify(`${product?.name ?? "Item"} added to your bag`);
  }

  function changeQuantity(productId: string, amount: number) {
    setCart((current) => {
      const nextQuantity = (current[productId] ?? 0) + amount;
      if (nextQuantity <= 0) {
        const next = { ...current };
        delete next[productId];
        return next;
      }
      return { ...current, [productId]: nextQuantity };
    });
  }

  function toggleWishlist(productId: string) {
    const isSaved = wishlist.includes(productId);
    setWishlist((current) =>
      isSaved ? current.filter((id) => id !== productId) : [...current, productId],
    );
    notify(isSaved ? "Removed from your wishlist" : "Saved to your wishlist");
  }

  function jumpToShop(nextCategory?: string) {
    if (nextCategory) setCategory(nextCategory);
    document.getElementById("shop")?.scrollIntoView({ behavior: "smooth" });
  }

  function submitAccount(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const enteredEmail = String(formData.get("email") ?? "").trim();
    if (!enteredEmail) return;
    setEmail(enteredEmail);
    setPanel(null);
    notify(registering ? "Your LOWKEY account is ready" : "You’re signed in");
  }

  function applyCoupon() {
    if (coupon.trim().toUpperCase() === "LOW10") {
      setCouponApplied(true);
      notify("LOW10 applied — 10% off your order");
    } else {
      setCouponApplied(false);
      notify("That code didn’t work. Try LOW10.");
    }
  }

  function placeTestOrder(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const order: Order = {
      id: `LK-${String(orders.length + 1).padStart(5, "0")}`,
      date: new Intl.DateTimeFormat("en-IN", {
        dateStyle: "medium",
      }).format(new Date()),
      items: cartItems.map((product) => ({
        productId: product.id,
        quantity: cart[product.id],
      })),
      total,
    };
    setOrders((current) => [order, ...current]);
    setCart({});
    setCoupon("");
    setCouponApplied(false);
    setOrderDone(true);
  }

  function closePanel() {
    setPanel(null);
    setOrderDone(false);
  }

  function openProduct(product: Product) {
    setSelectedProduct(product);
  }

  const savedProducts = products.filter((product) => wishlist.includes(product.id));

  return (
    <main id="home">

      <Navbar />

      <HomeComponent />

      {/* <header className="site-header">
        <a className="wordmark" href="#home" aria-label="LOWKEY home">
          <span className="wordmark-spark">✳</span>
          LOWKEY
          <span className="wordmark-sub">SKINCARE, MADE SIMPLE</span>
        </a>

        <nav className="desktop-nav" aria-label="Main navigation">
          <a className="nav-active" href="#home">Home</a>
          <a href="#shop">Shop</a>
          <a href="#story">Our story</a>
        </nav>
        {menuOpen && (
          <nav className="mobile-nav" aria-label="Mobile navigation">
            <a href="#home" onClick={() => setMenuOpen(false)}>Home</a>
            <a href="#shop" onClick={() => setMenuOpen(false)}>Shop all products</a>
            <a href="#story" onClick={() => setMenuOpen(false)}>Our story</a>
            <a href="#faq" onClick={() => setMenuOpen(false)}>FAQs</a>
          </nav>
        )}

        <form
          className="search-form"
          role="search"
          onSubmit={(event) => {
            event.preventDefault();
            jumpToShop();
          }}
        >
          <Icon name="search" size={18} />
          <input
            aria-label="Search products"
            placeholder="Search your routine"
            value={query}
            onChange={(event) => {
              setQuery(event.target.value);
              if (event.target.value) setCategory("All");
            }}
          />
          <button type="submit" aria-label="Submit search"><Icon name="arrow" size={17} /></button>
        </form>

        <div className="header-actions">
          <button className="icon-action account-action" onClick={() => setPanel("account")} aria-label={email ? "Your account" : "Sign in"}>
            <Icon name="user" />
            <span>{email ? "Account" : "Sign in"}</span>
          </button>
          <button className="icon-action" onClick={() => setPanel("wishlist")} aria-label={`Wishlist, ${wishlist.length} saved items`}>
            <span className="icon-with-count"><Icon name="heart" />{wishlist.length > 0 && <i>{wishlist.length}</i>}</span>
          </button>
          <button className="bag-action" onClick={() => setPanel("cart")} aria-label={`Shopping bag, ${cartCount} items`}>
            <Icon name="bag" /> <span>Bag</span><b>{cartCount}</b>
          </button>
          <button className="mobile-menu-toggle" onClick={() => setMenuOpen((open) => !open)} aria-label={menuOpen ? "Close menu" : "Open menu"} aria-expanded={menuOpen}>
            <Icon name={menuOpen ? "close" : "menu"} />
          </button>
        </div>
      </header> */}

      {/* <section className="hero">
        <div className="hero-copy">
          <p className="eyebrow"><span className="eyebrow-line" />GOOD SKIN, NO BIG ROUTINE</p>
          <h1>Simple rituals,<br /><em>lasting glow.</em></h1>
          <p className="hero-description">
            Face washes, serums and daily care, chosen to fit your routine — and your real life.
          </p>
          <div className="hero-actions">
            <button className="button button-dark" onClick={() => jumpToShop()}>
              Find your routine <Icon name="arrow" size={18} />
            </button>
            <a className="text-link" href="#story">A little about us <span>↗</span></a>
          </div>
          <div className="hero-note"><span className="note-stars">★★★★★</span> Thoughtful care, loved daily</div>
        </div>
        <div className="hero-art" aria-label="LOWKEY daily skincare essentials">
          <div className="hero-image" />
          <div className="hero-orbit orbit-one" />
          <div className="hero-orbit orbit-two" />
          <div className="hero-stamp"><span>LESS, BUT</span><strong>better.</strong><span>ALWAYS LOWKEY</span></div>
          <div className="hero-caption"><span>01 / 03</span><span>YOUR EVERYDAY, ELEVATED</span></div>
          <div className="hero-product-tag"><span className="tag-dot" /> YOUR NEW ROUTINE STARTS HERE</div>
        </div>
        <div className="hero-side-note">CARE THAT FEELS LIKE YOU</div>
      </section> */}

      {/* <section className="benefit-strip" aria-label="Store benefits">
        <div><span className="benefit-symbol">✳</span><p><strong>Free shipping</strong><span>on orders over ₹999</span></p></div>
        <div><span className="benefit-symbol">%</span><p><strong>10% off</strong><span>with code LOW10</span></p></div>
        <div><span className="benefit-symbol">♡</span><p><strong>Cash on delivery</strong><span>easy, secure checkout</span></p></div>
        <div><span className="benefit-symbol">☼</span><p><strong>Easy routines</strong><span>care without the clutter</span></p></div>
      </section> */}

      <section className="category-section section-wrap">
        <div className="section-heading">
          <div><p className="eyebrow">A GOOD PLACE TO BEGIN</p><h2>Shop by category</h2></div>
          <button className="text-link" onClick={() => jumpToShop()}>All products <span>↗</span></button>
        </div>
        <div className="category-grid">
          {categories.map((item) => {
            const product = products[item.image];
            return (
              <button className={`category-card category-${item.tone}`} key={item.name} onClick={() => jumpToShop(item.name)}>
                <div className="category-photo" style={{ backgroundImage: `url("${product.image}")` }}>
                  <span className="category-number">0{categories.indexOf(item) + 1}</span>
                  <span className="category-arrow"><Icon name="arrow" size={19} /></span>
                </div>
                <span className="category-label"><strong>{item.name}</strong><small>{item.note}</small></span>
              </button>
            );
          })}
        </div>
      </section>

      <section className="shop-section section-wrap" id="shop">
        <div className="section-heading shop-heading">
          <div><p className="eyebrow">THE DAILY GOOD STUFF</p><h2>Little things, big feel-good.</h2></div>
          <span className="product-count">{visibleProducts.length} considered essentials</span>
        </div>
        <div className="filter-row" aria-label="Filter products">
          <div className="category-filters">
            {["All", ...Array.from(new Set(products.map((product) => product.category)))].map((item) => (
              <button
                className={category === item ? "filter-chip selected" : "filter-chip"}
                key={item}
                onClick={() => setCategory(item)}
                aria-pressed={category === item}
              >{item}</button>
            ))}
          </div>
          {query && <button className="clear-search" onClick={() => setQuery("")}>Clear search ×</button>}
        </div>

        {visibleProducts.length > 0 ? (
          <div className="product-grid">
            {visibleProducts.map((product) => (
              <article className="product-card" key={product.id}>
                <div className="product-image-wrap" onClick={() => openProduct(product)}>
                  {product.badge && <span className="product-badge">{product.badge}</span>}
                  <ProductVisual product={product} />
                  <button
                    className={`wishlist-button${wishlist.includes(product.id) ? " is-saved" : ""}`}
                    onClick={(event) => {
                      event.stopPropagation();
                      toggleWishlist(product.id);
                    }}
                    aria-label={wishlist.includes(product.id) ? "Remove from wishlist" : "Save to wishlist"}
                    aria-pressed={wishlist.includes(product.id)}
                  ><Icon name="heart" size={19} /></button>
                  <button className="quick-view" onClick={(event) => { event.stopPropagation(); openProduct(product); }}>
                    Quick view <Icon name="arrow" size={15} />
                  </button>
                </div>
                <button className="product-title-button" onClick={() => openProduct(product)}>
                  <span className="product-category">{product.category}</span>
                  <strong>{product.name}</strong>
                  <span className="product-size">{product.size}</span>
                </button>
                <div className="product-card-bottom">
                  <strong>{money(product.price)}</strong>
                  <button className="add-button" onClick={() => addToCart(product.id)} aria-label={`Add ${product.name} to bag`}>
                    <Icon name="plus" size={17} /><span>Add</span>
                  </button>
                </div>
              </article>
            ))}
          </div>
        ) : (
          <div className="empty-search">
            <span>Nothing in this routine just yet.</span>
            <button className="text-link" onClick={() => { setQuery(""); setCategory("All"); }}>See all products ↗</button>
          </div>
        )}
      </section>

      <section className="story-section" id="story">
        <div className="story-visual">
          <div className="story-image" />
          <div className="story-label"><span>THE LOWKEY WAY</span><strong>Keep it<br /><em>kind.</em></strong></div>
          <span className="story-index">SKINCARE, WITHOUT THE NOISE — EST. 2024</span>
        </div>
        <div className="story-copy">
          <p className="eyebrow"><span className="eyebrow-line" />A LITTLE LESS, A LOT MORE YOU</p>
          <h2>Care that stays<br /><em>low-key.</em></h2>
          <p>We think good skincare should feel like a deep breath, not another thing on your to-do list. So we keep the routines short, the ingredients considered and the everyday feeling really good.</p>
          <div className="routine-steps">
            <div><span>01</span><p><strong>Cleanse</strong><small>Start fresh, gently.</small></p></div>
            <div><span>02</span><p><strong>Treat</strong><small>Give your skin a little extra.</small></p></div>
            <div><span>03</span><p><strong>Moisturise + protect</strong><small>Finish with the good stuff.</small></p></div>
          </div>
          <button className="button button-outline" onClick={() => jumpToShop()}>
            Build your routine <Icon name="arrow" size={17} />
          </button>
        </div>
      </section>

      <section className="offer-section">
        <div className="offer-copy">
          <p className="eyebrow">A LITTLE SOMETHING FOR YOU</p>
          <h2>10% off your<br /><em>next good thing.</em></h2>
          <p>Consider it a welcome to your new favourite routine.</p>
          <button className="button button-light" onClick={() => jumpToShop()}>
            Shop the offer <Icon name="arrow" size={18} />
          </button>
          <span className="offer-code">USE CODE <strong>LOW10</strong> AT CHECKOUT</span>
        </div>
        <div className="offer-art">
          <div className="offer-image" />
          <span className="offer-sticker">A LITTLE<br /><strong>LOVE</strong><br />FOR YOUR SKIN</span>
          <span className="offer-big-type">LOW<br />KEY</span>
        </div>
      </section>

      <section className="reviews-section section-wrap">
        <div className="section-heading">
          <div><p className="eyebrow">KIND WORDS, REAL ROUTINES</p><h2>Good things, said softly.</h2></div>
          <span className="review-rating"><span>★★★★★</span> 4.9 / 5</span>
        </div>
        <div className="review-grid">
          {[
            ["The face wash feels gentle and fits my mornings.", "A little moment for me"],
            ["The serum is light and easy to use every day.", "Finally, a simple routine"],
            ["Ordering was quick, and everything feels so thoughtful.", "My new daily essentials"],
          ].map(([quote, note], index) => (
            <blockquote className="review-card" key={note}>
              <div className="review-stars">★★★★★</div>
              <p>“{quote}”</p>
              <footer><span className="review-avatar">{["A", "M", "S"][index]}</span><span><strong>{note}</strong><small>LOWKEY community</small></span><span className="verified"><Icon name="check" size={13} /> VERIFIED</span></footer>
            </blockquote>
          ))}
        </div>
      </section>

      <section className="faq-newsletter" id="faq">
        <div className="faq-column">
          <p className="eyebrow">GOOD TO KNOW</p>
          <h2>A few little<br /><em>answers.</em></h2>
          <div className="faq-list">
            <details><summary>How do I choose products?<span>+</span></summary><p>Start with the basics: a cleanser, a moisturiser and sunscreen for the day. Add a serum when you want to focus on something specific.</p></details>
            <details><summary>What does shipping cost?<span>+</span></summary><p>Shipping is ₹49, and it’s on us when your order is ₹999 or more.</p></details>
            <details><summary>How can I pay?<span>+</span></summary><p>This demo store supports cash on delivery and a simulated UPI option. No real payment is collected.</p></details>
            <details><summary>What is the return policy?<span>+</span></summary><p>For this demo, orders are only saved in your browser. No physical products are shipped and no returns are processed.</p></details>
          </div>
        </div>
        <div className="newsletter-card">
          <div className="newsletter-decoration">✳</div>
          <p className="eyebrow">NOTES FROM LOWKEY</p>
          <h2>A softer kind<br />of inbox.</h2>
          <p>New things, tiny rituals and the occasional good thing. No noise, promise.</p>
          {newsletterDone ? (
            <div className="newsletter-success"><Icon name="check" /> You’re on the list. Talk soon.</div>
          ) : (
            <form onSubmit={(event) => { event.preventDefault(); setNewsletterDone(true); }}>
              <label className="sr-only" htmlFor="newsletter-email">Your email address</label>
              <input id="newsletter-email" type="email" required placeholder="Your email address" />
              <button type="submit" aria-label="Subscribe to the newsletter"><Icon name="arrow" /></button>
            </form>
          )}
          <small>By signing up, you agree to only hear from us when we have something good to share.</small>
        </div>
      </section>

      <section className="community-banner">
        <div><p className="eyebrow">YOUR SKIN, YOUR PACE</p><h2>Join the LOWKEY community.</h2><p>Create a little account to keep your favourites and orders close.</p></div>
        <button className="button button-light" onClick={() => { setRegistering(true); setPanel("account"); }}>
          Create your account <Icon name="arrow" size={17} />
        </button>
      </section>

      <footer className="site-footer">
        <div className="footer-main">
          <div className="footer-brand">
            <a className="wordmark footer-wordmark" href="#home">LOWKEY<span className="wordmark-sub">SKINCARE, MADE SIMPLE</span></a>
            <p>Skincare and beauty for<br />quiet, steady routines.</p>
            <span className="footer-social">INSTAGRAM&nbsp;&nbsp; ↗</span>
          </div>
          <div className="footer-links"><h3>Shop</h3><button onClick={() => jumpToShop()}>All products</button><button onClick={() => setPanel("wishlist")}>Wishlist</button><button onClick={() => setPanel("cart")}>Your bag</button></div>
          <div className="footer-links"><h3>Account</h3><button onClick={() => setPanel("account")}>Sign in</button><button onClick={() => { setRegistering(true); setPanel("account"); }}>Create account</button><button onClick={() => setPanel("orders")}>My orders</button></div>
          <div className="footer-links"><h3>Company</h3><a href="#story">Our story</a><a href="#faq">FAQs</a><a href="#home">Contact</a></div>
          <div className="footer-signoff">GOOD SKIN.<br /><em>GOOD YOU.</em></div>
        </div>
        <div className="footer-bottom"><span>© 2026 LOWKEY. Demo store, no real payments.</span><span>MADE WITH A LITTLE MORE CARE&nbsp; ✳</span></div>
      </footer>

      {toast && <div className="toast" role="status"><span>✳</span>{toast}</div>}

      {selectedProduct && (
        <div className="overlay" onMouseDown={(event) => { if (event.target === event.currentTarget) setSelectedProduct(null); }}>
          <section className="product-modal" role="dialog" aria-modal="true" aria-label={selectedProduct.name}>
            <button className="modal-close" onClick={() => setSelectedProduct(null)} aria-label="Close"><Icon name="close" /></button>
            <ProductVisual product={selectedProduct} />
            <div className="product-modal-copy">
              <p className="eyebrow">{selectedProduct.category} · LOWKEY</p>
              <h2>{selectedProduct.name}</h2>
              <span className="modal-size">{selectedProduct.size}</span>
              <strong className="modal-price">{money(selectedProduct.price)}</strong>
              <p>{selectedProduct.description}</p>
              <div className="modal-note"><span>✳</span> Made for everyday, feel-good routines.</div>
              <button className="button button-dark modal-add" onClick={() => { addToCart(selectedProduct.id); setSelectedProduct(null); }}>
                Add to bag <Icon name="bag" size={18} />
              </button>
            </div>
          </section>
        </div>
      )}

      {panel && (
        <div className="overlay" onMouseDown={(event) => { if (event.target === event.currentTarget) closePanel(); }}>
          <section className={`side-panel ${panel === "account" || panel === "orders" ? "side-panel-centered" : ""}`} role="dialog" aria-modal="true" aria-label={panel === "cart" ? "Your bag" : panel === "wishlist" ? "Your wishlist" : panel === "checkout" ? "Checkout" : panel === "orders" ? "Your orders" : "Your account"}>
            <div className="panel-header">
              <div><p className="eyebrow">THE LOWKEY EDIT</p><h2>{panel === "cart" ? "Your bag" : panel === "wishlist" ? "Saved for later" : panel === "checkout" ? (orderDone ? "You’re all set" : "Almost yours") : panel === "orders" ? "Your orders" : email ? "Your account" : registering ? "Join LOWKEY" : "Welcome back"}</h2></div>
              <button className="modal-close" onClick={closePanel} aria-label="Close"><Icon name="close" /></button>
            </div>

            {panel === "cart" && (
              cartItems.length ? (
                <>
                  <div className="panel-items">
                    {cartItems.map((product) => (
                      <div className="panel-item" key={product.id}>
                        <ProductVisual product={product} compact />
                        <div className="panel-item-info"><span>{product.category}</span><strong>{product.name}</strong><small>{product.size}</small><div className="quantity-control"><button onClick={() => changeQuantity(product.id, -1)} aria-label={`Decrease ${product.name} quantity`}><Icon name="minus" size={14} /></button><span>{cart[product.id]}</span><button onClick={() => changeQuantity(product.id, 1)} aria-label={`Increase ${product.name} quantity`}><Icon name="plus" size={14} /></button></div></div>
                        <strong className="item-price">{money(product.price * cart[product.id])}</strong>
                      </div>
                    ))}
                  </div>
                  <div className="coupon-form"><input aria-label="Discount code" placeholder="Discount code" value={coupon} onChange={(event) => setCoupon(event.target.value)} /><button onClick={applyCoupon}>{couponApplied ? "Applied ✓" : "Apply"}</button></div>
                  <div className="cart-summary"><p><span>Subtotal</span><strong>{money(subtotal)}</strong></p>{discount > 0 && <p className="discount-row"><span>LOW10 discount</span><strong>−{money(discount)}</strong></p>}<p><span>Shipping</span><strong>{shipping === 0 ? "Free" : money(shipping)}</strong></p><p className="summary-total"><span>Total</span><strong>{money(total)}</strong></p></div>
                  <p className="shipping-hint">{subtotal - discount >= 999 ? "Lovely — shipping is on us." : `You’re ${money(999 - (subtotal - discount))} away from free shipping.`}</p>
                  <button className="button button-dark panel-primary" onClick={() => { setOrderDone(false); setPanel("checkout"); }}>Continue to checkout <Icon name="arrow" size={17} /></button>
                  <p className="demo-disclaimer">Demo checkout · no real payments will be collected.</p>
                </>
              ) : <div className="panel-empty"><span className="empty-icon"><Icon name="bag" size={27} /></span><h3>Your bag is taking a quiet moment.</h3><p>Find something lovely for your daily routine.</p><button className="button button-dark" onClick={() => { closePanel(); jumpToShop(); }}>Explore the shop <Icon name="arrow" size={17} /></button></div>
            )}

            {panel === "wishlist" && (
              savedProducts.length ? <div className="wishlist-panel-grid">{savedProducts.map((product) => <article className="wishlist-item" key={product.id}><button className="wishlist-remove" onClick={() => toggleWishlist(product.id)} aria-label={`Remove ${product.name} from wishlist`}><Icon name="close" size={16} /></button><button className="wishlist-product-image" onClick={() => { closePanel(); openProduct(product); }}><ProductVisual product={product} /></button><strong>{product.name}</strong><span>{money(product.price)}</span><button className="wishlist-add" onClick={() => addToCart(product.id)}>Add to bag +</button></article>)}</div> : <div className="panel-empty"><span className="empty-icon"><Icon name="heart" size={27} /></span><h3>A little room for your favourites.</h3><p>Tap the heart on anything that feels like you.</p><button className="button button-dark" onClick={() => { closePanel(); jumpToShop(); }}>Find your favourites <Icon name="arrow" size={17} /></button></div>
            )}

            {panel === "account" && (
              email ? (
                <div className="account-summary"><span className="account-avatar">{email.slice(0, 1).toUpperCase()}</span><p className="eyebrow">YOU’RE PART OF THE ROUTINE</p><h3>{email}</h3><p>Your bag, favourites and demo orders stay right here on this device.</p><div className="account-shortcuts"><button onClick={() => setPanel("orders")}>View my orders <Icon name="arrow" size={16} /></button><button onClick={() => setPanel("wishlist")}>Saved favourites <Icon name="arrow" size={16} /></button></div><button className="signout-button" onClick={() => { setEmail(""); setPanel(null); notify("You’ve signed out"); }}>Sign out</button></div>
              ) : (
                <form className="account-form" onSubmit={submitAccount}>
                  <p>{registering ? "Create a little account to keep your favourites and orders close." : "Sign in to keep your LOWKEY favourites and orders close."}</p>
                  {registering && <label>Your name<input name="name" required autoComplete="name" placeholder="Your name" /></label>}
                  <label>Email address<input name="email" required type="email" autoComplete="email" placeholder="you@example.com" /></label>
                  <label>Password<input name="password" required type="password" minLength={6} autoComplete={registering ? "new-password" : "current-password"} placeholder="At least 6 characters" /></label>
                  <button className="button button-dark panel-primary" type="submit">{registering ? "Create account" : "Sign in"} <Icon name="arrow" size={17} /></button>
                  <small>This demo account is saved only in your browser. No password is stored.</small>
                  <button type="button" className="switch-account" onClick={() => setRegistering(!registering)}>{registering ? "Already with us? Sign in" : "New to LOWKEY? Create an account"}</button>
                </form>
              )
            )}

            {panel === "orders" && (
              <div className="orders-panel">
                {orders.length ? orders.map((order) => (
                  <article className="order-card" key={order.id}><div className="order-card-heading"><div><span className="eyebrow">ORDER {order.id}</span><small>{order.date}</small></div><strong>{money(order.total)}</strong></div>{order.items.map((item) => { const product = products.find((entry) => entry.id === item.productId); return <p key={item.productId}><span>{product?.name ?? "LOWKEY item"} × {item.quantity}</span><span>{money((product?.price ?? 0) * item.quantity)}</span></p>; })}<span className="order-demo-tag"><Icon name="check" size={14} /> Demo order placed</span></article>
                )) : <div className="panel-empty"><span className="empty-icon"><Icon name="bag" size={27} /></span><h3>No orders yet.</h3><p>Your future good things will show up here.</p><button className="button button-dark" onClick={() => { closePanel(); jumpToShop(); }}>Explore the shop <Icon name="arrow" size={17} /></button></div>}
                {orders.length > 0 && <p className="demo-disclaimer">These are demo orders saved in this browser only.</p>}
              </div>
            )}

            {panel === "checkout" && (
              orderDone ? (
                <div className="order-success"><span className="success-mark"><Icon name="check" size={28} /></span><p className="eyebrow">THANK YOU FOR KEEPING IT LOWKEY</p><h3>Your demo order is in.</h3><p>We’ve saved your order on this device. This is a preview — no payment was taken and nothing will be shipped.</p><button className="button button-dark panel-primary" onClick={() => { closePanel(); setPanel("orders"); }}>View your orders <Icon name="arrow" size={17} /></button></div>
              ) : (
                <form className="checkout-form" onSubmit={placeTestOrder}>
                  <div className="checkout-items">{cartItems.map((product) => <p key={product.id}><span>{product.name} × {cart[product.id]}</span><strong>{money(product.price * cart[product.id])}</strong></p>)}</div>
                  <p className="checkout-total"><span>Total including shipping</span><strong>{money(total)}</strong></p>
                  <label>Full name<input name="fullName" required autoComplete="name" placeholder="Your full name" /></label>
                  <label>Email address<input name="email" required type="email" defaultValue={email} autoComplete="email" placeholder="you@example.com" /></label>
                  <label>Phone number<input name="phone" required type="tel" autoComplete="tel" placeholder="+91 98765 43210" /></label>
                  <label>Delivery address<textarea name="address" required autoComplete="street-address" placeholder="House / flat, street and area" rows={2} /></label>
                  <div className="checkout-fields"><label>City<input name="city" required autoComplete="address-level2" /></label><label>PIN code<input name="postalCode" required inputMode="numeric" autoComplete="postal-code" /></label></div>
                  <label>Payment method<select name="payment" defaultValue="cod"><option value="cod">Cash on delivery</option><option value="upi">UPI (demo only)</option></select></label>
                  <p className="checkout-disclaimer">This is a test order only. No real payment is processed and no items are shipped.</p>
                  <button className="button button-dark panel-primary" type="submit">Place demo order <Icon name="arrow" size={17} /></button>
                </form>
              )
            )}
          </section>
        </div>
      )}
    </main>
  );
}
