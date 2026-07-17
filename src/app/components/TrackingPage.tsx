import { useState } from "react";
import { Search, Package, Truck, CheckCircle, Clock, MapPin, Phone, AlertCircle } from "lucide-react";

const MOCK_ORDER = {
  id: "#AQS-2024-0841",
  date: "10 Juni 2024",
  courier: "J&T Express",
  awb: "JT2024061000841",
  estimasi: "12 Juni 2024",
  currentStatus: "Dalam Pengiriman",
  recipient: "Budi Santoso",
  address: "Jl. Aquarium No. 12, Kebayoran Baru, Jakarta Selatan 12345",
  phone: "+62 812-3456-7890",
  items: [
    { name: "Cupang Halfmoon Galaxy", qty: 1, image: "https://images.unsplash.com/photo-1534043464124-3be32fe000c9?w=80&h=80&fit=crop&auto=format" },
    { name: "Neon Tetra Cardinal", qty: 10, image: "https://images.unsplash.com/photo-1691387668414-8f142b0aa76c?w=80&h=80&fit=crop&auto=format" },
  ],
  timeline: [
    { time: "10 Jun · 14:23", status: "Pesanan Dikonfirmasi", desc: "Pembayaran berhasil diverifikasi", done: true, icon: CheckCircle },
    { time: "10 Jun · 15:45", status: "Karantina & Pemeriksaan", desc: "Ikan melalui pemeriksaan kesehatan oleh drh. Sari Lestari", done: true, icon: Package },
    { time: "11 Jun · 09:12", status: "Packing & Siap Kirim", desc: "Dikemas dalam oxygen bag + box styrofoam berinsulasi", done: true, icon: Package },
    { time: "11 Jun · 11:30", status: "Dijemput Kurir", desc: "J&T Express — Paket diterima di fasilitas kami", done: true, icon: Truck },
    { time: "12 Jun · 08:15", status: "Dalam Perjalanan", desc: "Paket dalam perjalanan ke Jakarta Selatan", done: true, icon: Truck },
    { time: "12 Jun · Estimasi", status: "Tiba di Tujuan", desc: "Estimasi tiba 12–14 Juni 2024", done: false, icon: CheckCircle },
  ],
};

export function TrackingPage() {
  const [query, setQuery] = useState("");
  const [searched, setSearched] = useState(false);
  const [found, setFound] = useState(false);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    setSearched(true);
    setFound(query.length > 3);
  };

  const order = MOCK_ORDER;

  return (
    <div className="max-w-screen-xl mx-auto px-6 py-16">
      {/* Header */}
      <div className="text-center mb-12">
        <p style={{ fontFamily: "'DM Mono', monospace", fontSize: "0.72rem", color: "var(--accent)", letterSpacing: "0.12em", marginBottom: 8 }}>
          LACAK PESANAN
        </p>
        <h1 style={{ fontFamily: "'Playfair Display', serif", fontWeight: 800, fontSize: "clamp(1.8rem, 4vw, 2.5rem)", color: "var(--foreground)", lineHeight: 1.2, marginBottom: 14 }}>
          Pantau Perjalanan Ikan Anda
        </h1>
        <p style={{ fontFamily: "'DM Sans', sans-serif", color: "var(--muted-foreground)", fontSize: "0.95rem" }}>
          Masukkan nomor pesanan atau nomor resi pengiriman
        </p>
      </div>

      {/* Search */}
      <div className="max-w-xl mx-auto mb-12">
        <form onSubmit={handleSearch} className="flex gap-3">
          <div className="flex-1 relative">
            <Search size={16} className="absolute left-4 top-1/2 -translate-y-1/2" style={{ color: "var(--muted-foreground)" }} />
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Contoh: #AQS-2024-0841 atau JT2024061000841"
              className="w-full pl-11 pr-4 py-4 rounded-xl outline-none text-sm"
              style={{ background: "var(--card)", border: "1px solid rgba(0,200,232,0.2)", color: "var(--foreground)", fontFamily: "'DM Sans', sans-serif" }}
            />
          </div>
          <button
            type="submit"
            className="px-6 py-4 rounded-xl font-bold transition-all hover:opacity-90"
            style={{ background: "linear-gradient(135deg, #00c8e8, #00e5c0)", color: "#04101f", fontFamily: "'DM Sans', sans-serif" }}
          >
            Lacak
          </button>
        </form>

        {searched && !found && (
          <div
            className="mt-4 flex items-start gap-3 p-4 rounded-xl"
            style={{ background: "rgba(232,69,69,0.08)", border: "1px solid rgba(232,69,69,0.2)" }}
          >
            <AlertCircle size={16} style={{ color: "#e84545", flexShrink: 0, marginTop: 2 }} />
            <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "0.85rem", color: "var(--muted-foreground)" }}>
              Nomor pesanan tidak ditemukan. Pastikan Anda memasukkan nomor dengan benar atau hubungi CS kami.
            </p>
          </div>
        )}
      </div>

      {/* Demo: show result by default */}
      <div className="grid lg:grid-cols-3 gap-8">
        {/* Timeline */}
        <div className="lg:col-span-2">
          <div className="rounded-2xl overflow-hidden" style={{ background: "var(--card)", border: "1px solid rgba(0,200,232,0.1)" }}>
            {/* Header */}
            <div className="p-6 pb-0" style={{ borderBottom: "1px solid rgba(0,200,232,0.08)" }}>
              <div className="flex items-center justify-between mb-4">
                <div>
                  <p style={{ fontFamily: "'DM Mono', monospace", fontWeight: 700, color: "var(--primary)", fontSize: "0.95rem" }}>
                    {order.id}
                  </p>
                  <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "0.78rem", color: "var(--muted-foreground)" }}>
                    {order.date} · {order.courier} · Resi: {order.awb}
                  </p>
                </div>
                <div
                  className="flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold"
                  style={{ background: "rgba(0,200,232,0.1)", color: "var(--primary)", fontFamily: "'DM Sans', sans-serif" }}
                >
                  <Truck size={12} /> {order.currentStatus}
                </div>
              </div>

              {/* Items preview */}
              <div className="flex gap-3 pb-5">
                {order.items.map((item) => (
                  <div key={item.name} className="flex items-center gap-2">
                    <img src={item.image} alt={item.name} className="w-10 h-10 rounded-lg object-cover" />
                    <div>
                      <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "0.75rem", fontWeight: 600, color: "var(--foreground)" }}>{item.name}</p>
                      <p style={{ fontFamily: "'DM Mono', monospace", fontSize: "0.65rem", color: "var(--muted-foreground)" }}>x{item.qty}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Timeline */}
            <div className="p-6">
              <h3 className="mb-6" style={{ fontFamily: "'DM Sans', sans-serif", fontWeight: 700, color: "var(--foreground)" }}>
                Riwayat Pengiriman
              </h3>
              <div className="flex flex-col gap-0">
                {order.timeline.map((step, i) => {
                  const Icon = step.icon;
                  return (
                    <div key={i} className="flex gap-5">
                      <div className="flex flex-col items-center">
                        <div
                          className="w-9 h-9 rounded-full flex items-center justify-center flex-shrink-0 z-10"
                          style={{
                            background: step.done ? "linear-gradient(135deg, #00c8e8, #00e5c0)" : "var(--secondary)",
                            border: step.done ? "none" : "2px solid rgba(0,200,232,0.2)",
                          }}
                        >
                          <Icon size={15} style={{ color: step.done ? "#04101f" : "var(--muted-foreground)" }} />
                        </div>
                        {i < order.timeline.length - 1 && (
                          <div
                            className="w-0.5 flex-1 mt-1 mb-1"
                            style={{ background: step.done ? "rgba(0,200,232,0.3)" : "rgba(0,200,232,0.1)", minHeight: 36 }}
                          />
                        )}
                      </div>
                      <div className="pb-6 flex-1">
                        <div className="flex items-start justify-between">
                          <div>
                            <p style={{ fontFamily: "'DM Sans', sans-serif", fontWeight: step.done ? 700 : 400, color: step.done ? "var(--foreground)" : "var(--muted-foreground)", fontSize: "0.9rem" }}>
                              {step.status}
                            </p>
                            <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "0.78rem", color: "var(--muted-foreground)", marginTop: 3, lineHeight: 1.5 }}>
                              {step.desc}
                            </p>
                          </div>
                          <span style={{ fontFamily: "'DM Mono', monospace", fontSize: "0.65rem", color: "var(--muted-foreground)", flexShrink: 0, marginLeft: 12, marginTop: 2 }}>
                            {step.time}
                          </span>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>

        {/* Info Panel */}
        <div className="flex flex-col gap-5">
          {/* Delivery Info */}
          <div className="rounded-2xl p-6" style={{ background: "var(--card)", border: "1px solid rgba(0,200,232,0.1)" }}>
            <h3 className="mb-4" style={{ fontFamily: "'DM Sans', sans-serif", fontWeight: 700, color: "var(--foreground)" }}>
              Info Pengiriman
            </h3>
            {[
              { icon: Truck, label: "Kurir", val: order.courier },
              { icon: Package, label: "No. Resi", val: order.awb },
              { icon: Clock, label: "Estimasi Tiba", val: order.estimasi },
            ].map(({ icon: Icon, label, val }) => (
              <div key={label} className="flex items-center gap-3 py-2.5" style={{ borderBottom: "1px solid rgba(0,200,232,0.06)" }}>
                <Icon size={14} style={{ color: "var(--primary)", flexShrink: 0 }} />
                <div className="flex-1">
                  <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "0.72rem", color: "var(--muted-foreground)" }}>{label}</p>
                  <p style={{ fontFamily: "'DM Mono', monospace", fontSize: "0.8rem", color: "var(--foreground)", fontWeight: 600 }}>{val}</p>
                </div>
              </div>
            ))}
          </div>

          {/* Recipient */}
          <div className="rounded-2xl p-6" style={{ background: "var(--card)", border: "1px solid rgba(0,200,232,0.1)" }}>
            <h3 className="mb-4" style={{ fontFamily: "'DM Sans', sans-serif", fontWeight: 700, color: "var(--foreground)" }}>
              Tujuan Pengiriman
            </h3>
            <div className="flex flex-col gap-3">
              <div className="flex items-start gap-2">
                <MapPin size={14} className="mt-0.5 flex-shrink-0" style={{ color: "var(--accent)" }} />
                <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "0.82rem", color: "var(--muted-foreground)", lineHeight: 1.6 }}>
                  <strong style={{ color: "var(--foreground)" }}>{order.recipient}</strong><br />
                  {order.address}
                </p>
              </div>
              <div className="flex items-center gap-2">
                <Phone size={14} style={{ color: "var(--accent)", flexShrink: 0 }} />
                <p style={{ fontFamily: "'DM Mono', monospace", fontSize: "0.78rem", color: "var(--muted-foreground)" }}>{order.phone}</p>
              </div>
            </div>
          </div>

          {/* Guarantee Reminder */}
          <div
            className="rounded-2xl p-5"
            style={{ background: "rgba(0,229,192,0.06)", border: "1px solid rgba(0,229,192,0.2)" }}
          >
            <div className="flex items-start gap-3">
              <CheckCircle size={18} style={{ color: "var(--accent)", flexShrink: 0, marginTop: 2 }} />
              <div>
                <p style={{ fontFamily: "'DM Sans', sans-serif", fontWeight: 700, color: "var(--foreground)", fontSize: "0.85rem", marginBottom: 4 }}>
                  Garansi Hidup 48 Jam
                </p>
                <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "0.75rem", color: "var(--muted-foreground)", lineHeight: 1.6 }}>
                  Jika ada ikan yang tidak sehat atau mati dalam 48 jam setelah diterima, hubungi kami dengan foto/video. Penggantian gratis tanpa pertanyaan!
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
