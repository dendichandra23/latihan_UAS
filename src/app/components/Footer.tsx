import { Fish, MapPin, Phone, Mail, Instagram, Youtube, Facebook } from "lucide-react";

export function Footer() {
  return (
    <footer style={{ background: "#021428", borderTop: "1px solid rgba(0,200,232,0.1)" }}>
      <div className="max-w-screen-xl mx-auto px-6 py-16">
        <div className="grid grid-cols-2 lg:grid-cols-5 gap-10 mb-14">
          {/* Brand */}
          <div className="col-span-2">
            <div className="flex items-center gap-3 mb-5">
              <div className="w-10 h-10 rounded-xl flex items-center justify-center" style={{ background: "linear-gradient(135deg, #00c8e8, #00e5c0)" }}>
                <Fish size={20} style={{ color: "#04101f" }} />
              </div>
              <div>
                <div style={{ fontFamily: "'Playfair Display', serif", fontWeight: 700, color: "var(--foreground)", fontSize: "1.2rem", lineHeight: 1 }}>
                  AquaStore
                </div>
                <div style={{ fontFamily: "'DM Mono', monospace", fontSize: "0.55rem", color: "var(--muted-foreground)", letterSpacing: "0.12em" }}>
                  PREMIUM ORNAMENTAL FISH
                </div>
              </div>
            </div>
            <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "0.85rem", color: "var(--muted-foreground)", lineHeight: 1.7, maxWidth: 280, marginBottom: 20 }}>
              Platform e-commerce ikan hias premium terpercaya di Indonesia sejak 2012. Menghubungkan breeder terbaik dengan aquarist di seluruh nusantara.
            </p>
            <div className="flex gap-3">
              {[
                { icon: Instagram, label: "Instagram" },
                { icon: Youtube, label: "YouTube" },
                { icon: Facebook, label: "Facebook" },
              ].map(({ icon: Icon, label }) => (
                <button
                  key={label}
                  className="w-9 h-9 rounded-xl flex items-center justify-center transition-all hover:bg-primary/20"
                  style={{ border: "1px solid rgba(0,200,232,0.15)", color: "var(--muted-foreground)" }}
                  aria-label={label}
                >
                  <Icon size={15} />
                </button>
              ))}
            </div>
          </div>

          {/* Links */}
          {[
            {
              title: "Koleksi",
              links: ["Ikan Cupang", "Ikan Koi", "Arwana", "Discus", "Tetra & Rasbora", "Ikan Laut"],
            },
            {
              title: "Layanan",
              links: ["Panduan Perawatan", "Konsultasi Gratis", "Program Loyalty", "Live Chat 24/7", "Pengiriman Ekspres"],
            },
            {
              title: "Perusahaan",
              links: ["Tentang Kami", "Blog Aquarium", "Karir", "Press Kit", "Kebijakan Privasi"],
            },
          ].map((col) => (
            <div key={col.title}>
              <p style={{ fontFamily: "'DM Sans', sans-serif", fontWeight: 700, color: "var(--foreground)", fontSize: "0.88rem", marginBottom: 16 }}>
                {col.title}
              </p>
              <div className="flex flex-col gap-2.5">
                {col.links.map((link) => (
                  <button
                    key={link}
                    className="text-left text-sm transition-colors hover:text-primary"
                    style={{ fontFamily: "'DM Sans', sans-serif", color: "var(--muted-foreground)" }}
                  >
                    {link}
                  </button>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Contact band */}
        <div
          className="rounded-2xl p-6 mb-10 grid sm:grid-cols-3 gap-6"
          style={{ background: "rgba(0,200,232,0.04)", border: "1px solid rgba(0,200,232,0.1)" }}
        >
          {[
            { icon: MapPin, title: "Lokasi", val: "Jl. Aquarium Raya No. 88, Jakarta Selatan 12345" },
            { icon: Phone, title: "Telepon", val: "(021) 5550-AQUA · WA: 0812-AQUA-STORE" },
            { icon: Mail, title: "Email", val: "halo@aquastore.id · support@aquastore.id" },
          ].map(({ icon: Icon, title, val }) => (
            <div key={title} className="flex items-start gap-3">
              <Icon size={16} className="mt-0.5 flex-shrink-0" style={{ color: "var(--accent)" }} />
              <div>
                <p style={{ fontFamily: "'DM Sans', sans-serif", fontWeight: 700, fontSize: "0.8rem", color: "var(--foreground)", marginBottom: 2 }}>
                  {title}
                </p>
                <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "0.78rem", color: "var(--muted-foreground)" }}>{val}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "0.78rem", color: "var(--muted-foreground)" }}>
            © 2024 AquaStore Indonesia. Hak cipta dilindungi undang-undang.
          </p>
          <div className="flex items-center gap-4">
            {["Visa", "Mastercard", "GoPay", "OVO", "QRIS", "BCA"].map((pm) => (
              <span
                key={pm}
                className="px-2.5 py-1 rounded text-xs"
                style={{ background: "rgba(0,200,232,0.08)", color: "var(--muted-foreground)", fontFamily: "'DM Mono', monospace" }}
              >
                {pm}
              </span>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
