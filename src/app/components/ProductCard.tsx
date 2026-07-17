import { Star, ShoppingCart, Heart, Eye, Zap } from "lucide-react";
import type { Product } from "./data";

interface ProductCardProps {
  product: Product;
  wishlisted: boolean;
  onView: () => void;
  onCart: () => void;
  onWishlist: () => void;
}

const fmt = (n: number) =>
  new Intl.NumberFormat("id-ID", { style: "currency", currency: "IDR", minimumFractionDigits: 0 }).format(n);

const BADGE_COLORS: Record<string, { bg: string; color: string }> = {
  "Best Seller": { bg: "#ff6b35", color: "#fff" },
  Premium: { bg: "#9b59b6", color: "#fff" },
  Langka: { bg: "#e84545", color: "#fff" },
  Eksklusif: { bg: "#00c8e8", color: "#04101f" },
  Laut: { bg: "#00b4d8", color: "#fff" },
  "Edisi Terbatas": { bg: "#f59e0b", color: "#04101f" },
};

export function ProductCard({ product, wishlisted, onView, onCart, onWishlist }: ProductCardProps) {
  const discount = product.originalPrice
    ? Math.round((1 - product.price / product.originalPrice) * 100)
    : null;
  const badgeStyle = product.badge ? BADGE_COLORS[product.badge] : null;

  return (
    <div
      className="group relative rounded-2xl overflow-hidden cursor-pointer transition-all duration-300"
      style={{
        background: "var(--card)",
        border: "1px solid rgba(0,200,232,0.1)",
      }}
    >
      {/* Image */}
      <div className="relative overflow-hidden" style={{ height: 220, background: "#071830" }}>
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
          onClick={onView}
        />
        {/* Overlay on hover */}
        <div
          className="absolute inset-0 flex items-center justify-center gap-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
          style={{ background: "rgba(4,16,31,0.55)" }}
        >
          <button
            onClick={onView}
            className="w-10 h-10 rounded-full flex items-center justify-center transition-transform hover:scale-110"
            style={{ background: "white" }}
          >
            <Eye size={16} style={{ color: "#04101f" }} />
          </button>
          <button
            onClick={(e) => { e.stopPropagation(); onCart(); }}
            className="flex items-center gap-2 px-4 h-10 rounded-full text-sm font-semibold transition-transform hover:scale-105"
            style={{ background: "linear-gradient(135deg, #00c8e8, #00e5c0)", color: "#04101f", fontFamily: "'DM Sans', sans-serif", fontWeight: 700 }}
          >
            <ShoppingCart size={14} /> Tambah
          </button>
        </div>

        {/* Badges */}
        <div className="absolute top-3 left-3 flex flex-col gap-1.5">
          {badgeStyle && product.badge && (
            <span
              className="px-2.5 py-1 rounded-full text-xs font-bold"
              style={{ ...badgeStyle, fontFamily: "'DM Sans', sans-serif" }}
            >
              {product.badge}
            </span>
          )}
          {product.isNew && (
            <span
              className="px-2.5 py-1 rounded-full text-xs font-bold flex items-center gap-1"
              style={{ background: "#00e5c0", color: "#04101f", fontFamily: "'DM Sans', sans-serif" }}
            >
              <Zap size={10} /> Baru
            </span>
          )}
          {discount && (
            <span
              className="px-2.5 py-1 rounded-full text-xs font-bold"
              style={{ background: "#22c55e", color: "#fff", fontFamily: "'DM Sans', sans-serif" }}
            >
              -{discount}%
            </span>
          )}
        </div>

        {/* Wishlist */}
        <button
          onClick={(e) => { e.stopPropagation(); onWishlist(); }}
          className="absolute top-3 right-3 w-8 h-8 rounded-full flex items-center justify-center transition-all hover:scale-110"
          style={{
            background: wishlisted ? "rgba(232,69,69,0.9)" : "rgba(4,16,31,0.7)",
            border: "1px solid rgba(255,255,255,0.15)",
          }}
        >
          <Heart
            size={14}
            fill={wishlisted ? "white" : "none"}
            stroke="white"
          />
        </button>

        {/* Stock warning */}
        {product.stock <= 5 && (
          <div
            className="absolute bottom-3 left-3 px-2.5 py-1 rounded-full text-xs"
            style={{ background: "rgba(232,69,69,0.9)", color: "white", fontFamily: "'DM Sans', sans-serif", fontWeight: 600 }}
          >
            Sisa {product.stock} ekor
          </div>
        )}
      </div>

      {/* Info */}
      <div className="p-4" onClick={onView}>
        <div className="flex items-start justify-between mb-1.5">
          <div>
            <p
              className="leading-snug mb-0.5"
              style={{ fontFamily: "'DM Sans', sans-serif", fontWeight: 700, color: "var(--foreground)", fontSize: "0.92rem" }}
            >
              {product.name}
            </p>
            <p
              className="italic"
              style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "0.72rem", color: "var(--muted-foreground)" }}
            >
              {product.latinName}
            </p>
          </div>
          <span
            className="px-2 py-0.5 rounded-md text-xs flex-shrink-0 ml-2"
            style={{ background: "rgba(0,200,232,0.1)", color: "var(--primary)", fontFamily: "'DM Mono', monospace", fontSize: "0.68rem" }}
          >
            {product.category}
          </span>
        </div>

        {/* Rating */}
        <div className="flex items-center gap-2 mb-3">
          <div className="flex items-center gap-0.5">
            {[...Array(5)].map((_, i) => (
              <Star
                key={i}
                size={12}
                fill={i < Math.floor(product.rating) ? "#f59e0b" : "none"}
                stroke="#f59e0b"
              />
            ))}
          </div>
          <span style={{ fontFamily: "'DM Mono', monospace", fontSize: "0.72rem", color: "var(--muted-foreground)" }}>
            {product.rating} ({product.reviews})
          </span>
        </div>

        {/* Price */}
        <div className="flex items-center justify-between">
          <div>
            <p style={{ fontFamily: "'Playfair Display', serif", fontWeight: 700, color: "var(--primary)", fontSize: "1.05rem" }}>
              {fmt(product.price)}
            </p>
            {product.originalPrice && (
              <p className="line-through text-xs" style={{ color: "var(--muted-foreground)", fontFamily: "'DM Sans', sans-serif" }}>
                {fmt(product.originalPrice)}
              </p>
            )}
          </div>
          <button
            onClick={(e) => { e.stopPropagation(); onCart(); }}
            className="w-9 h-9 rounded-xl flex items-center justify-center transition-all hover:scale-110"
            style={{ background: "linear-gradient(135deg, #00c8e8, #00e5c0)" }}
          >
            <ShoppingCart size={15} style={{ color: "#04101f" }} />
          </button>
        </div>
      </div>
    </div>
  );
}
