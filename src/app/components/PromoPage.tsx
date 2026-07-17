import { useState } from "react";
import { Tag, Clock, Copy, Check, Zap, Star, ArrowRight } from "lucide-react";
import { PRODUCTS, type Product } from "./data";
import { ProductCard } from "./ProductCard";

interface PromoPageProps {
  wishlist: number[];
  onToggleWishlist: (id: number) => void;
  onAddCart: (p: Product) => void;
  onViewProduct: (p: Product) => void;
}

const COUPONS = [
  { code: "AQUA30", desc: "Diskon 30% untuk pembelian pertama", min: "Rp 200.000", valid: "30 Jun 2024", type: "persen", value: 30, color: "#00c8e8" },
  { code: "KOISEASON", desc: "Gratis ongkir + diskon Rp 50.000 untuk Koi", min: "Rp 500.000", valid: "15 Jul 2024", type: "nominal", value: 50000, color: "#f59e0b" },
  { code: "NEWFISH25", desc: "Diskon 25% koleksi baru (New Arrival)", min: "Rp 100.000", valid: "31 Jul 2024", type: "persen", value: 25, color: "#00e5c0" },
  { code: "PREMIUM15", desc: "Extra 15% untuk produk berlabel Premium & Langka", min: "Rp 750.000", valid: "20 Jun 2024", type: "persen", value: 15, color: "#9b59b6" },
];

const FLASH_DEALS = PRODUCTS.filter((p) => p.originalPrice).concat(
  PRODUCTS.filter((p) => p.badge === "Best Seller")
).slice(0, 4);

const BUNDLES = [
  {
    id: 1,
    title: "Starter Cupang Kit",
    desc: "Cupang Halfmoon + pakan premium + obat air + panduan PDF",
    items: ["Cupang Halfmoon Galaxy", "Pakan Bio-Gold 50gr", "Stress Coat 100ml"],
    price: 215000,
    originalPrice: 310000,
    image: "https://images.unsplash.com/photo-1534043464124-3be32fe000c9?w=600&h=400&fit=crop&auto=format",
    badge: "-31%",
  },
  {
    id: 2,
    title: "Koi Premium Duo",
    desc: "Kohaku + Showa ukuran 25cm — pasangan sempurna untuk kolam",
    items: ["Koi Kohaku (25cm)", "Koi Showa (25cm)", "Pakan Hikari Gold 1kg"],
    price: 1750000,
    originalPrice: 2350000,
    image: "https://images.unsplash.com/photo-1606137029647-71daa7c9c5c8?w=600&h=400&fit=crop&auto=format",
    badge: "-26%",
  },
  {
    id: 3,
    title: "Shoal Neon Pack",
    desc: "10 Neon Tetra + 10 Cardinal Tetra — efek cahaya luar biasa!",
    items: ["10x Neon Tetra", "10x Cardinal Tetra", "Pakan Flake 30gr"],
    price: 185000,
    originalPrice: 240000,
    image: "https://images.unsplash.com/photo-1643563459174-14f673b12719?w=600&h=400&fit=crop&auto=format",
    badge: "-23%",
  },
];

const fmt = (n: number) =>
  new Intl.NumberFormat("id-ID", { style: "currency", currency: "IDR", minimumFractionDigits: 0 }).format(n);

function CountdownTimer() {
  return (
    <div className="flex items-center gap-2">
      {[["08", "JAM"], ["45", "MNT"], ["22", "DTK"]].map(([val, lbl]) => (
        <div key={lbl} className="flex flex-col items-center">
          <div
            className="w-12 h-12 rounded-xl flex items-center justify-center"
            style={{ background: "rgba(232,69,69,0.15)", border: "1px solid rgba(232,69,69,0.3)" }}
          >
            <span style={{ fontFamily: "'DM Mono', monospace", fontWeight: 700, fontSize: "1.1rem", color: "#e84545" }}>{val}</span>
          </div>
          <span style={{ fontFamily: "'DM Mono', monospace", fontSize: "0.55rem", color: "var(--muted-foreground)", marginTop: 4, letterSpacing: "0.08em" }}>{lbl}</span>
        </div>
      ))}
    </div>
  );
}

export function PromoPage({ wishlist, onToggleWishlist, onAddCart, onViewProduct }: PromoPageProps) {
  const [copiedCode, setCopiedCode] = useState<string | null>(null);

  const copyCode = (code: string) => {
    navigator.clipboard.writeText(code).catch(() => {});
    setCopiedCode(code);
    setTimeout(() => setCopiedCode(null), 2000);
  };

  return (
    <div>
      {/* Page Hero */}
      <div
        className="relative overflow-hidden py-20"
        style={{ background: "linear-gradient(135deg, #021428 0%, #0a2545 50%, #021428 100%)" }}
      >
        <div
          className="absolute inset-0 pointer-events-none"
          style={{ background: "radial-gradient(ellipse at 20% 50%, rgba(232,69,69,0.12) 0%, transparent 60%)" }}
        />
        <div
          className="absolute inset-0 pointer-events-none"
          style={{ background: "radial-gradient(ellipse at 80% 50%, rgba(0,200,232,0.1) 0%, transparent 60%)" }}
        />
        <div className="max-w-screen-xl mx-auto px-6 text-center relative">
          <div
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full mb-6"
            style={{ background: "rgba(232,69,69,0.1)", border: "1px solid rgba(232,69,69,0.25)" }}
          >
            <Zap size={14} style={{ color: "#e84545" }} />
            <span style={{ fontFamily: "'DM Mono', monospace", fontSize: "0.72rem", color: "#e84545", letterSpacing: "0.1em" }}>
              PROMO SPESIAL TERBATAS
            </span>
          </div>
          <h1
            style={{ fontFamily: "'Playfair Display', serif", fontWeight: 800, fontSize: "clamp(2rem, 5vw, 3.5rem)", color: "var(--foreground)", lineHeight: 1.1, marginBottom: 16 }}
          >
            Diskon hingga{" "}
            <span style={{ color: "#e84545", fontStyle: "italic" }}>50% Off</span>
          </h1>
          <p style={{ fontFamily: "'DM Sans', sans-serif", color: "var(--muted-foreground)", fontSize: "1rem", marginBottom: 32 }}>
            Penawaran eksklusif untuk ikan hias premium pilihan — jangan sampai kehabisan!
          </p>
        </div>
      </div>

      <div className="max-w-screen-xl mx-auto px-6 py-16">
        {/* Flash Sale */}
        <section className="mb-20">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-8">
            <div>
              <div className="flex items-center gap-3 mb-2">
                <Zap size={22} style={{ color: "#e84545" }} />
                <h2 style={{ fontFamily: "'Playfair Display', serif", fontWeight: 800, fontSize: "1.8rem", color: "var(--foreground)" }}>
                  Flash Sale
                </h2>
              </div>
              <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "0.85rem", color: "var(--muted-foreground)" }}>
                Stok sangat terbatas — beli sekarang!
              </p>
            </div>
            <div className="flex items-center gap-3">
              <div className="flex items-center gap-2">
                <Clock size={14} style={{ color: "var(--muted-foreground)" }} />
                <span style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "0.82rem", color: "var(--muted-foreground)" }}>
                  Berakhir dalam:
                </span>
              </div>
              <CountdownTimer />
            </div>
          </div>

          {/* Flash sale progress bars */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-5 mb-10">
            {FLASH_DEALS.map((product) => {
              const sold = Math.floor(Math.random() * 60) + 30;
              return (
                <div
                  key={product.id}
                  className="rounded-2xl overflow-hidden cursor-pointer group"
                  style={{ background: "var(--card)", border: "1px solid rgba(232,69,69,0.2)" }}
                  onClick={() => onViewProduct(product)}
                >
                  <div className="relative overflow-hidden" style={{ height: 180 }}>
                    <img
                      src={product.image}
                      alt={product.name}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                    />
                    <div
                      className="absolute inset-0"
                      style={{ background: "linear-gradient(to top, rgba(4,16,31,0.7) 0%, transparent 50%)" }}
                    />
                    {product.originalPrice && (
                      <div
                        className="absolute top-3 left-3 px-2.5 py-1 rounded-full text-xs font-bold"
                        style={{ background: "#e84545", color: "white", fontFamily: "'DM Sans', sans-serif" }}
                      >
                        -{Math.round((1 - product.price / product.originalPrice) * 100)}%
                      </div>
                    )}
                  </div>
                  <div className="p-4">
                    <p className="text-sm mb-1 truncate" style={{ fontFamily: "'DM Sans', sans-serif", fontWeight: 700, color: "var(--foreground)" }}>
                      {product.name}
                    </p>
                    <div className="flex items-end gap-2 mb-3">
                      <span style={{ fontFamily: "'Playfair Display', serif", fontWeight: 700, color: "#e84545", fontSize: "1rem" }}>
                        {fmt(product.price)}
                      </span>
                      {product.originalPrice && (
                        <span className="text-xs line-through" style={{ color: "var(--muted-foreground)", fontFamily: "'DM Sans', sans-serif" }}>
                          {fmt(product.originalPrice)}
                        </span>
                      )}
                    </div>
                    {/* Stock bar */}
                    <div>
                      <div className="flex justify-between mb-1">
                        <span style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "0.68rem", color: "var(--muted-foreground)" }}>
                          Terjual {sold}%
                        </span>
                        <span style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "0.68rem", color: "#e84545" }}>
                          Sisa {product.stock}!
                        </span>
                      </div>
                      <div className="w-full h-1.5 rounded-full" style={{ background: "var(--secondary)" }}>
                        <div
                          className="h-full rounded-full"
                          style={{ width: `${sold}%`, background: "linear-gradient(90deg, #e84545, #f59e0b)" }}
                        />
                      </div>
                    </div>
                    <button
                      onClick={(e) => { e.stopPropagation(); onAddCart(product); }}
                      className="w-full mt-3 py-2 rounded-xl text-sm font-bold transition-all hover:opacity-90"
                      style={{ background: "linear-gradient(135deg, #e84545, #f59e0b)", color: "white", fontFamily: "'DM Sans', sans-serif" }}
                    >
                      Beli Sekarang
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* Bundle Deals */}
        <section className="mb-20">
          <div className="mb-8">
            <p style={{ fontFamily: "'DM Mono', monospace", fontSize: "0.72rem", color: "var(--accent)", letterSpacing: "0.12em", marginBottom: 8 }}>
              HEMAT LEBIH BANYAK
            </p>
            <h2 style={{ fontFamily: "'Playfair Display', serif", fontWeight: 800, fontSize: "1.8rem", color: "var(--foreground)" }}>
              Paket Bundle Spesial
            </h2>
          </div>

          <div className="grid lg:grid-cols-3 gap-6">
            {BUNDLES.map((bundle) => (
              <div
                key={bundle.id}
                className="rounded-2xl overflow-hidden group"
                style={{ background: "var(--card)", border: "1px solid rgba(0,200,232,0.12)" }}
              >
                <div className="relative overflow-hidden" style={{ height: 200 }}>
                  <img
                    src={bundle.image}
                    alt={bundle.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  <div
                    className="absolute inset-0"
                    style={{ background: "linear-gradient(to top, rgba(4,16,31,0.8) 0%, transparent 50%)" }}
                  />
                  <div
                    className="absolute top-3 right-3 px-3 py-1.5 rounded-full text-sm font-bold"
                    style={{ background: "#22c55e", color: "white", fontFamily: "'DM Sans', sans-serif" }}
                  >
                    {bundle.badge}
                  </div>
                </div>
                <div className="p-6">
                  <h3 className="mb-1" style={{ fontFamily: "'Playfair Display', serif", fontWeight: 700, color: "var(--foreground)", fontSize: "1.1rem" }}>
                    {bundle.title}
                  </h3>
                  <p className="text-sm mb-4" style={{ fontFamily: "'DM Sans', sans-serif", color: "var(--muted-foreground)" }}>
                    {bundle.desc}
                  </p>
                  <div className="flex flex-col gap-1 mb-5">
                    {bundle.items.map((item) => (
                      <div key={item} className="flex items-center gap-2">
                        <span style={{ color: "var(--accent)", fontSize: "0.7rem" }}>✦</span>
                        <span style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "0.8rem", color: "var(--muted-foreground)" }}>{item}</span>
                      </div>
                    ))}
                  </div>
                  <div className="flex items-center justify-between">
                    <div>
                      <p style={{ fontFamily: "'Playfair Display', serif", fontWeight: 700, color: "var(--primary)", fontSize: "1.2rem" }}>
                        {fmt(bundle.price)}
                      </p>
                      <p className="text-xs line-through" style={{ color: "var(--muted-foreground)", fontFamily: "'DM Sans', sans-serif" }}>
                        {fmt(bundle.originalPrice)}
                      </p>
                    </div>
                    <button
                      className="px-4 py-2.5 rounded-xl text-sm font-bold transition-all hover:opacity-90"
                      style={{ background: "linear-gradient(135deg, #00c8e8, #00e5c0)", color: "#04101f", fontFamily: "'DM Sans', sans-serif" }}
                    >
                      Beli Paket
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Coupon Codes */}
        <section className="mb-20">
          <div className="mb-8">
            <p style={{ fontFamily: "'DM Mono', monospace", fontSize: "0.72rem", color: "var(--accent)", letterSpacing: "0.12em", marginBottom: 8 }}>
              KODE VOUCHER
            </p>
            <h2 style={{ fontFamily: "'Playfair Display', serif", fontWeight: 800, fontSize: "1.8rem", color: "var(--foreground)" }}>
              Klaim Kupon Anda
            </h2>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {COUPONS.map((coupon) => (
              <div
                key={coupon.code}
                className="rounded-2xl p-5 relative overflow-hidden"
                style={{ background: "var(--card)", border: `1px solid ${coupon.color}30` }}
              >
                <div
                  className="absolute top-0 right-0 w-24 h-24 rounded-full -translate-y-8 translate-x-8 pointer-events-none"
                  style={{ background: `${coupon.color}12` }}
                />
                <div className="flex items-center gap-2 mb-3">
                  <Tag size={16} style={{ color: coupon.color }} />
                  <span
                    className="text-xs font-bold"
                    style={{ fontFamily: "'DM Mono', monospace", color: coupon.color, letterSpacing: "0.06em" }}
                  >
                    {coupon.type === "persen" ? `${coupon.value}% OFF` : fmt(coupon.value)}
                  </span>
                </div>
                <p className="text-sm mb-2" style={{ fontFamily: "'DM Sans', sans-serif", fontWeight: 700, color: "var(--foreground)" }}>
                  {coupon.desc}
                </p>
                <p className="text-xs mb-4" style={{ fontFamily: "'DM Sans', sans-serif", color: "var(--muted-foreground)" }}>
                  Min. belanja {coupon.min} · Berlaku s/d {coupon.valid}
                </p>
                <button
                  onClick={() => copyCode(coupon.code)}
                  className="w-full flex items-center justify-between px-4 py-2.5 rounded-xl transition-all"
                  style={{
                    background: `${coupon.color}15`,
                    border: `1.5px dashed ${coupon.color}60`,
                  }}
                >
                  <span style={{ fontFamily: "'DM Mono', monospace", fontWeight: 700, color: coupon.color, fontSize: "0.9rem", letterSpacing: "0.08em" }}>
                    {coupon.code}
                  </span>
                  {copiedCode === coupon.code ? (
                    <Check size={14} style={{ color: "#22c55e" }} />
                  ) : (
                    <Copy size={14} style={{ color: coupon.color }} />
                  )}
                </button>
              </div>
            ))}
          </div>
        </section>

        {/* All discounted products */}
        <section>
          <div className="flex items-center justify-between mb-8">
            <div>
              <p style={{ fontFamily: "'DM Mono', monospace", fontSize: "0.72rem", color: "var(--accent)", letterSpacing: "0.12em", marginBottom: 8 }}>
                SEMUA PROMO
              </p>
              <h2 style={{ fontFamily: "'Playfair Display', serif", fontWeight: 800, fontSize: "1.8rem", color: "var(--foreground)" }}>
                Produk Diskon
              </h2>
            </div>
          </div>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-5">
            {PRODUCTS.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                wishlisted={wishlist.includes(product.id)}
                onView={() => onViewProduct(product)}
                onCart={() => onAddCart(product)}
                onWishlist={() => onToggleWishlist(product.id)}
              />
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
