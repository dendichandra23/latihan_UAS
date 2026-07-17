import { useState } from "react";
import { Phone, Mail, MapPin, MessageCircle, Send, ChevronDown, ChevronUp, Clock, Instagram, Youtube } from "lucide-react";

const FAQS = [
  { q: "Bagaimana cara memastikan ikan sampai hidup?", a: "Setiap pesanan dikemas dalam oxygen bag dengan anti-stress formula, dimasukkan ke box styrofoam berinsulasi. Kami memberikan garansi hidup 48 jam — jika ada ikan yang mati dalam 48 jam setelah diterima, kami ganti gratis dengan foto/video bukti." },
  { q: "Berapa lama waktu pengiriman ke daerah saya?", a: "Pengiriman ke Jawa & Bali: 1–2 hari kerja. Kalimantan & Sulawesi: 2–3 hari kerja. Papua & NTT/NTB: 3–5 hari kerja. Khusus Jabodetabek tersedia layanan same-day delivery." },
  { q: "Apakah AquaStore menerima custom order?", a: "Ya! Untuk ikan premium seperti arwana, koi grade A+, atau discus dengan spesifikasi tertentu, Anda bisa menghubungi tim kami via WhatsApp. Proses custom order biasanya membutuhkan 1–3 minggu tergantung ketersediaan." },
  { q: "Bagaimana cara klaim garansi hidup?", a: "Hubungi customer service kami dalam 48 jam setelah ikan diterima. Sertakan foto/video ikan yang mati, bukti pembelian, dan foto kondisi packing. Tim kami akan memproses penggantian dalam 1x24 jam." },
  { q: "Apakah bisa bayar di tempat (COD)?", a: "COD tersedia untuk area Jabodetabek dengan layanan same-day delivery. Untuk pengiriman luar kota, pembayaran dilakukan di muka via transfer bank, e-wallet, atau kartu kredit." },
  { q: "Apakah ikan yang dijual sudah makan?", a: "Ya, semua ikan kami sudah terbiasa dengan pakan buatan (pellet/flake) dan dalam kondisi aktif makan. Kami juga menyertakan sampel pakan yang biasa diberikan selama di fasilitas kami." },
  { q: "Bisakah saya kunjungi fasilitas AquaStore?", a: "Fasilitas breeding & showroom kami di Bogor dapat dikunjungi dengan janji temu. Hubungi kami untuk mengatur jadwal kunjungan. Kunjungan tersedia Senin–Sabtu pukul 09.00–16.00 WIB." },
  { q: "Apakah tersedia program loyalitas atau membership?", a: "Ya! Program AquaMember memberikan akses ke promo eksklusif, diskon ulang tahun, dan konsultasi gratis dengan dokter hewan kami. Daftarkan diri melalui halaman profil Anda." },
];

export function ContactPage() {
  const [openFaq, setOpenFaq] = useState<number | null>(null);
  const [form, setForm] = useState({ name: "", email: "", phone: "", subject: "", message: "" });
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSent(true);
    setTimeout(() => setSent(false), 4000);
  };

  return (
    <div>
      {/* Hero */}
      <div
        className="py-20 text-center relative overflow-hidden"
        style={{ background: "linear-gradient(135deg, #021428, #071830)" }}
      >
        <div
          className="absolute inset-0 pointer-events-none"
          style={{ background: "radial-gradient(ellipse at 50% 0%, rgba(0,229,192,0.07) 0%, transparent 60%)" }}
        />
        <div className="relative">
          <div
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full mb-6"
            style={{ background: "rgba(0,229,192,0.1)", border: "1px solid rgba(0,229,192,0.2)" }}
          >
            <MessageCircle size={14} style={{ color: "var(--accent)" }} />
            <span style={{ fontFamily: "'DM Mono', monospace", fontSize: "0.72rem", color: "var(--accent)", letterSpacing: "0.1em" }}>
              HUBUNGI KAMI
            </span>
          </div>
          <h1 style={{ fontFamily: "'Playfair Display', serif", fontWeight: 800, fontSize: "clamp(2rem, 5vw, 3rem)", color: "var(--foreground)", lineHeight: 1.2, marginBottom: 14 }}>
            Ada Pertanyaan?{" "}
            <span style={{ fontStyle: "italic", color: "var(--primary)" }}>Kami Siap Membantu</span>
          </h1>
          <p style={{ fontFamily: "'DM Sans', sans-serif", color: "var(--muted-foreground)", fontSize: "1rem" }}>
            Tim ahli kami siap 7 hari seminggu untuk menjawab semua pertanyaan Anda
          </p>
        </div>
      </div>

      <div className="max-w-screen-xl mx-auto px-6 py-16">
        {/* Contact Cards */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-16">
          {[
            {
              icon: MessageCircle,
              title: "Live Chat",
              val: "Chat Sekarang",
              sub: "Respons rata-rata < 2 menit",
              color: "#00e5c0",
              action: true,
            },
            {
              icon: Phone,
              title: "WhatsApp",
              val: "0812-AQUA-STORE",
              sub: "Setiap hari 07.00–22.00 WIB",
              color: "#22c55e",
              action: false,
            },
            {
              icon: Mail,
              title: "Email",
              val: "halo@aquastore.id",
              sub: "Balas dalam 1x24 jam",
              color: "#00c8e8",
              action: false,
            },
            {
              icon: MapPin,
              title: "Showroom",
              val: "Jl. Aquarium Raya 88",
              sub: "Bogor · Buka Senin–Sabtu",
              color: "#f59e0b",
              action: false,
            },
          ].map(({ icon: Icon, title, val, sub, color, action }) => (
            <div
              key={title}
              className="rounded-2xl p-6 cursor-pointer group transition-all hover:scale-105"
              style={{ background: "var(--card)", border: `1px solid ${color}25` }}
            >
              <div
                className="w-12 h-12 rounded-xl flex items-center justify-center mb-4"
                style={{ background: `${color}15` }}
              >
                <Icon size={22} style={{ color }} />
              </div>
              <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "0.78rem", color: "var(--muted-foreground)", marginBottom: 4 }}>{title}</p>
              <p style={{ fontFamily: "'DM Sans', sans-serif", fontWeight: 700, color: action ? color : "var(--foreground)", fontSize: "0.92rem" }}>{val}</p>
              <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "0.72rem", color: "var(--muted-foreground)", marginTop: 4 }}>{sub}</p>
            </div>
          ))}
        </div>

        {/* Form + Info Grid */}
        <div className="grid lg:grid-cols-5 gap-10 mb-20">
          {/* Contact Form */}
          <div className="lg:col-span-3">
            <p style={{ fontFamily: "'DM Mono', monospace", fontSize: "0.72rem", color: "var(--accent)", letterSpacing: "0.12em", marginBottom: 12 }}>KIRIM PESAN</p>
            <h2 className="mb-6" style={{ fontFamily: "'Playfair Display', serif", fontWeight: 800, fontSize: "1.8rem", color: "var(--foreground)" }}>
              Ceritakan Kebutuhan Anda
            </h2>
            {sent ? (
              <div
                className="rounded-2xl p-10 text-center"
                style={{ background: "rgba(0,229,192,0.06)", border: "1px solid rgba(0,229,192,0.2)" }}
              >
                <div className="text-4xl mb-4">🐠</div>
                <h3 className="mb-2" style={{ fontFamily: "'Playfair Display', serif", fontWeight: 700, fontSize: "1.3rem", color: "var(--foreground)" }}>
                  Pesan Terkirim!
                </h3>
                <p style={{ fontFamily: "'DM Sans', sans-serif", color: "var(--muted-foreground)" }}>
                  Tim kami akan membalas dalam 1x24 jam. Terima kasih!
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="flex flex-col gap-4">
                <div className="grid sm:grid-cols-2 gap-4">
                  {[
                    { key: "name", label: "Nama Lengkap", placeholder: "Budi Santoso" },
                    { key: "email", label: "Email", placeholder: "budi@email.com" },
                    { key: "phone", label: "Nomor WhatsApp", placeholder: "0812-XXXX-XXXX" },
                  ].map((f) => (
                    <div key={f.key} className={f.key === "name" ? "sm:col-span-2" : ""}>
                      <label style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "0.8rem", fontWeight: 600, color: "var(--foreground)", display: "block", marginBottom: 6 }}>
                        {f.label}
                      </label>
                      <input
                        placeholder={f.placeholder}
                        value={form[f.key as keyof typeof form]}
                        onChange={(e) => setForm({ ...form, [f.key]: e.target.value })}
                        className="w-full px-4 py-3 rounded-xl outline-none text-sm transition-colors"
                        style={{ background: "var(--secondary)", border: "1px solid rgba(0,200,232,0.15)", color: "var(--foreground)", fontFamily: "'DM Sans', sans-serif" }}
                      />
                    </div>
                  ))}
                </div>
                <div>
                  <label style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "0.8rem", fontWeight: 600, color: "var(--foreground)", display: "block", marginBottom: 6 }}>
                    Topik
                  </label>
                  <select
                    value={form.subject}
                    onChange={(e) => setForm({ ...form, subject: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl outline-none text-sm appearance-none"
                    style={{ background: "var(--secondary)", border: "1px solid rgba(0,200,232,0.15)", color: form.subject ? "var(--foreground)" : "var(--muted-foreground)", fontFamily: "'DM Sans', sans-serif" }}
                  >
                    <option value="">Pilih topik pertanyaan...</option>
                    <option>Pemesanan & Pembayaran</option>
                    <option>Status Pengiriman</option>
                    <option>Klaim Garansi Hidup</option>
                    <option>Konsultasi Perawatan Ikan</option>
                    <option>Custom Order</option>
                    <option>Kemitraan & Wholesale</option>
                    <option>Lainnya</option>
                  </select>
                </div>
                <div>
                  <label style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "0.8rem", fontWeight: 600, color: "var(--foreground)", display: "block", marginBottom: 6 }}>
                    Pesan
                  </label>
                  <textarea
                    rows={5}
                    placeholder="Ceritakan pertanyaan atau kebutuhan Anda..."
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl outline-none text-sm resize-none"
                    style={{ background: "var(--secondary)", border: "1px solid rgba(0,200,232,0.15)", color: "var(--foreground)", fontFamily: "'DM Sans', sans-serif" }}
                  />
                </div>
                <button
                  type="submit"
                  className="flex items-center justify-center gap-2 py-4 rounded-xl font-bold transition-all hover:opacity-90"
                  style={{ background: "linear-gradient(135deg, #00c8e8, #00e5c0)", color: "#04101f", fontFamily: "'DM Sans', sans-serif", fontWeight: 700 }}
                >
                  <Send size={16} /> Kirim Pesan
                </button>
              </form>
            )}
          </div>

          {/* Side Info */}
          <div className="lg:col-span-2 flex flex-col gap-5">
            <div className="rounded-2xl p-6" style={{ background: "var(--card)", border: "1px solid rgba(0,200,232,0.1)" }}>
              <div className="flex items-center gap-2 mb-4">
                <Clock size={16} style={{ color: "var(--primary)" }} />
                <h3 style={{ fontFamily: "'DM Sans', sans-serif", fontWeight: 700, color: "var(--foreground)" }}>Jam Operasional</h3>
              </div>
              {[
                { day: "Senin – Jumat", time: "08.00 – 22.00 WIB" },
                { day: "Sabtu", time: "09.00 – 21.00 WIB" },
                { day: "Minggu & Hari Raya", time: "10.00 – 18.00 WIB" },
              ].map((h) => (
                <div key={h.day} className="flex justify-between py-2.5" style={{ borderBottom: "1px solid rgba(0,200,232,0.07)" }}>
                  <span style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "0.82rem", color: "var(--muted-foreground)" }}>{h.day}</span>
                  <span style={{ fontFamily: "'DM Mono', monospace", fontSize: "0.78rem", color: "var(--primary)", fontWeight: 600 }}>{h.time}</span>
                </div>
              ))}
            </div>

            <div className="rounded-2xl p-6" style={{ background: "var(--card)", border: "1px solid rgba(0,200,232,0.1)" }}>
              <h3 className="mb-4" style={{ fontFamily: "'DM Sans', sans-serif", fontWeight: 700, color: "var(--foreground)" }}>Ikuti Kami</h3>
              <div className="flex flex-col gap-3">
                {[
                  { icon: Instagram, label: "@aquastore.id", sub: "280K Followers", color: "#e84545" },
                  { icon: Youtube, label: "AquaStore Indonesia", sub: "95K Subscribers", color: "#ff6b35" },
                ].map(({ icon: Icon, label, sub, color }) => (
                  <div key={label} className="flex items-center gap-3 p-3 rounded-xl" style={{ background: "var(--secondary)" }}>
                    <div className="w-9 h-9 rounded-lg flex items-center justify-center" style={{ background: `${color}20` }}>
                      <Icon size={16} style={{ color }} />
                    </div>
                    <div>
                      <p style={{ fontFamily: "'DM Sans', sans-serif", fontWeight: 600, color: "var(--foreground)", fontSize: "0.85rem" }}>{label}</p>
                      <p style={{ fontFamily: "'DM Mono', monospace", fontSize: "0.65rem", color: "var(--muted-foreground)" }}>{sub}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Showroom Map Placeholder */}
            <div
              className="rounded-2xl overflow-hidden"
              style={{ height: 180, background: "var(--secondary)", border: "1px solid rgba(0,200,232,0.1)", display: "flex", alignItems: "center", justifyContent: "center", flexDirection: "column", gap: 8 }}
            >
              <MapPin size={28} style={{ color: "var(--primary)" }} />
              <p style={{ fontFamily: "'DM Sans', sans-serif", fontWeight: 600, color: "var(--foreground)", fontSize: "0.85rem" }}>
                Showroom Bogor
              </p>
              <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "0.75rem", color: "var(--muted-foreground)", textAlign: "center", paddingInline: 20 }}>
                Jl. Aquarium Raya No. 88, Bogor Utara, Jawa Barat 16152
              </p>
            </div>
          </div>
        </div>

        {/* FAQ */}
        <section>
          <div className="text-center mb-10">
            <p style={{ fontFamily: "'DM Mono', monospace", fontSize: "0.72rem", color: "var(--accent)", letterSpacing: "0.12em", marginBottom: 8 }}>FAQ</p>
            <h2 style={{ fontFamily: "'Playfair Display', serif", fontWeight: 800, fontSize: "2rem", color: "var(--foreground)" }}>
              Pertanyaan Umum
            </h2>
          </div>
          <div className="max-w-3xl mx-auto flex flex-col gap-3">
            {FAQS.map((faq, i) => (
              <div
                key={i}
                className="rounded-2xl overflow-hidden"
                style={{ background: "var(--card)", border: `1px solid ${openFaq === i ? "rgba(0,200,232,0.3)" : "rgba(0,200,232,0.1)"}` }}
              >
                <button
                  onClick={() => setOpenFaq(openFaq === i ? null : i)}
                  className="w-full flex items-start gap-4 p-5 text-left"
                >
                  <span
                    className="w-6 h-6 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5"
                    style={{ background: openFaq === i ? "rgba(0,200,232,0.2)" : "var(--secondary)", color: "var(--primary)" }}
                  >
                    {openFaq === i ? <ChevronUp size={13} /> : <ChevronDown size={13} />}
                  </span>
                  <span style={{ fontFamily: "'DM Sans', sans-serif", fontWeight: openFaq === i ? 700 : 500, color: openFaq === i ? "var(--primary)" : "var(--foreground)", flex: 1, fontSize: "0.92rem" }}>
                    {faq.q}
                  </span>
                </button>
                {openFaq === i && (
                  <div className="px-5 pb-5 pl-15" style={{ paddingLeft: "3.25rem" }}>
                    <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "0.875rem", color: "var(--muted-foreground)", lineHeight: 1.7 }}>
                      {faq.a}
                    </p>
                  </div>
                )}
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
