import { useState } from "react";
import { ArrowRight, Star, ChevronRight, Waves, Mail, Fish } from "lucide-react";
import { PRODUCTS, CATEGORIES, TESTIMONIALS, STATS, type Product } from "./data";
import { ProductCard } from "./ProductCard";

interface HomePageProps {
  wishlist: number[];
  onToggleWishlist: (id: number) => void;
  onAddCart: (p: Product) => void;
  onViewProduct: (p: Product) => void;
  onShopAll: () => void;
}

const fmt = (n: number) =>
  new Intl.NumberFormat("id-ID", { style: "currency", currency: "IDR", minimumFractionDigits: 0 }).format(n);

export function HomePage({ wishlist, onToggleWishlist, onAddCart, onViewProduct, onShopAll }: HomePageProps) {
  const [activeCategory, setActiveCategory] = useState("all");
  const [email, setEmail] = useState("");

  const featured = PRODUCTS.filter((p) =>
    activeCategory === "all" ? true : p.category === activeCategory
  ).slice(0, 8);

  return (
    <div>
      {/* Stats Band */}
      <section style={{ background: "#071830", borderBottom: "1px solid rgba(0,200,232,0.1)" }}>
        <div className="max-w-screen-xl mx-auto px-6 py-10 grid grid-cols-2 lg:grid-cols-4 gap-8">
          {STATS.map((s) => (
            <div key={s.label} className="text-center">
              <div className="text-3xl mb-2">{s.icon}</div>
              <div
                style={{ fontFamily: "'Playfair Display', serif", fontWeight: 800, fontSize: "1.8rem", color: "var(--primary)" }}
              >
                {s.value}
              </div>
              <div style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "0.82rem", color: "var(--muted-foreground)", marginTop: 4 }}>
                {s.label}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-20">
        <div className="max-w-screen-xl mx-auto px-6">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
            <div>
              <p
                style={{ fontFamily: "'DM Mono', monospace", fontSize: "0.72rem", color: "var(--accent)", letterSpacing: "0.12em", marginBottom: 8 }}
              >
                KOLEKSI UNGGULAN
              </p>
              <h2 style={{ fontFamily: "'Playfair Display', serif", fontWeight: 800, fontSize: "2.2rem", color: "var(--foreground)", lineHeight: 1.2 }}>
                Ikan Hias Pilihan
              </h2>
            </div>

            {/* Category tabs */}
            <div className="flex gap-2 flex-wrap">
              {CATEGORIES.slice(0, 6).map((cat) => (
                <button
                  key={cat.id}
                  onClick={() => setActiveCategory(cat.id)}
                  className="px-4 py-2 rounded-full text-sm transition-all"
                  style={{
                    background: activeCategory === cat.id ? "linear-gradient(135deg, #00c8e8, #00e5c0)" : "var(--card)",
                    color: activeCategory === cat.id ? "#04101f" : "var(--muted-foreground)",
                    border: "1px solid rgba(0,200,232,0.15)",
                    fontFamily: "'DM Sans', sans-serif",
                    fontWeight: activeCategory === cat.id ? 700 : 400,
                  }}
                >
                  {cat.icon} {cat.label}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5 mb-10">
            {featured.map((product) => (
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

          <div className="text-center">
            <button
              onClick={onShopAll}
              className="inline-flex items-center gap-2 px-8 py-3.5 rounded-xl transition-all hover:opacity-90"
              style={{
                border: "1px solid rgba(0,200,232,0.3)",
                color: "var(--primary)",
                fontFamily: "'DM Sans', sans-serif",
                fontWeight: 600,
              }}
            >
              Lihat Semua Koleksi <ArrowRight size={16} />
            </button>
          </div>
        </div>
      </section>

      {/* Featured Premium Banner */}
      <section className="py-6">
        <div className="max-w-screen-xl mx-auto px-6">
          <div
            className="rounded-3xl overflow-hidden relative"
            style={{ minHeight: 400 }}
          >
            <img
              src="https://images.unsplash.com/photo-1576523328648-903c7e71fe10?w=1400&h=500&fit=crop&auto=format"
              alt="School of tropical fish underwater"
              className="w-full h-full object-cover absolute inset-0"
              style={{ objectPosition: "center 40%" }}
            />
            <div
              className="absolute inset-0"
              style={{ background: "linear-gradient(105deg, rgba(4,16,31,0.92) 0%, rgba(4,16,31,0.6) 55%, rgba(4,16,31,0.2) 100%)" }}
            />
            <div className="relative p-12 lg:p-16 flex flex-col lg:flex-row items-center justify-between gap-8" style={{ minHeight: 400 }}>
              <div className="max-w-xl">
                <span
                  className="inline-block px-3 py-1 rounded-full text-xs mb-4"
                  style={{ background: "rgba(0,229,192,0.15)", color: "var(--accent)", fontFamily: "'DM Mono', monospace", letterSpacing: "0.08em" }}
                >
                  ★ KOLEKSI EKSKLUSIF
                </span>
                <h2
                  style={{ fontFamily: "'Playfair Display', serif", fontWeight: 800, fontSize: "2rem", color: "var(--foreground)", lineHeight: 1.2, marginBottom: 16 }}
                >
                  Arwana Super Red<br />
                  <span style={{ fontStyle: "italic", color: "var(--primary)" }}>Bersertifikat CITES</span>
                </h2>
                <p style={{ fontFamily: "'DM Sans', sans-serif", color: "rgba(232,244,255,0.7)", lineHeight: 1.7, marginBottom: 28, fontSize: "0.95rem" }}>
                  Ikan paling bergengsi di dunia kolektor Asia. Setiap ekor dilengkapi sertifikat
                  keaslian CITES, microchip identifikasi, dan panduan perawatan premium eksklusif.
                </p>
                <button
                  onClick={() => onViewProduct(PRODUCTS[3])}
                  className="flex items-center gap-2 px-6 py-3.5 rounded-xl font-semibold transition-all hover:scale-105"
                  style={{
                    background: "linear-gradient(135deg, #00c8e8, #00e5c0)",
                    color: "#04101f",
                    fontFamily: "'DM Sans', sans-serif",
                    fontWeight: 700,
                  }}
                >
                  Lihat Koleksi Arwana <ChevronRight size={16} />
                </button>
              </div>
              <div
                className="rounded-2xl p-8 text-center flex-shrink-0"
                style={{
                  background: "rgba(7,24,48,0.8)",
                  border: "1px solid rgba(0,200,232,0.2)",
                  backdropFilter: "blur(10px)",
                  minWidth: 220,
                }}
              >
                <div style={{ fontFamily: "'DM Mono', monospace", fontSize: "0.7rem", color: "var(--muted-foreground)", letterSpacing: "0.1em", marginBottom: 12 }}>
                  MULAI DARI
                </div>
                <div style={{ fontFamily: "'Playfair Display', serif", fontWeight: 800, fontSize: "1.8rem", color: "var(--primary)" }}>
                  {fmt(PRODUCTS[3].price)}
                </div>
                <div style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "0.78rem", color: "var(--muted-foreground)", marginTop: 8 }}>
                  per ekor · inkl. sertifikat
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Category Cards */}
      <section className="py-20">
        <div className="max-w-screen-xl mx-auto px-6">
          <div className="text-center mb-12">
            <p style={{ fontFamily: "'DM Mono', monospace", fontSize: "0.72rem", color: "var(--accent)", letterSpacing: "0.12em", marginBottom: 8 }}>
              JELAJAHI KATEGORI
            </p>
            <h2 style={{ fontFamily: "'Playfair Display', serif", fontWeight: 800, fontSize: "2.2rem", color: "var(--foreground)" }}>
              Dunia Ikan Hias
            </h2>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-4">
            {[
              {
                label: "Cupang Premium",
                icon: "🦋",
                img: "https://images.unsplash.com/photo-1534043464124-3be32fe000c9?w=400&h=300&fit=crop&auto=format",
                count: "24 spesies",
              },
              {
                label: "Koi & Mas",
                icon: "🎋",
                img: "https://images.unsplash.com/photo-1592237163215-c97b487faeb5?w=400&h=300&fit=crop&auto=format",
                count: "18 spesies",
              },
              {
                label: "Arwana",
                icon: "🐉",
                img: "https://images.unsplash.com/photo-1764175760181-8fd06e08a16c?w=400&h=300&fit=crop&auto=format",
                count: "8 spesies",
              },
              {
                label: "Discus",
                icon: "💎",
                img: "https://images.unsplash.com/photo-1617994520675-765ddcc8f257?w=400&h=300&fit=crop&auto=format",
                count: "16 spesies",
              },
              {
                label: "Ikan Laut",
                icon: "🌊",
                img: "https://images.unsplash.com/photo-1565799556918-0e31a1757d13?w=400&h=300&fit=crop&auto=format",
                count: "42 spesies",
              },
            ].map((cat) => (
              <button
                key={cat.label}
                onClick={onShopAll}
                className="group relative rounded-2xl overflow-hidden text-left transition-transform hover:scale-105 duration-300"
                style={{ aspectRatio: "3/4", background: "#071830" }}
              >
                <img
                  src={cat.img}
                  alt={cat.label}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div
                  className="absolute inset-0"
                  style={{ background: "linear-gradient(to top, rgba(4,16,31,0.9) 0%, rgba(4,16,31,0.2) 60%)" }}
                />
                <div className="absolute bottom-0 left-0 right-0 p-4">
                  <div className="text-2xl mb-1">{cat.icon}</div>
                  <p style={{ fontFamily: "'DM Sans', sans-serif", fontWeight: 700, color: "var(--foreground)", fontSize: "0.9rem" }}>
                    {cat.label}
                  </p>
                  <p style={{ fontFamily: "'DM Mono', monospace", fontSize: "0.68rem", color: "var(--primary)", marginTop: 2 }}>
                    {cat.count}
                  </p>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20" style={{ background: "#071830" }}>
        <div className="max-w-screen-xl mx-auto px-6">
          <div className="text-center mb-12">
            <p style={{ fontFamily: "'DM Mono', monospace", fontSize: "0.72rem", color: "var(--accent)", letterSpacing: "0.12em", marginBottom: 8 }}>
              KATA PELANGGAN
            </p>
            <h2 style={{ fontFamily: "'Playfair Display', serif", fontWeight: 800, fontSize: "2.2rem", color: "var(--foreground)" }}>
              Dipercaya 28.000+ Aquarist
            </h2>
          </div>

          <div className="grid lg:grid-cols-3 gap-6">
            {TESTIMONIALS.map((t) => (
              <div
                key={t.id}
                className="rounded-2xl p-7"
                style={{ background: "var(--card)", border: "1px solid rgba(0,200,232,0.1)" }}
              >
                <div className="flex items-center gap-1 mb-4">
                  {[...Array(t.rating)].map((_, i) => (
                    <Star key={i} size={14} fill="#f59e0b" stroke="#f59e0b" />
                  ))}
                </div>
                <p
                  className="mb-5 leading-relaxed"
                  style={{ fontFamily: "'DM Sans', sans-serif", color: "rgba(232,244,255,0.8)", fontSize: "0.92rem", lineHeight: 1.7 }}
                >
                  "{t.text}"
                </p>
                <div className="flex items-center gap-3">
                  <img
                    src={t.avatar}
                    alt={t.name}
                    className="w-10 h-10 rounded-full object-cover"
                    style={{ border: "2px solid rgba(0,200,232,0.3)" }}
                  />
                  <div>
                    <p style={{ fontFamily: "'DM Sans', sans-serif", fontWeight: 700, color: "var(--foreground)", fontSize: "0.85rem" }}>
                      {t.name}
                    </p>
                    <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "0.72rem", color: "var(--muted-foreground)" }}>
                      {t.role}
                    </p>
                  </div>
                  <div className="ml-auto text-right">
                    <p style={{ fontFamily: "'DM Mono', monospace", fontSize: "0.65rem", color: "var(--primary)" }}>{t.product}</p>
                    <p style={{ fontFamily: "'DM Mono', monospace", fontSize: "0.62rem", color: "var(--muted-foreground)" }}>{t.date}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why AquaStore */}
      <section className="py-20">
        <div className="max-w-screen-xl mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <p style={{ fontFamily: "'DM Mono', monospace", fontSize: "0.72rem", color: "var(--accent)", letterSpacing: "0.12em", marginBottom: 8 }}>
                MENGAPA AQUASTORE
              </p>
              <h2 style={{ fontFamily: "'Playfair Display', serif", fontWeight: 800, fontSize: "2rem", color: "var(--foreground)", lineHeight: 1.2, marginBottom: 20 }}>
                Standar Premium<br />
                <span style={{ fontStyle: "italic", color: "var(--primary)" }}>untuk Setiap Ikan</span>
              </h2>
              <p style={{ fontFamily: "'DM Sans', sans-serif", color: "var(--muted-foreground)", lineHeight: 1.7, marginBottom: 32 }}>
                Kami bermitra langsung dengan breeder terpercaya di Indonesia dan Jepang untuk
                memastikan setiap ikan yang tiba di tangan Anda dalam kondisi prima, sehat, dan
                siap beradaptasi dengan akuarium baru.
              </p>
              <div className="flex flex-col gap-4">
                {[
                  { icon: "🔬", title: "Karantina 7 Hari", desc: "Setiap ikan melewati karantina ketat sebelum dikirim" },
                  { icon: "📦", title: "Packing 100% Aman", desc: "Box styrofoam, oxygen bag, anti-stress formula" },
                  { icon: "🛡️", title: "Garansi Hidup 48 Jam", desc: "Penggantian gratis jika ikan mati dalam 48 jam" },
                  { icon: "🚀", title: "Pengiriman Ekspres", desc: "Pengiriman same-day untuk area Jabodetabek" },
                ].map((f) => (
                  <div key={f.title} className="flex items-start gap-4">
                    <div
                      className="w-11 h-11 rounded-xl flex items-center justify-center flex-shrink-0 text-xl"
                      style={{ background: "rgba(0,200,232,0.1)", border: "1px solid rgba(0,200,232,0.15)" }}
                    >
                      {f.icon}
                    </div>
                    <div>
                      <p style={{ fontFamily: "'DM Sans', sans-serif", fontWeight: 700, color: "var(--foreground)", fontSize: "0.9rem" }}>
                        {f.title}
                      </p>
                      <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "0.82rem", color: "var(--muted-foreground)", marginTop: 2 }}>
                        {f.desc}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="relative">
              <div className="rounded-3xl overflow-hidden" style={{ aspectRatio: "4/5" }}>
                <img
                  src="https://images.unsplash.com/photo-1691387896833-dba10ea7d614?w=700&h=900&fit=crop&auto=format"
                  alt="Premium planted aquarium setup"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0" style={{ background: "linear-gradient(to top, rgba(4,16,31,0.5) 0%, transparent 60%)" }} />
              </div>
              {/* floating badge */}
              <div
                className="absolute -bottom-6 -left-6 rounded-2xl p-5 flex items-center gap-4"
                style={{ background: "#071830", border: "1px solid rgba(0,200,232,0.2)", boxShadow: "0 20px 40px rgba(0,0,0,0.4)" }}
              >
                <Waves size={28} style={{ color: "var(--primary)" }} />
                <div>
                  <p style={{ fontFamily: "'Playfair Display', serif", fontWeight: 700, color: "var(--foreground)", fontSize: "1.1rem" }}>
                    12 Tahun
                  </p>
                  <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "0.75rem", color: "var(--muted-foreground)" }}>
                    Melayani Aquarist Indonesia
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Newsletter */}
      <section className="py-20" style={{ background: "linear-gradient(135deg, #071830 0%, #04101f 100%)" }}>
        <div className="max-w-screen-xl mx-auto px-6">
          <div
            className="rounded-3xl p-12 lg:p-16 text-center relative overflow-hidden"
            style={{ background: "rgba(0,200,232,0.05)", border: "1px solid rgba(0,200,232,0.15)" }}
          >
            <div
              className="absolute inset-0 pointer-events-none"
              style={{ background: "radial-gradient(ellipse at center, rgba(0,200,232,0.06) 0%, transparent 70%)" }}
            />
            <Fish size={40} className="mx-auto mb-6" style={{ color: "var(--primary)" }} />
            <h2 className="mb-4" style={{ fontFamily: "'Playfair Display', serif", fontWeight: 800, fontSize: "2rem", color: "var(--foreground)" }}>
              Tips Aquarium & Promo Eksklusif
            </h2>
            <p className="mb-8 max-w-lg mx-auto" style={{ fontFamily: "'DM Sans', sans-serif", color: "var(--muted-foreground)", lineHeight: 1.7 }}>
              Bergabunglah dengan 15.000+ aquarist yang mendapatkan tips perawatan, info kedatangan
              ikan baru, dan promo member eksklusif setiap minggu.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
              <div className="relative flex-1">
                <Mail size={15} className="absolute left-4 top-1/2 -translate-y-1/2" style={{ color: "var(--muted-foreground)" }} />
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="alamat@email.com"
                  className="w-full pl-11 pr-4 py-3.5 rounded-xl outline-none text-sm"
                  style={{
                    background: "rgba(4,16,31,0.8)",
                    border: "1px solid rgba(0,200,232,0.2)",
                    color: "var(--foreground)",
                    fontFamily: "'DM Sans', sans-serif",
                  }}
                />
              </div>
              <button
                className="px-6 py-3.5 rounded-xl font-semibold whitespace-nowrap transition-all hover:opacity-90"
                style={{ background: "linear-gradient(135deg, #00c8e8, #00e5c0)", color: "#04101f", fontFamily: "'DM Sans', sans-serif", fontWeight: 700 }}
              >
                Berlangganan
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
