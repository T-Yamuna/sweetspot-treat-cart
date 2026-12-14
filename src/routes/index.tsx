import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { ArrowRight, CakeSlice, Cookie, Heart, Leaf, Minus, Plus, Search, ShoppingBag, Sparkles, X } from "lucide-react";
import { z } from "zod";
import { Dialog, DialogContent, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { products, filterProducts, cartCount, cartTotal, changeQuantity } from "@/lib/bakery";
import bakeryPhoto from "@/assets/bakery.jpeg.asset.json";

export const Route = createFileRoute("/")({
  validateSearch: z.object({ q: z.string().optional(), category: z.string().optional() }),
  head: () => ({ meta: [
    { title: "SweetSpot — Homemade Happiness" },
    { name: "description", content: "Fresh homemade cakes, cupcakes, brownies and cookies, baked with love to sweeten your special moments." },
    { property: "og:title", content: "SweetSpot — Homemade Happiness" },
    { property: "og:description", content: "A little slice of happiness. Discover our freshly baked boutique bakery treats." },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary_large_image" },
  ] }),
  component: Index,
});

function Index() {
  const { q = "", category = "All" } = Route.useSearch();
  const navigate = Route.useNavigate();
  const [cart, setCart] = useState<Record<string, number>>({});
  const [cartOpen, setCartOpen] = useState(false);
  const [info, setInfo] = useState<"About Us" | "Contact" | null>(null);
  const [announcement, setAnnouncement] = useState("");
  const [hydrated, setHydrated] = useState(false);
  useEffect(() => { setHydrated(true); }, []);
  const visibleProducts = filterProducts(q, category);
  const count = cartCount(cart);
  const updateCart = (id: string, amount: number) => setCart((previous) => changeQuantity(previous, id, amount));
  const scrollMenu = () => document.getElementById("menu")?.scrollIntoView({ behavior: "smooth" });
  return (
    <div className="storefront" data-testid={hydrated ? "storefront-ready" : "storefront"}>
      <header className="site-header">
        <div className="nav-wrap">
          <a className="brand" href="#home" aria-label="SweetSpot home">
            <span className="brand-mark"><svg width="34" height="40" viewBox="0 0 40 48" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M8 25h24l-4 18H12zM9 25c-7-7 2-13 7-11-3-9 8-13 10-5 0 0 11 5 5 16M17 30l1 8m6-8-1 8"/></svg><Heart className="brand-heart" size={12} /></span>
            <span><strong>SweetSpot<span className="brand-dot">.</span></strong><small>Homemade Happiness</small></span>
          </a>
          <nav aria-label="Main navigation">
            <a className="active-link" href="#home">Home</a><a href="#menu">Our Menu</a>
            <button onClick={() => setInfo("About Us")}>About Us</button><button onClick={() => setInfo("Contact")}>Contact</button>
          </nav>
          <div className="nav-tools">
            <label className="search-box"><Search size={17} /><input aria-label="Search bakery products" placeholder="Find your sweet treat..." value={q} onChange={(event) => { void navigate({ to: ".", search: (previous) => ({ ...previous, q: event.target.value || undefined }), replace: true, resetScroll: false }); }} />{q && <button aria-label="Clear search" onClick={() => { void navigate({ to: ".", search: (previous) => ({ ...previous, q: undefined }), resetScroll: false }); }}><X size={14}/></button>}</label>
            <button className="cart-button" aria-label={`Open shopping cart, ${count} items`} onClick={() => setCartOpen(true)}><ShoppingBag size={21} strokeWidth={1.5}/><span>{count}</span></button>
          </div>
        </div>
      </header>
      <main>
        <section id="home" className="hero">
          <img className="hero-background" src={bakeryPhoto.url} alt="Pastel celebration cake, cupcakes and pastries in a warm bakery" width={1200} height={630} fetchPriority="high"/>
          <div className="hero-content">
            <div className="eyebrow"><span/> WELCOME TO SWEETSPOT</div>
            <h1>Baked with Love,<br/>Served with<br/><em>Happiness.</em></h1>
            <p>Fresh homemade cakes, delicious cupcakes and delightful treats, specially made to sweeten your special moments.</p>
            <div className="hero-actions"><button className="button-primary" onClick={scrollMenu}>Explore Our Menu <ArrowRight size={17}/></button><button className="button-outline" onClick={scrollMenu}>Order Now <ShoppingBag size={16}/></button></div>
            <div className="hero-note"><Heart size={15} /> A little homemade. A whole lot of love.</div>
          </div>
          <div className="hero-benefits"><span><Leaf size={18}/> Freshly baked</span><i/><span><Heart size={18}/> Homemade with love</span><i/><span><CakeSlice size={18}/> Happiness in every bite</span></div>
        </section>
        <section id="menu" className="menu-section">
          <div className="section-heading"><span className="section-eyebrow"><span/> THE SWEET COLLECTION <span/></span><h2>A Little Slice of Happiness</h2><p>Discover our freshly baked treats, made with love just for you.</p></div>
          <div className="category-filters" aria-label="Product categories">{["All", "Cakes", "Cupcakes", "Brownies", "Cookies"].map((name) => <button key={name} aria-pressed={category === name} className={category === name ? "selected" : ""} onClick={() => { void navigate({ to: ".", search: (previous) => ({ ...previous, category: name === "All" ? undefined : name }), resetScroll: false }); }}>{name === "All" ? <Sparkles size={15}/> : name === "Cookies" ? <Cookie size={15}/> : <CakeSlice size={15}/>} {name}</button>)}</div>
          <div className="product-grid">{visibleProducts.map((product) => <article className="product-card" key={product.id}>
            <div className="product-photo"><img src={product.image} alt={product.name} width={512} height={512} loading="lazy"/>{product.id === "truffle" && <span className="product-badge"><Heart size={11}/> A fan favorite</span>}</div>
            <div className="product-content"><span className="product-category">{product.category}</span><h3>{product.name}</h3><p>{product.description}</p><div className="product-bottom"><strong>₹{product.price}</strong><button aria-label={`Add ${product.name} to cart`} onClick={() => { updateCart(product.id, 1); setAnnouncement(`${product.name} added to your cart.`); }}>Add to Cart <Plus size={15}/></button></div></div>
          </article>)}</div>
          {visibleProducts.length === 0 && <div className="empty-results"><Search size={28}/><h3>No treats found</h3><p>Try another search or category to find your little slice of happiness.</p><button className="button-outline" onClick={() => { void navigate({ to: ".", search: {}, resetScroll: false }); }}>Show all treats</button></div>}
          <div className="menu-love"><Heart size={16}/><span>Made in small batches. Made for big smiles.</span></div>
        </section>
      </main>
      <div className="cart-announcement" role="status">{announcement}</div>
      <Dialog open={cartOpen} onOpenChange={setCartOpen}><DialogContent className="bakery-dialog"><DialogTitle className="dialog-heading">Your sweet little bag</DialogTitle><DialogDescription>{count ? `${count} freshly baked treats selected. Your cart is kept for this visit.` : "A little happiness is just one treat away."}</DialogDescription>{count === 0 ? <div className="empty-cart"><ShoppingBag size={42} strokeWidth={1}/><p>Your bag is waiting for something sweet.</p><button className="button-primary" onClick={() => { setCartOpen(false); scrollMenu(); }}>Explore Our Menu <ArrowRight size={16}/></button></div> : <><div className="cart-items">{products.filter((product) => (cart[product.id] ?? 0) > 0).map((product) => <div className="cart-item" key={product.id}><img src={product.image} width={64} height={64} alt={product.name}/><div><h3>{product.name}</h3><span>₹{product.price}</span></div><div className="quantity-controls"><button aria-label={`Remove one ${product.name}`} onClick={() => updateCart(product.id, -1)}><Minus size={14}/></button><span>{cart[product.id]}</span><button aria-label={`Add one ${product.name}`} onClick={() => updateCart(product.id, 1)}><Plus size={14}/></button></div></div>)}</div><div className="cart-total"><span>Total</span><strong>₹{cartTotal(cart)}</strong></div><p className="checkout-note">Online checkout isn’t available yet. Your selections aren’t an order.</p><button className="button-primary" onClick={() => { setCartOpen(false); scrollMenu(); }}>Keep exploring <ArrowRight size={16}/></button></>}</DialogContent></Dialog>
      <Dialog open={info !== null} onOpenChange={(open) => { if (!open) setInfo(null); }}><DialogContent className="bakery-dialog"><DialogTitle className="dialog-heading">{info}</DialogTitle><DialogDescription>{info === "About Us" ? "SweetSpot — Homemade Happiness. Fresh homemade cakes, delicious cupcakes and delightful treats, baked with love for your special moments." : "Our contact details are coming soon. In the meantime, explore our collection and find your favorite treats."}</DialogDescription></DialogContent></Dialog>
    </div>
  );
}
