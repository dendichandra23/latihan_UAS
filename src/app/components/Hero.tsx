import { ArrowRight, Play, Shield, Truck, Award } from "lucide-react";

interface HeroProps {
  onShop: () => void;
}

export function Hero({ onShop }: HeroProps) {
  return (
    <section className="relative overflow-hidden" style={{ minHeight: "92vh" }}>
      {/* Background image with overlay */}
      <div className="absolute inset-0">
        <img
          src="https://images.unsplash.com/photo-1515555585025-54136276b6e3?w=1800&h=1100&fit=crop&auto=format"
          alt="Underwater coral reef with colorful fish"
          className="w-full h-full object-cover"
          style={{ objectPosition: "center 30%" }}
        />
        <div
          className="absolute inset-0"
          style={{
            background: "linear-gradient(105deg, rgba(4,16,31,0.95) 0%, rgba(4,16,31,0.75) 45%, rgba(4,16,31,0.3) 100%)",
          }}
        />
        {/* Animated glow */}
        <div
          className="absolute"
          style={{
            width: 600,
            height: 600,
            borderRadius: "50%",
            background: "radial-gradient(circle, rgba(0,200,232,0.08) 0%, transparent 70%)",
            top: "10%",
            left: "-5%",
            pointerEvents: "none",
          }}
        />
        <div
          className="absolute"
          style={{
            width: 400,
            height: 400,
            borderRadius: "50%",
            background: "radial-gradient(circle, rgba(0,229,192,0.06) 0%, transparent 70%)",
            bottom: "10%",
            right: "10%",
            pointerEvents: "none",
          }}
        />
      </div>

      <div className="relative max-w-screen-xl mx-auto px-6 flex items-center" style={{ minHeight: "92vh" }}>
        <div className="max-w-2xl">
          {/* Eyebrow */}
          <div
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full mb-8"
            style={{
              background: "rgba(0,200,232,0.1)",
              border: "1px solid rgba(0,200,232,0.25)",
            }}
          >
            <span style={{ width: 6, height: 6, borderRadius: "50%", background: "#00e5c0", display: "inline-block" }} />
            <span style={{ fontFamily: "'DM Mono', monospace", fontSize: "0.72rem", color: "#00e5c0", letterSpacing: "0.1em" }}>
              KOLEKSI PREMIUM IKAN HIAS INDONESIA
            </span>
          </div>

          {/* Headline */}
          <h1
            style={{
              fontFamily: "'Playfair Display', serif",
              fontWeight: 800,
              fontSize: "clamp(2.8rem, 5vw, 4.5rem)",
              lineHeight: 1.1,
              color: "#e8f4ff",
              marginBottom: "1.5rem",
            }}
          >
            Temukan
            <span style={{ display: "block", fontStyle: "italic", color: "var(--primary)" }}>
              Keindahan Bawah Laut
            </span>
            di Rumah Anda
          </h1>

          {/* Sub */}
          <p
            style={{
              fontFamily: "'DM Sans', sans-serif",
              fontSize: "1.05rem",
              color: "rgba(232,244,255,0.7)",
              lineHeight: 1.7,
              marginBottom: "2.5rem",
              maxWidth: 520,
            }}
          >
            Lebih dari <strong style={{ color: "var(--primary)" }}>500 spesies ikan hias</strong> premium — dari cupang halfmoon
            eksotis hingga arwana super red bersertifikat CITES. Dikirim langsung ke pintu Anda dengan garansi hidup.
          </p>

          {/* CTA */}
          <div className="flex flex-wrap items-center gap-4 mb-12">
            <button
              onClick={onShop}
              className="flex items-center gap-3 px-8 py-4 rounded-xl font-semibold transition-all hover:scale-105 hover:shadow-2xl"
              style={{
                background: "linear-gradient(135deg, #00c8e8, #00e5c0)",
                color: "#04101f",
                fontFamily: "'DM Sans', sans-serif",
                fontWeight: 700,
                fontSize: "1rem",
                boxShadow: "0 8px 32px rgba(0,200,232,0.3)",
              }}
            >
              Belanja Sekarang
              <ArrowRight size={18} />
            </button>
            <button
              className="flex items-center gap-3 px-6 py-4 rounded-xl transition-all hover:bg-white/8"
              style={{
                border: "1px solid rgba(232,244,255,0.2)",
                color: "var(--foreground)",
                fontFamily: "'DM Sans', sans-serif",
                fontWeight: 500,
                fontSize: "0.95rem",
              }}
            >
              <div
                className="w-9 h-9 rounded-full flex items-center justify-center"
                style={{ background: "rgba(0,200,232,0.15)", border: "1px solid rgba(0,200,232,0.3)" }}
              >
                <Play size={14} fill="currentColor" style={{ color: "var(--primary)" }} />
              </div>
              Lihat Koleksi Video
            </button>
          </div>

          {/* Trust badges */}
          <div className="flex flex-wrap gap-6">
            {[
              { icon: Shield, text: "Garansi Hidup 48 Jam" },
              { icon: Truck, text: "Packing Khusus Ikan" },
              { icon: Award, text: "Breeder Bersertifikat" },
            ].map(({ icon: Icon, text }) => (
              <div key={text} className="flex items-center gap-2">
                <Icon size={15} style={{ color: "var(--accent)" }} />
                <span style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "0.8rem", color: "rgba(232,244,255,0.6)" }}>
                  {text}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom wave shape */}
      <div className="absolute bottom-0 left-0 right-0" style={{ height: 80 }}>
        <svg viewBox="0 0 1440 80" preserveAspectRatio="none" className="w-full h-full">
          <path d="M0,40 C360,80 1080,0 1440,40 L1440,80 L0,80 Z" fill="#04101f" />
        </svg>
      </div>
    </section>
  );
}
