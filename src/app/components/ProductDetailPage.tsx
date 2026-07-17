import { useState } from "react";
import { ArrowLeft, Star, Heart, ShoppingCart, Shield, Truck, Package, Fish, Thermometer, Droplets, Clock, Award, Plus, Minus, ChevronRight } from "lucide-react";
import type { Product } from "./data";
import { PRODUCTS } from "./data";
import { ProductCard } from "./ProductCard";

interface ProductDetailProps {
  product: Product;
  wishlist: number[];
  onBack: () => void;
  onAddCart: (p: Product, qty: number) => void;
  onToggleWishlist: (id: number) => void;
  onViewProduct: (p: Product) => void;
}

const fmt = (n: number) =>
  new Intl.NumberFormat("id-ID", { style: "currency", currency: "IDR", minimumFractionDigits: 0 }).format(n);

export function ProductDetailPage({ product, wishlist, onBack, onAddCart, onToggleWishlist, onViewProduct }: ProductDetailProps) {
  const [qty, setQty] = useState(1);
  const [activeTab, setActiveTab] = useState("deskripsi");
  const isWished = wishlist.includes(product.id);
  const related = PRODUCTS.filter((p) => p.category === product.category && p.id !== product.id).slice(0, 4);
  const discount = product.originalPrice ? Math.round((1 - product.price / product.originalPrice) * 100) : null;

  return (
    <div className="max-w-screen-xl mx-auto px-6 py-10">
      {/* Breadcrumb */}
      <div className="flex items-center gap-2 mb-8">
        <button onClick={onBack} className="flex items-center gap-1.5 transition-colors hover:text-primary" style={{ color: "var(--muted-foreground)", fontFamily: "'DM Sans', sans-serif", fontSize: "0.85rem" }}>
          <ArrowLeft size={14} /> Kembali
        </button>
        <ChevronRight size={12} style={{ color: "var(--muted-foreground)" }} />
        <span style={{ color: "var(--muted-foreground)", fontFamily: "'DM Sans', sans-serif", fontSize: "0.85rem" }}>{product.category}</span>
        <ChevronRight size={12} style={{ color: "var(--muted-foreground)" }} />
        <span style={{ color: "var(--foreground)", fontFamily: "'DM Sans', sans-serif", fontSize: "0.85rem", fontWeight: 600 }}>{product.name}</span>
      </div>

      <div className="grid lg:grid-cols-2 gap-14 mb-16">
        {/* Image */}
        <div>
          <div className="rounded-3xl overflow-hidden relative" style={{ aspectRatio: "1", background: "#071830" }}>
            <img
              src={product.image}
              alt={product.name}
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0" style={{ background: "linear-gradient(to top, rgba(4,16,31,0.4) 0%, transparent 50%)" }} />
            {product.badge && (
              <div
                className="absolute top-5 left-5 px-3 py-1.5 rounded-full text-sm font-bold"
                style={{ background: "rgba(0,200,232,0.9)", color: "#04101f", fontFamily: "'DM Sans', sans-serif" }}
              >
                {product.badge}
              </div>
            )}
            {discount && (
              <div
                className="absolute top-5 right-5 px-3 py-1.5 rounded-full text-sm font-bold"
                style={{ background: "#22c55e", color: "white", fontFamily: "'DM Sans', sans-serif" }}
              >
                -{discount}% OFF
              </div>
            )}
          </div>

          {/* Certifications */}
          <div className="mt-5 grid grid-cols-3 gap-3">
            {[
              { icon: Shield, label: "Garansi Hidup", sub: "48 Jam" },
              { icon: Truck, label: "Live Delivery", sub: "Seluruh Indonesia" },
              { icon: Award, label: "Breeder", sub: "Bersertifikat" },
            ].map(({ icon: Icon, label, sub }) => (
              <div key={label} className="rounded-xl p-3 text-center" style={{ background: "var(--card)", border: "1px solid rgba(0,200,232,0.1)" }}>
                <Icon size={18} className="mx-auto mb-1.5" style={{ color: "var(--accent)" }} />
                <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "0.72rem", fontWeight: 700, color: "var(--foreground)" }}>{label}</p>
                <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "0.65rem", color: "var(--muted-foreground)" }}>{sub}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Details */}
        <div>
          <div className="mb-2">
            <span
              className="inline-block px-3 py-1 rounded-full text-xs mb-3"
              style={{ background: "rgba(0,200,232,0.1)", color: "var(--primary)", fontFamily: "'DM Mono', monospace" }}
            >
              {product.category}
            </span>
          </div>
          <h1
            style={{ fontFamily: "'Playfair Display', serif", fontWeight: 800, fontSize: "2.2rem", color: "var(--foreground)", lineHeight: 1.2, marginBottom: 4 }}
          >
            {product.name}
          </h1>
          <p style={{ fontFamily: "'DM Sans', sans-serif", fontStyle: "italic", color: "var(--muted-foreground)", fontSize: "0.9rem", marginBottom: 16 }}>
            {product.latinName}
          </p>

          {/* Rating */}
          <div className="flex items-center gap-4 mb-6 pb-6" style={{ borderBottom: "1px solid rgba(0,200,232,0.1)" }}>
            <div className="flex items-center gap-1.5">
              {[...Array(5)].map((_, i) => (
                <Star key={i} size={16} fill={i < Math.floor(product.rating) ? "#f59e0b" : "none"} stroke="#f59e0b" />
              ))}
              <span style={{ fontFamily: "'DM Mono', monospace", fontWeight: 600, color: "var(--foreground)", marginLeft: 4 }}>{product.rating}</span>
            </div>
            <span style={{ color: "var(--muted-foreground)", fontFamily: "'DM Sans', sans-serif", fontSize: "0.85rem" }}>
              {product.reviews} ulasan pembeli
            </span>
            <span
              className="ml-auto px-3 py-1 rounded-full text-xs"
              style={{
                background: product.stock > 10 ? "rgba(34,197,94,0.15)" : "rgba(232,69,69,0.15)",
                color: product.stock > 10 ? "#22c55e" : "#e84545",
                fontFamily: "'DM Sans', sans-serif",
                fontWeight: 600,
              }}
            >
              {product.stock > 10 ? `Tersedia` : `Sisa ${product.stock} ekor`}
            </span>
          </div>

          {/* Price */}
          <div className="mb-6">
            <div className="flex items-end gap-3">
              <span style={{ fontFamily: "'Playfair Display', serif", fontWeight: 700, fontSize: "2rem", color: "var(--primary)" }}>
                {fmt(product.price)}
              </span>
              {product.originalPrice && (
                <span className="line-through mb-1" style={{ fontFamily: "'DM Sans', sans-serif", color: "var(--muted-foreground)" }}>
                  {fmt(product.originalPrice)}
                </span>
              )}
            </div>
            <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "0.78rem", color: "var(--muted-foreground)" }}>
              Harga per ekor · Termasuk packing aman & obat perjalanan
            </p>
          </div>

          {/* Specs Grid */}
          <div className="grid grid-cols-2 gap-2 mb-6">
            {[
              { icon: Fish, label: "Ukuran", val: product.size },
              { icon: Thermometer, label: "Suhu Air", val: product.temp },
              { icon: Droplets, label: "pH Air", val: product.pH },
              { icon: Clock, label: "Umur Hidup", val: product.lifespan },
            ].map(({ icon: Icon, label, val }) => (
              <div key={label} className="flex items-center gap-3 p-3 rounded-xl" style={{ background: "var(--secondary)" }}>
                <div className="w-8 h-8 rounded-lg flex items-center justify-center" style={{ background: "rgba(0,200,232,0.15)" }}>
                  <Icon size={15} style={{ color: "var(--primary)" }} />
                </div>
                <div>
                  <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "0.68rem", color: "var(--muted-foreground)" }}>{label}</p>
                  <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "0.82rem", fontWeight: 600, color: "var(--foreground)" }}>{val}</p>
                </div>
              </div>
            ))}
          </div>

          {/* Difficulty */}
          <div className="flex items-center gap-3 p-3 rounded-xl mb-6" style={{ background: "var(--secondary)" }}>
            <div
              className="w-3 h-3 rounded-full"
              style={{
                background: product.difficulty === "Pemula" ? "#22c55e" : product.difficulty === "Menengah" ? "#f59e0b" : "#e84545",
              }}
            />
            <span style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "0.85rem", color: "var(--foreground)" }}>
              Tingkat Perawatan: <strong>{product.difficulty}</strong>
            </span>
          </div>

          {/* Qty + Cart */}
          <div className="flex items-center gap-4 mb-4">
            <div className="flex items-center rounded-xl overflow-hidden" style={{ border: "1px solid rgba(0,200,232,0.2)" }}>
              <button
                onClick={() => setQty(Math.max(1, qty - 1))}
                className="w-11 h-11 flex items-center justify-center transition-colors hover:bg-white/5"
                style={{ color: "var(--foreground)" }}
              >
                <Minus size={16} />
              </button>
              <span className="w-12 text-center" style={{ fontFamily: "'DM Mono', monospace", fontWeight: 700, color: "var(--foreground)" }}>{qty}</span>
              <button
                onClick={() => setQty(Math.min(product.stock, qty + 1))}
                className="w-11 h-11 flex items-center justify-center transition-colors hover:bg-white/5"
                style={{ color: "var(--foreground)" }}
              >
                <Plus size={16} />
              </button>
            </div>
            <button
              onClick={() => onAddCart(product, qty)}
              className="flex-1 flex items-center justify-center gap-2 py-3 rounded-xl font-bold transition-all hover:opacity-90"
              style={{ background: "linear-gradient(135deg, #00c8e8, #00e5c0)", color: "#04101f", fontFamily: "'DM Sans', sans-serif", fontWeight: 700 }}
            >
              <ShoppingCart size={18} /> Tambah ke Keranjang
            </button>
            <button
              onClick={() => onToggleWishlist(product.id)}
              className="w-12 h-12 rounded-xl flex items-center justify-center transition-all"
              style={{
                background: isWished ? "rgba(232,69,69,0.2)" : "var(--secondary)",
                border: `1px solid ${isWished ? "#e84545" : "rgba(0,200,232,0.2)"}`,
              }}
            >
              <Heart size={18} fill={isWished ? "#e84545" : "none"} stroke={isWished ? "#e84545" : "var(--muted-foreground)"} />
            </button>
          </div>

          <button
            onClick={() => onAddCart(product, qty)}
            className="w-full py-3.5 rounded-xl transition-all hover:opacity-90"
            style={{ border: "1px solid rgba(0,200,232,0.3)", color: "var(--primary)", fontFamily: "'DM Sans', sans-serif", fontWeight: 600 }}
          >
            Beli Langsung
          </button>
        </div>
      </div>

      {/* Tabs */}
      <div className="mb-4 flex gap-2" style={{ borderBottom: "1px solid rgba(0,200,232,0.1)" }}>
        {[["deskripsi", "Deskripsi"], ["perawatan", "Panduan Perawatan"], ["ulasan", "Ulasan"]].map(([val, label]) => (
          <button
            key={val}
            onClick={() => setActiveTab(val)}
            className="px-5 py-3 text-sm transition-all relative"
            style={{
              fontFamily: "'DM Sans', sans-serif",
              fontWeight: activeTab === val ? 700 : 400,
              color: activeTab === val ? "var(--primary)" : "var(--muted-foreground)",
              borderBottom: activeTab === val ? "2px solid var(--primary)" : "2px solid transparent",
              marginBottom: -1,
            }}
          >
            {label}
          </button>
        ))}
      </div>
      <div className="py-6 mb-16 max-w-2xl" style={{ fontFamily: "'DM Sans', sans-serif", color: "var(--muted-foreground)", lineHeight: 1.8 }}>
        {activeTab === "deskripsi" && <p>{product.longDescription}</p>}
        {activeTab === "perawatan" && (
          <ul className="flex flex-col gap-3">
            {[
              `Gunakan akuarium minimal 20L untuk ${product.difficulty === "Pemula" ? "1–2" : "1"} ekor`,
              `Jaga suhu air di ${product.temp} menggunakan heater termostat`,
              `pH air ideal ${product.pH} — ukur setiap 2 hari sekali`,
              "Lakukan pergantian air 25–30% setiap minggu",
              "Beri makan 2x sehari sesuai ukuran mulut ikan",
              "Pastikan filtrasi air berjalan optimal 24 jam",
            ].map((tip) => (
              <li key={tip} className="flex items-start gap-2">
                <span style={{ color: "var(--accent)", marginTop: 3 }}>✦</span> {tip}
              </li>
            ))}
          </ul>
        )}
        {activeTab === "ulasan" && (
          <p style={{ color: "var(--muted-foreground)" }}>
            {product.reviews} ulasan dengan rating rata-rata {product.rating}/5 ⭐ — ulasan tersedia setelah login.
          </p>
        )}
      </div>

      {/* Related */}
      {related.length > 0 && (
        <div>
          <h2 className="mb-6" style={{ fontFamily: "'Playfair Display', serif", fontWeight: 700, fontSize: "1.6rem", color: "var(--foreground)" }}>
            Mungkin Anda Suka
          </h2>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-5">
            {related.map((p) => (
              <ProductCard
                key={p.id}
                product={p}
                wishlisted={wishlist.includes(p.id)}
                onView={() => onViewProduct(p)}
                onCart={() => onAddCart(p, 1)}
                onWishlist={() => onToggleWishlist(p.id)}
              />
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
