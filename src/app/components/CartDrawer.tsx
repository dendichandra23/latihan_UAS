import { X, Plus, Minus, ShoppingCart, ArrowRight, Trash2 } from "lucide-react";
import type { CartItem } from "../App";

interface CartDrawerProps {
  open: boolean;
  items: CartItem[];
  onClose: () => void;
  onUpdateQty: (id: number, delta: number) => void;
  onCheckout: () => void;
}

const fmt = (n: number) =>
  new Intl.NumberFormat("id-ID", { style: "currency", currency: "IDR", minimumFractionDigits: 0 }).format(n);

export function CartDrawer({ open, items, onClose, onUpdateQty, onCheckout }: CartDrawerProps) {
  const total = items.reduce((s, i) => s + i.price * i.qty, 0);
  const count = items.reduce((s, i) => s + i.qty, 0);

  return (
    <>
      {/* Backdrop */}
      <div
        className="fixed inset-0 z-50 transition-opacity duration-300"
        style={{
          background: "rgba(4,16,31,0.7)",
          backdropFilter: "blur(4px)",
          opacity: open ? 1 : 0,
          pointerEvents: open ? "auto" : "none",
        }}
        onClick={onClose}
      />

      {/* Drawer */}
      <div
        className="fixed right-0 top-0 bottom-0 z-50 flex flex-col transition-transform duration-300"
        style={{
          width: "min(480px, 95vw)",
          background: "#071830",
          borderLeft: "1px solid rgba(0,200,232,0.15)",
          transform: open ? "translateX(0)" : "translateX(100%)",
          boxShadow: "-24px 0 60px rgba(0,0,0,0.5)",
        }}
      >
        {/* Header */}
        <div className="flex items-center justify-between p-6" style={{ borderBottom: "1px solid rgba(0,200,232,0.1)" }}>
          <div className="flex items-center gap-3">
            <ShoppingCart size={20} style={{ color: "var(--primary)" }} />
            <span style={{ fontFamily: "'Playfair Display', serif", fontWeight: 700, fontSize: "1.2rem", color: "var(--foreground)" }}>
              Keranjang
            </span>
            {count > 0 && (
              <span
                className="px-2 py-0.5 rounded-full text-xs"
                style={{ background: "rgba(0,200,232,0.15)", color: "var(--primary)", fontFamily: "'DM Mono', monospace" }}
              >
                {count} item
              </span>
            )}
          </div>
          <button
            onClick={onClose}
            className="w-8 h-8 rounded-lg flex items-center justify-center hover:bg-white/8 transition-colors"
            style={{ color: "var(--muted-foreground)" }}
          >
            <X size={18} />
          </button>
        </div>

        {/* Items */}
        <div className="flex-1 overflow-y-auto p-6">
          {items.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-full gap-4">
              <div className="w-20 h-20 rounded-full flex items-center justify-center" style={{ background: "var(--secondary)" }}>
                <ShoppingCart size={32} style={{ color: "var(--muted-foreground)" }} />
              </div>
              <p style={{ fontFamily: "'Playfair Display', serif", color: "var(--muted-foreground)", fontSize: "1.1rem" }}>
                Keranjang masih kosong
              </p>
              <p className="text-center text-sm" style={{ color: "var(--muted-foreground)", fontFamily: "'DM Sans', sans-serif" }}>
                Tambahkan ikan hias favoritmu dan mulai perjalanan aquarium impianmu
              </p>
              <button
                onClick={onClose}
                className="px-6 py-3 rounded-xl text-sm font-semibold transition-all hover:opacity-90"
                style={{ background: "linear-gradient(135deg, #00c8e8, #00e5c0)", color: "#04101f", fontFamily: "'DM Sans', sans-serif" }}
              >
                Jelajahi Koleksi
              </button>
            </div>
          ) : (
            <div className="flex flex-col gap-4">
              {items.map((item) => (
                <div
                  key={item.id}
                  className="flex gap-4 p-4 rounded-2xl"
                  style={{ background: "rgba(0,200,232,0.04)", border: "1px solid rgba(0,200,232,0.08)" }}
                >
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-20 h-20 rounded-xl object-cover flex-shrink-0"
                    style={{ background: "#04101f" }}
                  />
                  <div className="flex-1 min-w-0">
                    <p
                      className="truncate mb-0.5"
                      style={{ fontFamily: "'DM Sans', sans-serif", fontWeight: 700, color: "var(--foreground)", fontSize: "0.9rem" }}
                    >
                      {item.name}
                    </p>
                    <p
                      className="italic mb-2"
                      style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "0.72rem", color: "var(--muted-foreground)" }}
                    >
                      {item.latinName}
                    </p>
                    <p style={{ fontFamily: "'Playfair Display', serif", fontWeight: 700, color: "var(--primary)", fontSize: "0.95rem" }}>
                      {fmt(item.price)}
                    </p>
                    <div className="flex items-center justify-between mt-2">
                      <div
                        className="flex items-center rounded-lg overflow-hidden"
                        style={{ border: "1px solid rgba(0,200,232,0.15)" }}
                      >
                        <button
                          onClick={() => onUpdateQty(item.id, -1)}
                          className="w-8 h-8 flex items-center justify-center hover:bg-white/5 transition-colors"
                          style={{ color: "var(--muted-foreground)" }}
                        >
                          <Minus size={12} />
                        </button>
                        <span
                          className="w-8 text-center"
                          style={{ fontFamily: "'DM Mono', monospace", fontSize: "0.85rem", color: "var(--foreground)" }}
                        >
                          {item.qty}
                        </span>
                        <button
                          onClick={() => onUpdateQty(item.id, 1)}
                          className="w-8 h-8 flex items-center justify-center hover:bg-white/5 transition-colors"
                          style={{ color: "var(--muted-foreground)" }}
                        >
                          <Plus size={12} />
                        </button>
                      </div>
                      <div className="flex items-center gap-2">
                        <p style={{ fontFamily: "'DM Mono', monospace", fontSize: "0.8rem", color: "var(--muted-foreground)" }}>
                          {fmt(item.price * item.qty)}
                        </p>
                        <button
                          onClick={() => onUpdateQty(item.id, -item.qty)}
                          className="w-7 h-7 rounded-lg flex items-center justify-center hover:bg-red-500/10 transition-colors"
                        >
                          <Trash2 size={13} style={{ color: "#e84545" }} />
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Footer */}
        {items.length > 0 && (
          <div className="p-6" style={{ borderTop: "1px solid rgba(0,200,232,0.1)" }}>
            <div className="flex flex-col gap-2 mb-5">
              <div className="flex justify-between text-sm">
                <span style={{ fontFamily: "'DM Sans', sans-serif", color: "var(--muted-foreground)" }}>Subtotal</span>
                <span style={{ fontFamily: "'DM Mono', monospace", color: "var(--foreground)" }}>{fmt(total)}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span style={{ fontFamily: "'DM Sans', sans-serif", color: "var(--muted-foreground)" }}>Ongkos Kirim</span>
                <span style={{ fontFamily: "'DM Sans', sans-serif", color: "#22c55e", fontWeight: 600 }}>
                  {total >= 500000 ? "GRATIS" : fmt(35000)}
                </span>
              </div>
              <div className="flex justify-between text-sm">
                <span style={{ fontFamily: "'DM Sans', sans-serif", color: "var(--muted-foreground)" }}>Packing Aman</span>
                <span style={{ fontFamily: "'DM Mono', monospace", color: "var(--foreground)" }}>{fmt(20000)}</span>
              </div>
              <div className="h-px mt-2" style={{ background: "rgba(0,200,232,0.1)" }} />
              <div className="flex justify-between">
                <span style={{ fontFamily: "'DM Sans', sans-serif", fontWeight: 700, color: "var(--foreground)" }}>Total</span>
                <span style={{ fontFamily: "'Playfair Display', serif", fontWeight: 700, color: "var(--primary)", fontSize: "1.1rem" }}>
                  {fmt(total + 20000 + (total >= 500000 ? 0 : 35000))}
                </span>
              </div>
            </div>
            {total < 500000 && (
              <p className="text-xs mb-4 text-center" style={{ fontFamily: "'DM Sans', sans-serif", color: "var(--accent)" }}>
                Tambah {fmt(500000 - total)} lagi untuk gratis ongkir! 🐠
              </p>
            )}
            <button
              onClick={onCheckout}
              className="w-full flex items-center justify-center gap-2 py-4 rounded-xl font-bold transition-all hover:opacity-90"
              style={{ background: "linear-gradient(135deg, #00c8e8, #00e5c0)", color: "#04101f", fontFamily: "'DM Sans', sans-serif", fontSize: "1rem" }}
            >
              Lanjut ke Checkout <ArrowRight size={18} />
            </button>
          </div>
        )}
      </div>
    </>
  );
}
