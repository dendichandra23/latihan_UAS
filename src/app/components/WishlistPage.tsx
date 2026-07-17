import { Heart, ShoppingCart, Trash2, ArrowRight } from "lucide-react";
import { PRODUCTS, type Product } from "./data";
import { ProductCard } from "./ProductCard";

interface WishlistPageProps {
  wishlist: number[];
  onToggleWishlist: (id: number) => void;
  onAddCart: (p: Product) => void;
  onViewProduct: (p: Product) => void;
  onShopAll: () => void;
}

const fmt = (n: number) =>
  new Intl.NumberFormat("id-ID", { style: "currency", currency: "IDR", minimumFractionDigits: 0 }).format(n);

export function WishlistPage({ wishlist, onToggleWishlist, onAddCart, onViewProduct, onShopAll }: WishlistPageProps) {
  const wishlisted = PRODUCTS.filter((p) => wishlist.includes(p.id));
  const suggestions = PRODUCTS.filter((p) => !wishlist.includes(p.id)).slice(0, 4);

  return (
    <div className="max-w-screen-xl mx-auto px-6 py-12">
      {/* Header */}
      <div className="flex items-center justify-between mb-10">
        <div>
          <p style={{ fontFamily: "'DM Mono', monospace", fontSize: "0.72rem", color: "var(--accent)", letterSpacing: "0.12em", marginBottom: 8 }}>
            DAFTAR KEINGINAN
          </p>
          <h1 style={{ fontFamily: "'Playfair Display', serif", fontWeight: 800, fontSize: "2rem", color: "var(--foreground)" }}>
            Wishlist Saya
          </h1>
        </div>
        {wishlisted.length > 0 && (
          <button
            onClick={() => wishlisted.forEach((p) => onAddCart(p))}
            className="flex items-center gap-2 px-6 py-3 rounded-xl font-semibold transition-all hover:opacity-90"
            style={{ background: "linear-gradient(135deg, #00c8e8, #00e5c0)", color: "#04101f", fontFamily: "'DM Sans', sans-serif", fontWeight: 700 }}
          >
            <ShoppingCart size={16} /> Tambah Semua ke Keranjang
          </button>
        )}
      </div>

      {wishlisted.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-24 gap-6">
          <div
            className="w-24 h-24 rounded-full flex items-center justify-center"
            style={{ background: "var(--secondary)" }}
          >
            <Heart size={40} style={{ color: "var(--muted-foreground)" }} />
          </div>
          <div className="text-center">
            <h2 className="mb-2" style={{ fontFamily: "'Playfair Display', serif", fontWeight: 700, fontSize: "1.5rem", color: "var(--foreground)" }}>
              Wishlist Masih Kosong
            </h2>
            <p style={{ fontFamily: "'DM Sans', sans-serif", color: "var(--muted-foreground)", maxWidth: 400 }}>
              Simpan ikan hias favoritmu di sini agar mudah ditemukan saat ingin membeli.
              Tekan ikon ❤ pada kartu produk untuk menambahkan.
            </p>
          </div>
          <button
            onClick={onShopAll}
            className="flex items-center gap-2 px-6 py-3 rounded-xl transition-all hover:opacity-90"
            style={{ background: "linear-gradient(135deg, #00c8e8, #00e5c0)", color: "#04101f", fontFamily: "'DM Sans', sans-serif", fontWeight: 700 }}
          >
            Jelajahi Koleksi <ArrowRight size={16} />
          </button>
        </div>
      ) : (
        <>
          <p className="mb-6" style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "0.85rem", color: "var(--muted-foreground)" }}>
            {wishlisted.length} ikan tersimpan
          </p>

          {/* Wishlist Table View */}
          <div className="rounded-2xl overflow-hidden mb-12" style={{ border: "1px solid rgba(0,200,232,0.1)" }}>
            <div
              className="grid gap-0"
              style={{ gridTemplateColumns: "1fr" }}
            >
              {wishlisted.map((product, idx) => {
                const discount = product.originalPrice
                  ? Math.round((1 - product.price / product.originalPrice) * 100)
                  : null;
                return (
                  <div
                    key={product.id}
                    className="flex items-center gap-5 p-5"
                    style={{
                      borderBottom: idx < wishlisted.length - 1 ? "1px solid rgba(0,200,232,0.08)" : "none",
                      background: "var(--card)",
                    }}
                  >
                    {/* Image */}
                    <div
                      className="w-20 h-20 rounded-xl overflow-hidden flex-shrink-0 cursor-pointer"
                      onClick={() => onViewProduct(product)}
                      style={{ background: "#071830" }}
                    >
                      <img src={product.image} alt={product.name} className="w-full h-full object-cover" />
                    </div>

                    {/* Info */}
                    <div className="flex-1 min-w-0 cursor-pointer" onClick={() => onViewProduct(product)}>
                      <p style={{ fontFamily: "'DM Sans', sans-serif", fontWeight: 700, color: "var(--foreground)", fontSize: "0.95rem" }}>
                        {product.name}
                      </p>
                      <p className="italic" style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "0.75rem", color: "var(--muted-foreground)" }}>
                        {product.latinName}
                      </p>
                      <div className="flex items-center gap-2 mt-1">
                        <span
                          className="px-2 py-0.5 rounded-md text-xs"
                          style={{ background: "rgba(0,200,232,0.1)", color: "var(--primary)", fontFamily: "'DM Mono', monospace" }}
                        >
                          {product.category}
                        </span>
                        <span style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "0.75rem", color: product.stock < 10 ? "#e84545" : "var(--muted-foreground)" }}>
                          {product.stock < 10 ? `⚠ Sisa ${product.stock}` : `Stok tersedia`}
                        </span>
                      </div>
                    </div>

                    {/* Price */}
                    <div className="text-right flex-shrink-0">
                      <p style={{ fontFamily: "'Playfair Display', serif", fontWeight: 700, color: "var(--primary)", fontSize: "1.05rem" }}>
                        {fmt(product.price)}
                      </p>
                      {discount && (
                        <div className="flex items-center gap-1 justify-end mt-0.5">
                          <span className="line-through text-xs" style={{ fontFamily: "'DM Sans', sans-serif", color: "var(--muted-foreground)" }}>
                            {fmt(product.originalPrice!)}
                          </span>
                          <span className="text-xs px-1.5 py-0.5 rounded" style={{ background: "#22c55e20", color: "#22c55e", fontFamily: "'DM Mono', monospace" }}>
                            -{discount}%
                          </span>
                        </div>
                      )}
                    </div>

                    {/* Actions */}
                    <div className="flex items-center gap-2 flex-shrink-0">
                      <button
                        onClick={() => onAddCart(product)}
                        className="flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold transition-all hover:opacity-90"
                        style={{ background: "linear-gradient(135deg, #00c8e8, #00e5c0)", color: "#04101f", fontFamily: "'DM Sans', sans-serif" }}
                      >
                        <ShoppingCart size={14} /> Keranjang
                      </button>
                      <button
                        onClick={() => onToggleWishlist(product.id)}
                        className="w-10 h-10 rounded-xl flex items-center justify-center transition-all hover:bg-red-500/10"
                        style={{ border: "1px solid rgba(232,69,69,0.3)" }}
                      >
                        <Trash2 size={15} style={{ color: "#e84545" }} />
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Suggestions */}
          <div>
            <h2 className="mb-6" style={{ fontFamily: "'Playfair Display', serif", fontWeight: 700, fontSize: "1.5rem", color: "var(--foreground)" }}>
              Anda Mungkin Juga Suka
            </h2>
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-5">
              {suggestions.map((product) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  wishlisted={false}
                  onView={() => onViewProduct(product)}
                  onCart={() => onAddCart(product)}
                  onWishlist={() => onToggleWishlist(product.id)}
                />
              ))}
            </div>
          </div>
        </>
      )}
    </div>
  );
}
