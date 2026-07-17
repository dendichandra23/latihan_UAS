import { useState } from "react";
import { Navbar } from "./components/Navbar";
import { Hero } from "./components/Hero";
import { HomePage } from "./components/HomePage";
import { CatalogPage } from "./components/CatalogPage";
import { ProductDetailPage } from "./components/ProductDetailPage";
import { CartDrawer } from "./components/CartDrawer";
import { CheckoutPage } from "./components/CheckoutPage";
import { PromoPage } from "./components/PromoPage";
import { BlogPage } from "./components/BlogPage";
import { AboutPage } from "./components/AboutPage";
import { ContactPage } from "./components/ContactPage";
import { WishlistPage } from "./components/WishlistPage";
import { AccountPage, type AuthUser } from "./components/AccountPage";
import { TrackingPage } from "./components/TrackingPage";
import { Footer } from "./components/Footer";
import { LoginPage } from "./components/auth/LoginPage";
import { RegisterPage } from "./components/auth/RegisterPage";
import type { Product } from "./components/data";

/* MARKER-MAKE-KIT-INVOKED */

export interface CartItem extends Product {
  qty: number;
}

type Page =
  | "home" | "catalog" | "detail" | "checkout"
  | "promo" | "blog" | "about" | "contact"
  | "wishlist" | "account" | "tracking"
  | "login" | "register";

const PAGES_NO_LAYOUT: Page[] = ["login", "register"];

export default function App() {
  const [page, setPage]     = useState<Page>("home");
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [cart, setCart]     = useState<CartItem[]>([]);
  const [wishlist, setWishlist] = useState<number[]>([]);
  const [cartOpen, setCartOpen] = useState(false);

  // Auth state
  const [user, setUser] = useState<AuthUser | null>(null);

  const cartCount = cart.reduce((s, i) => s + i.qty, 0);

  const navigate = (p: string) => {
    setPage(p as Page);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const addToCart = (product: Product, qty = 1) => {
    setCart((prev) => {
      const existing = prev.find((i) => i.id === product.id);
      if (existing) return prev.map((i) => i.id === product.id ? { ...i, qty: i.qty + qty } : i);
      return [...prev, { ...product, qty }];
    });
    setCartOpen(true);
  };

  const updateQty = (id: number, delta: number) => {
    setCart((prev) =>
      prev.map((i) => i.id === id ? { ...i, qty: Math.max(0, i.qty + delta) } : i).filter((i) => i.qty > 0)
    );
  };

  const toggleWishlist = (id: number) => {
    setWishlist((prev) => prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]);
  };

  const viewProduct = (product: Product) => {
    setSelectedProduct(product);
    navigate("detail");
  };

  const handleLogin = (u: AuthUser) => {
    setUser(u);
    navigate("account");
  };

  const handleLogout = () => {
    setUser(null);
    navigate("home");
  };

  const handleUpdateUser = (u: AuthUser) => setUser(u);

  const isFullscreen = PAGES_NO_LAYOUT.includes(page);

  // Pages that need auth gate
  const handleAccountNav = () => {
    if (user) navigate("account");
    else navigate("login");
  };

  return (
    <div style={{ minHeight: "100vh", background: "var(--background)", fontFamily: "'DM Sans', sans-serif", overflowX: "hidden" }}>

      {/* ── Auth pages (no nav/footer) ── */}
      {page === "login" && (
        <LoginPage
          onLogin={handleLogin}
          onGoRegister={() => navigate("register")}
          onBack={() => navigate("home")}
        />
      )}

      {page === "register" && (
        <RegisterPage
          onRegister={handleLogin}
          onGoLogin={() => navigate("login")}
          onBack={() => navigate("home")}
        />
      )}

      {/* ── Main layout pages ── */}
      {!isFullscreen && (
        <>
          <Navbar
            cartCount={cartCount}
            wishlistCount={wishlist.length}
            onCartOpen={() => setCartOpen(true)}
            onPageChange={(p) => {
              if (p === "account") handleAccountNav();
              else navigate(p);
            }}
            currentPage={page}
            user={user}
            onLoginClick={() => navigate("login")}
            onLogout={handleLogout}
          />

          <CartDrawer
            open={cartOpen}
            items={cart}
            onClose={() => setCartOpen(false)}
            onUpdateQty={updateQty}
            onCheckout={() => { setCartOpen(false); navigate("checkout"); }}
          />

          {page === "home" && (
            <>
              <Hero onShop={() => navigate("catalog")} />
              <HomePage wishlist={wishlist} onToggleWishlist={toggleWishlist} onAddCart={addToCart} onViewProduct={viewProduct} onShopAll={() => navigate("catalog")} />
            </>
          )}

          {page === "catalog" && (
            <CatalogPage wishlist={wishlist} onToggleWishlist={toggleWishlist} onAddCart={addToCart} onViewProduct={viewProduct} />
          )}

          {page === "detail" && selectedProduct && (
            <ProductDetailPage product={selectedProduct} wishlist={wishlist} onBack={() => navigate("catalog")} onAddCart={addToCart} onToggleWishlist={toggleWishlist} onViewProduct={viewProduct} />
          )}

          {page === "promo" && (
            <PromoPage wishlist={wishlist} onToggleWishlist={toggleWishlist} onAddCart={addToCart} onViewProduct={viewProduct} />
          )}

          {page === "blog"    && <BlogPage />}
          {page === "about"   && <AboutPage />}
          {page === "contact" && <ContactPage />}

          {page === "wishlist" && (
            <WishlistPage wishlist={wishlist} onToggleWishlist={toggleWishlist} onAddCart={addToCart} onViewProduct={viewProduct} onShopAll={() => navigate("catalog")} />
          )}

          {page === "account" && (
            user
              ? <AccountPage user={user} onLogout={handleLogout} onUpdateUser={handleUpdateUser} />
              : <>{navigate("login")}</>
          )}

          {page === "tracking"  && <TrackingPage />}

          {page === "checkout"  && (
            <CheckoutPage items={cart} onBack={() => setCartOpen(true)} onSuccess={() => { setCart([]); navigate("home"); }} />
          )}

          {page !== "checkout" && <Footer />}
        </>
      )}
    </div>
  );
}
