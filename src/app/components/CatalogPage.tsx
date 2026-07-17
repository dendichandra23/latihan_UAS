import { useState } from "react";
import { Search, SlidersHorizontal, Grid, List, ChevronDown } from "lucide-react";
import { PRODUCTS, CATEGORIES, type Product } from "./data";
import { ProductCard } from "./ProductCard";

interface CatalogPageProps {
  wishlist: number[];
  onToggleWishlist: (id: number) => void;
  onAddCart: (p: Product) => void;
  onViewProduct: (p: Product) => void;
}

const fmt = (n: number) =>
  new Intl.NumberFormat("id-ID", { style: "currency", currency: "IDR", minimumFractionDigits: 0, notation: "compact" }).format(n);

export function CatalogPage({ wishlist, onToggleWishlist, onAddCart, onViewProduct }: CatalogPageProps) {
  const [activeCategory, setActiveCategory] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [sortBy, setSortBy] = useState("default");
  const [difficulty, setDifficulty] = useState("all");
  const [priceMax, setPriceMax] = useState(5000000);
  const [gridView, setGridView] = useState(true);
  const [showFilters, setShowFilters] = useState(true);

  const filtered = PRODUCTS
    .filter((p) => {
      const matchCat = activeCategory === "all" || p.category === activeCategory;
      const matchSearch = p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        p.latinName.toLowerCase().includes(searchQuery.toLowerCase());
      const matchDiff = difficulty === "all" || p.difficulty === difficulty;
      const matchPrice = p.price <= priceMax;
      return matchCat && matchSearch && matchDiff && matchPrice;
    })
    .sort((a, b) => {
      if (sortBy === "price-asc") return a.price - b.price;
      if (sortBy === "price-desc") return b.price - a.price;
      if (sortBy === "rating") return b.rating - a.rating;
      if (sortBy === "newest") return (b.isNew ? 1 : 0) - (a.isNew ? 1 : 0);
      return 0;
    });

  return (
    <div className="max-w-screen-xl mx-auto px-6 py-12">
      {/* Header */}
      <div className="mb-8">
        <p style={{ fontFamily: "'DM Mono', monospace", fontSize: "0.72rem", color: "var(--accent)", letterSpacing: "0.12em" }} className="mb-2">
          KOLEKSI LENGKAP
        </p>
        <h1 style={{ fontFamily: "'Playfair Display', serif", fontWeight: 800, color: "var(--foreground)", fontSize: "2.2rem" }}>
          Katalog Ikan Hias
        </h1>
      </div>

      {/* Search + Controls */}
      <div className="flex flex-col lg:flex-row gap-4 mb-8">
        <div className="flex-1 relative">
          <Search size={16} className="absolute left-4 top-1/2 -translate-y-1/2" style={{ color: "var(--muted-foreground)" }} />
          <input
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Cari nama ikan atau nama latin..."
            className="w-full pl-11 pr-4 py-3 rounded-xl text-sm outline-none"
            style={{
              background: "var(--card)",
              border: "1px solid rgba(0,200,232,0.15)",
              color: "var(--foreground)",
              fontFamily: "'DM Sans', sans-serif",
            }}
          />
        </div>
        <div className="flex gap-3">
          <div className="relative">
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="appearance-none pl-4 pr-9 py-3 rounded-xl text-sm outline-none cursor-pointer"
              style={{
                background: "var(--card)",
                border: "1px solid rgba(0,200,232,0.15)",
                color: "var(--foreground)",
                fontFamily: "'DM Sans', sans-serif",
              }}
            >
              <option value="default">Urutkan: Default</option>
              <option value="price-asc">Harga: Termurah</option>
              <option value="price-desc">Harga: Termahal</option>
              <option value="rating">Rating Tertinggi</option>
              <option value="newest">Terbaru</option>
            </select>
            <ChevronDown size={14} className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" style={{ color: "var(--muted-foreground)" }} />
          </div>
          <button
            onClick={() => setShowFilters(!showFilters)}
            className="flex items-center gap-2 px-4 py-3 rounded-xl text-sm transition-colors"
            style={{
              background: showFilters ? "rgba(0,200,232,0.15)" : "var(--card)",
              border: "1px solid rgba(0,200,232,0.15)",
              color: showFilters ? "var(--primary)" : "var(--muted-foreground)",
              fontFamily: "'DM Sans', sans-serif",
            }}
          >
            <SlidersHorizontal size={15} /> Filter
          </button>
          <div className="flex rounded-xl overflow-hidden" style={{ border: "1px solid rgba(0,200,232,0.15)" }}>
            {[
              { icon: Grid, val: true },
              { icon: List, val: false },
            ].map(({ icon: Icon, val }) => (
              <button
                key={String(val)}
                onClick={() => setGridView(val)}
                className="w-11 h-11 flex items-center justify-center transition-colors"
                style={{
                  background: gridView === val ? "rgba(0,200,232,0.15)" : "var(--card)",
                  color: gridView === val ? "var(--primary)" : "var(--muted-foreground)",
                }}
              >
                <Icon size={15} />
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="flex gap-8">
        {/* Sidebar Filters */}
        {showFilters && (
          <aside className="hidden lg:block flex-shrink-0" style={{ width: 240 }}>
            <div className="rounded-2xl p-5 sticky top-28" style={{ background: "var(--card)", border: "1px solid rgba(0,200,232,0.1)" }}>
              <p style={{ fontFamily: "'DM Sans', sans-serif", fontWeight: 700, color: "var(--foreground)", fontSize: "0.9rem", marginBottom: 16 }}>
                Kategori
              </p>
              <div className="flex flex-col gap-1 mb-6">
                {CATEGORIES.map((cat) => (
                  <button
                    key={cat.id}
                    onClick={() => setActiveCategory(cat.id)}
                    className="flex items-center justify-between w-full px-3 py-2.5 rounded-xl text-sm text-left transition-all"
                    style={{
                      background: activeCategory === cat.id ? "rgba(0,200,232,0.12)" : "transparent",
                      color: activeCategory === cat.id ? "var(--primary)" : "var(--muted-foreground)",
                      fontFamily: "'DM Sans', sans-serif",
                      fontWeight: activeCategory === cat.id ? 600 : 400,
                    }}
                  >
                    <span>{cat.icon} {cat.label}</span>
                    <span
                      className="text-xs px-1.5 py-0.5 rounded-md"
                      style={{ background: "rgba(0,200,232,0.1)", color: "var(--muted-foreground)", fontFamily: "'DM Mono', monospace" }}
                    >
                      {cat.count}
                    </span>
                  </button>
                ))}
              </div>

              <div className="h-px mb-5" style={{ background: "rgba(0,200,232,0.1)" }} />

              <p style={{ fontFamily: "'DM Sans', sans-serif", fontWeight: 700, color: "var(--foreground)", fontSize: "0.9rem", marginBottom: 12 }}>
                Tingkat Kesulitan
              </p>
              <div className="flex flex-col gap-1 mb-6">
                {[["all", "Semua"], ["Pemula", "Pemula"], ["Menengah", "Menengah"], ["Ahli", "Ahli"]].map(([val, label]) => (
                  <button
                    key={val}
                    onClick={() => setDifficulty(val)}
                    className="flex items-center gap-2 px-3 py-2 rounded-xl text-sm text-left transition-all"
                    style={{
                      background: difficulty === val ? "rgba(0,200,232,0.12)" : "transparent",
                      color: difficulty === val ? "var(--primary)" : "var(--muted-foreground)",
                      fontFamily: "'DM Sans', sans-serif",
                    }}
                  >
                    <div
                      className="w-2 h-2 rounded-full"
                      style={{
                        background: val === "Pemula" ? "#22c55e" : val === "Menengah" ? "#f59e0b" : val === "Ahli" ? "#e84545" : "var(--muted-foreground)",
                      }}
                    />
                    {label}
                  </button>
                ))}
              </div>

              <div className="h-px mb-5" style={{ background: "rgba(0,200,232,0.1)" }} />

              <p style={{ fontFamily: "'DM Sans', sans-serif", fontWeight: 700, color: "var(--foreground)", fontSize: "0.9rem", marginBottom: 8 }}>
                Harga Maks: {fmt(priceMax)}
              </p>
              <input
                type="range"
                min={8000}
                max={5000000}
                step={10000}
                value={priceMax}
                onChange={(e) => setPriceMax(Number(e.target.value))}
                className="w-full"
                style={{ accentColor: "var(--primary)" }}
              />
              <div className="flex justify-between mt-1">
                <span style={{ fontFamily: "'DM Mono', monospace", fontSize: "0.65rem", color: "var(--muted-foreground)" }}>Rp 8K</span>
                <span style={{ fontFamily: "'DM Mono', monospace", fontSize: "0.65rem", color: "var(--muted-foreground)" }}>Rp 5jt</span>
              </div>
            </div>
          </aside>
        )}

        {/* Product Grid */}
        <div className="flex-1">
          <p className="mb-5" style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "0.85rem", color: "var(--muted-foreground)" }}>
            Menampilkan <strong style={{ color: "var(--foreground)" }}>{filtered.length}</strong> ikan hias
          </p>
          <div className={`grid gap-5 ${gridView ? "grid-cols-2 lg:grid-cols-3 xl:grid-cols-4" : "grid-cols-1"}`}
            style={showFilters ? {} : { gridTemplateColumns: gridView ? "repeat(auto-fill, minmax(220px, 1fr))" : "1fr" }}
          >
            {filtered.length === 0 ? (
              <div className="col-span-full text-center py-20">
                <p style={{ fontFamily: "'Playfair Display', serif", color: "var(--muted-foreground)", fontSize: "1.2rem" }}>
                  Tidak ada ikan yang ditemukan 🐠
                </p>
                <p className="mt-2 text-sm" style={{ color: "var(--muted-foreground)", fontFamily: "'DM Sans', sans-serif" }}>
                  Coba ubah filter atau kata kunci pencarian
                </p>
              </div>
            ) : (
              filtered.map((product) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  wishlisted={wishlist.includes(product.id)}
                  onView={() => onViewProduct(product)}
                  onCart={() => onAddCart(product)}
                  onWishlist={() => onToggleWishlist(product.id)}
                />
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
