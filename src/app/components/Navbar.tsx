import { useState } from "react";
import { ShoppingCart, Search, Heart, Fish, Menu, X, ChevronDown, User, Phone, LogOut, Settings } from "lucide-react";
import type { AuthUser } from "./AccountPage";

interface NavbarProps {
  cartCount: number;
  wishlistCount: number;
  onCartOpen: () => void;
  onPageChange: (page: string) => void;
  currentPage: string;
  user?: AuthUser | null;
  onLoginClick?: () => void;
  onLogout?: () => void;
}

const NAV_LINKS = [
  {
    label: "Koleksi",
    page: "catalog",
    sub: [
      { label: "🦋 Cupang", desc: "Halfmoon, Crown Tail, Plakat" },
      { label: "🎋 Koi & Mas", desc: "Kohaku, Showa, Ogon" },
      { label: "🐉 Arwana", desc: "Super Red, Silver, Green" },
      { label: "💎 Discus", desc: "Blue Diamond, Red Marlboro" },
      { label: "🌊 Ikan Laut", desc: "Clownfish, Blue Tang, Mandarin" },
      { label: "✨ Tetra & Rasbora", desc: "Neon, Cardinal, Galaxy" },
    ],
  },
  { label: "Promo", page: "promo", sub: null },
  { label: "Panduan", page: "blog", sub: null },
  { label: "Tentang Kami", page: "about", sub: null },
  { label: "Kontak", page: "contact", sub: null },
];

export function Navbar({ cartCount, wishlistCount, onCartOpen, onPageChange, currentPage, user, onLoginClick, onLogout }: NavbarProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  const [searchOpen, setSearchOpen] = useState(false);
  const [userDropdown, setUserDropdown] = useState(false);

  return (
    <>
      {/* Top bar */}
      <div style={{ background: "#021428", borderBottom: "1px solid rgba(0,200,232,0.1)" }}>
        <div className="max-w-screen-xl mx-auto px-6 py-2 flex items-center justify-between">
          <p style={{ color: "var(--muted-foreground)", fontFamily: "'DM Sans', sans-serif", fontSize: "0.78rem" }}>
            🚚 Gratis ongkir untuk pembelian di atas Rp 500.000 &nbsp;|&nbsp; 🛡️ Garansi hidup 48 jam
          </p>
          <div className="flex items-center gap-4">
            <a href="#" className="flex items-center gap-1.5 transition-colors hover:text-primary" style={{ color: "var(--muted-foreground)", fontFamily: "'DM Sans', sans-serif", fontSize: "0.78rem" }}>
              <Phone size={12} /> (021) 5550-AQUA
            </a>
            <span style={{ color: "rgba(0,200,232,0.25)" }}>|</span>
            {user ? (
              <button onClick={() => onPageChange("account")} style={{ color: "var(--muted-foreground)", fontFamily: "'DM Sans', sans-serif", fontSize: "0.78rem" }} className="hover:text-primary transition-colors flex items-center gap-1">
                <User size={12} /> Halo, {user.name.split(" ")[0]}!
              </button>
            ) : (
              <div className="flex items-center gap-3">
                <button onClick={onLoginClick} style={{ color: "var(--muted-foreground)", fontFamily: "'DM Sans', sans-serif", fontSize: "0.78rem" }} className="hover:text-primary transition-colors">
                  Masuk
                </button>
                <span style={{ color: "rgba(0,200,232,0.2)" }}>|</span>
                <button onClick={() => onPageChange("register")} style={{ color: "var(--accent)", fontFamily: "'DM Sans', sans-serif", fontSize: "0.78rem", fontWeight: 600 }} className="hover:opacity-80 transition-opacity">
                  Daftar Gratis
                </button>
              </div>
            )}
            <button
              onClick={() => onPageChange("tracking")}
              style={{ color: "var(--muted-foreground)", fontFamily: "'DM Sans', sans-serif", fontSize: "0.78rem" }}
              className="hover:text-primary transition-colors"
            >
              Lacak Pesanan
            </button>
          </div>
        </div>
      </div>

      {/* Main nav */}
      <nav
        className="sticky top-0 z-50"
        style={{ background: "rgba(4, 16, 31, 0.97)", backdropFilter: "blur(20px)", borderBottom: "1px solid rgba(0,200,232,0.12)" }}
      >
        <div className="max-w-screen-xl mx-auto px-6">
          <div className="flex items-center justify-between" style={{ height: 72 }}>
            {/* Logo */}
            <button onClick={() => onPageChange("home")} className="flex items-center gap-3 group">
              <div
                className="w-10 h-10 rounded-xl flex items-center justify-center group-hover:scale-105 transition-transform"
                style={{ background: "linear-gradient(135deg, #00c8e8, #00e5c0)" }}
              >
                <Fish size={20} style={{ color: "#04101f" }} />
              </div>
              <div>
                <div style={{ fontFamily: "'Playfair Display', serif", fontWeight: 700, color: "var(--foreground)", fontSize: "1.25rem", lineHeight: 1 }}>
                  AquaStore
                </div>
                <div style={{ fontFamily: "'DM Mono', monospace", fontSize: "0.6rem", color: "var(--muted-foreground)", letterSpacing: "0.12em" }}>
                  PREMIUM ORNAMENTAL FISH
                </div>
              </div>
            </button>

            {/* Desktop nav links */}
            <div className="hidden lg:flex items-center gap-1">
              {NAV_LINKS.map((link) => (
                <div
                  key={link.label}
                  className="relative"
                  onMouseEnter={() => link.sub && setActiveDropdown(link.label)}
                  onMouseLeave={() => setActiveDropdown(null)}
                >
                  <button
                    className="flex items-center gap-1 px-4 py-2 rounded-lg text-sm transition-all hover:text-primary"
                    style={{
                      fontFamily: "'DM Sans', sans-serif",
                      fontWeight: 500,
                      color: currentPage === link.page ? "var(--primary)" : "var(--foreground)",
                      background: activeDropdown === link.label ? "rgba(0,200,232,0.08)" : "transparent",
                      borderBottom: currentPage === link.page ? "2px solid var(--primary)" : "2px solid transparent",
                    }}
                    onClick={() => onPageChange(link.page)}
                  >
                    {link.label}
                    {link.sub && <ChevronDown size={14} className="opacity-60" />}
                  </button>

                  {link.sub && activeDropdown === link.label && (
                    <div
                      className="absolute top-full left-0 mt-2 rounded-2xl overflow-hidden shadow-2xl"
                      style={{
                        background: "#071830",
                        border: "1px solid rgba(0,200,232,0.2)",
                        minWidth: 340,
                        boxShadow: "0 24px 60px rgba(0,0,0,0.6)",
                      }}
                    >
                      <div className="p-4 grid grid-cols-2 gap-1">
                        {link.sub.map((item) => (
                          <button
                            key={item.label}
                            onClick={() => { onPageChange("catalog"); setActiveDropdown(null); }}
                            className="text-left p-3 rounded-xl hover:bg-white/5 transition-colors"
                          >
                            <div style={{ fontFamily: "'DM Sans', sans-serif", fontWeight: 600, color: "var(--foreground)", fontSize: "0.85rem" }}>
                              {item.label}
                            </div>
                            <div style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "0.72rem", color: "var(--muted-foreground)", marginTop: 2 }}>
                              {item.desc}
                            </div>
                          </button>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              ))}
            </div>

            {/* Actions */}
            <div className="flex items-center gap-2">
              <button
                onClick={() => setSearchOpen(!searchOpen)}
                className="w-10 h-10 rounded-xl flex items-center justify-center transition-all hover:bg-white/8"
                style={{ color: "var(--muted-foreground)" }}
              >
                <Search size={18} />
              </button>
              <button
                onClick={() => onPageChange("wishlist")}
                className="relative w-10 h-10 rounded-xl flex items-center justify-center transition-all hover:bg-white/8"
                style={{ color: "var(--muted-foreground)" }}
              >
                <Heart size={18} />
                {wishlistCount > 0 && (
                  <span
                    className="absolute -top-1 -right-1 w-4 h-4 rounded-full text-xs flex items-center justify-center"
                    style={{ background: "#e84545", color: "white", fontWeight: 700, fontSize: "0.6rem" }}
                  >
                    {wishlistCount}
                  </span>
                )}
              </button>
              {/* User menu */}
              <div className="relative" onMouseEnter={() => setUserDropdown(true)} onMouseLeave={() => setUserDropdown(false)}>
                {user ? (
                  <button
                    className="flex items-center gap-2 px-3 h-10 rounded-xl transition-all hover:bg-white/8"
                    style={{ color: "var(--foreground)" }}
                  >
                    <div className="w-7 h-7 rounded-full flex items-center justify-center" style={{ background: "linear-gradient(135deg, #00c8e8, #00e5c0)" }}>
                      <User size={14} style={{ color: "#04101f" }} />
                    </div>
                    <span style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "0.82rem", fontWeight: 600, maxWidth: 80, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>
                      {user.name.split(" ")[0]}
                    </span>
                    <ChevronDown size={12} style={{ color: "var(--muted-foreground)" }} />
                  </button>
                ) : (
                  <button
                    onClick={onLoginClick}
                    className="flex items-center gap-2 px-3 h-10 rounded-xl transition-all hover:bg-white/8"
                    style={{ color: "var(--muted-foreground)" }}
                  >
                    <User size={18} />
                    <span style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "0.82rem" }}>Masuk</span>
                  </button>
                )}

                {user && userDropdown && (
                  <div
                    className="absolute right-0 top-full mt-2 rounded-2xl overflow-hidden shadow-2xl"
                    style={{ background: "#071830", border: "1px solid rgba(0,200,232,0.2)", minWidth: 220, boxShadow: "0 20px 50px rgba(0,0,0,0.6)", zIndex: 60 }}
                  >
                    <div className="p-4 pb-3" style={{ borderBottom: "1px solid rgba(0,200,232,0.08)" }}>
                      <p style={{ fontFamily: "'DM Sans', sans-serif", fontWeight: 700, color: "var(--foreground)", fontSize: "0.88rem" }}>{user.name}</p>
                      <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "0.72rem", color: "var(--muted-foreground)", marginTop: 1 }}>{user.email}</p>
                    </div>
                    <div className="py-1">
                      {[
                        { icon: <User size={13} />, label: "Profil Saya", page: "account" },
                        { icon: <ShoppingCart size={13} />, label: "Pesanan Saya", page: "account" },
                        { icon: <Heart size={13} />, label: "Wishlist", page: "wishlist" },
                        { icon: <Settings size={13} />, label: "Pengaturan", page: "account" },
                      ].map(({ icon, label, page: p }) => (
                        <button
                          key={label}
                          onClick={() => { onPageChange(p); setUserDropdown(false); }}
                          className="w-full flex items-center gap-3 px-4 py-2.5 text-left hover:bg-white/5 transition-colors"
                          style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "0.84rem", color: "var(--foreground)" }}
                        >
                          <span style={{ color: "var(--muted-foreground)" }}>{icon}</span> {label}
                        </button>
                      ))}
                    </div>
                    <div className="py-1" style={{ borderTop: "1px solid rgba(0,200,232,0.08)" }}>
                      <button
                        onClick={() => { onLogout?.(); setUserDropdown(false); }}
                        className="w-full flex items-center gap-3 px-4 py-2.5 text-left hover:bg-red-500/5 transition-colors"
                        style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "0.84rem", color: "#e84545" }}
                      >
                        <LogOut size={13} /> Keluar
                      </button>
                    </div>
                  </div>
                )}
              </div>
              <button
                onClick={onCartOpen}
                className="relative flex items-center gap-2 px-4 h-10 rounded-xl transition-all hover:opacity-90"
                style={{ background: "linear-gradient(135deg, #00c8e8, #00e5c0)", color: "#04101f" }}
              >
                <ShoppingCart size={16} />
                <span style={{ fontFamily: "'DM Sans', sans-serif", fontWeight: 700, fontSize: "0.85rem" }}>Keranjang</span>
                {cartCount > 0 && (
                  <span
                    className="absolute -top-1.5 -right-1.5 w-5 h-5 rounded-full text-xs flex items-center justify-center"
                    style={{ background: "#e84545", color: "white", fontWeight: 700 }}
                  >
                    {cartCount}
                  </span>
                )}
              </button>
              <button
                className="lg:hidden w-10 h-10 rounded-xl flex items-center justify-center"
                style={{ color: "var(--foreground)" }}
                onClick={() => setMenuOpen(!menuOpen)}
              >
                {menuOpen ? <X size={20} /> : <Menu size={20} />}
              </button>
            </div>
          </div>

          {/* Search expand */}
          {searchOpen && (
            <div className="pb-4">
              <div className="relative">
                <Search size={16} className="absolute left-4 top-1/2 -translate-y-1/2" style={{ color: "var(--muted-foreground)" }} />
                <input
                  autoFocus
                  placeholder="Cari ikan hias: cupang, koi, arwana, discus..."
                  className="w-full pl-11 pr-4 py-3 rounded-xl text-sm outline-none transition-colors"
                  style={{ background: "var(--secondary)", border: "1px solid rgba(0,200,232,0.2)", color: "var(--foreground)", fontFamily: "'DM Sans', sans-serif" }}
                />
              </div>
            </div>
          )}
        </div>

        {/* Mobile menu */}
        {menuOpen && (
          <div className="lg:hidden border-t" style={{ borderColor: "rgba(0,200,232,0.1)", background: "#071830" }}>
            <div className="px-6 py-4 flex flex-col gap-1">
              {NAV_LINKS.map((link) => (
                <button
                  key={link.label}
                  className="text-left py-3 border-b text-sm"
                  style={{ borderColor: "rgba(0,200,232,0.08)", color: currentPage === link.page ? "var(--primary)" : "var(--foreground)", fontFamily: "'DM Sans', sans-serif", fontWeight: currentPage === link.page ? 700 : 500 }}
                  onClick={() => { onPageChange(link.page); setMenuOpen(false); }}
                >
                  {link.label}
                </button>
              ))}
              <button
                className="text-left py-3 border-b text-sm"
                style={{ borderColor: "rgba(0,200,232,0.08)", color: "var(--muted-foreground)", fontFamily: "'DM Sans', sans-serif" }}
                onClick={() => { onPageChange("tracking"); setMenuOpen(false); }}
              >
                Lacak Pesanan
              </button>
              <button
                className="text-left py-3 text-sm"
                style={{ color: "var(--muted-foreground)", fontFamily: "'DM Sans', sans-serif" }}
                onClick={() => { onPageChange("account"); setMenuOpen(false); }}
              >
                Akun Saya
              </button>
            </div>
          </div>
        )}
      </nav>
    </>
  );
}
