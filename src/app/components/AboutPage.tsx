import { Award, Fish, Users, MapPin, Heart, ChevronRight, Star } from "lucide-react";

const TEAM = [
  {
    name: "Hendra Gunawan",
    role: "Founder & CEO",
    bio: "Aquarist berpengalaman 20 tahun. Mendirikan AquaStore pada 2012 berangkat dari passion terhadap ikan hias Indonesia.",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&h=200&fit=crop&auto=format",
    specialty: "Arwana & Koi",
  },
  {
    name: "Drh. Sari Lestari",
    role: "Kepala Dokter Hewan Akuatik",
    bio: "Dokter hewan spesialis akuatik lulusan IPB. Memastikan setiap ikan dalam kondisi kesehatan optimal sebelum pengiriman.",
    avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200&h=200&fit=crop&auto=format",
    specialty: "Kesehatan & Karantina",
  },
  {
    name: "Bambang Supriyadi",
    role: "Head of Breeding",
    bio: "Breeder profesional dengan pengalaman 25 tahun. Memimpin program pengembangbiakan eksklusif cupang dan koi premium.",
    avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=200&h=200&fit=crop&auto=format",
    specialty: "Breeding & Genetik",
  },
  {
    name: "Rini Wahyuni",
    role: "Aquascape & Design",
    bio: "Desainer aquascape bersertifikat internasional. Bertanggung jawab atas konten visual dan panduan setup akuarium.",
    avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=200&h=200&fit=crop&auto=format",
    specialty: "Aquascape & Planted Tank",
  },
];

const MILESTONES = [
  { year: "2012", event: "AquaStore berdiri sebagai toko online pertama ikan hias premium di Jakarta" },
  { year: "2015", event: "Ekspansi ke seluruh Jawa dan Bali — 10.000 pelanggan pertama dicapai" },
  { year: "2017", event: "Membuka fasilitas breeding & karantina seluas 3.000 m² di Bogor" },
  { year: "2019", event: "Menjadi distributor resmi ikan koi bersertifikat dari Niigata, Jepang" },
  { year: "2021", event: "Peluncuran layanan konsultasi aquarium premium dan program membership" },
  { year: "2023", event: "Melayani 28.000+ pelanggan aktif di 340+ kota seluruh Indonesia" },
  { year: "2024", event: "Peluncuran platform digital baru dengan fitur AI fish health checker" },
];

const PARTNERS = [
  { name: "Niigata Koi Farm", country: "Jepang 🇯🇵", desc: "Breeder koi terpercaya sejak 1958" },
  { name: "Aquarium Berlin", country: "Jerman 🇩🇪", desc: "Kolaborasi riset & konservasi" },
  { name: "Bangkok Fish Market", country: "Thailand 🇹🇭", desc: "Impor guppy & tetra fancy" },
  { name: "BKIPM Indonesia", country: "Indonesia 🇮🇩", desc: "Karantina & sertifikasi resmi" },
];

const CERTS = [
  { name: "CITES Permit", desc: "Izin perdagangan internasional spesies dilindungi" },
  { name: "ISO 9001:2015", desc: "Sistem manajemen mutu berstandar internasional" },
  { name: "SNI Perikanan", desc: "Standar Nasional Indonesia produk perikanan" },
  { name: "BKIPM Verified", desc: "Terverifikasi Badan Karantina Ikan & Mutu KP" },
];

export function AboutPage() {
  return (
    <div>
      {/* Hero */}
      <div className="relative overflow-hidden" style={{ minHeight: 500 }}>
        <img
          src="https://images.unsplash.com/photo-1758691737138-7b9b1884b1db?w=1600&h=600&fit=crop&auto=format"
          alt="AquaStore team"
          className="w-full h-full object-cover absolute inset-0"
        />
        <div
          className="absolute inset-0"
          style={{ background: "linear-gradient(135deg, rgba(4,16,31,0.95) 0%, rgba(4,16,31,0.7) 60%, rgba(4,16,31,0.4) 100%)" }}
        />
        <div className="relative max-w-screen-xl mx-auto px-6 py-24">
          <div
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full mb-6"
            style={{ background: "rgba(0,200,232,0.1)", border: "1px solid rgba(0,200,232,0.2)" }}
          >
            <Heart size={14} style={{ color: "var(--accent)" }} />
            <span style={{ fontFamily: "'DM Mono', monospace", fontSize: "0.72rem", color: "var(--accent)", letterSpacing: "0.1em" }}>
              TENTANG AQUASTORE
            </span>
          </div>
          <h1
            style={{ fontFamily: "'Playfair Display', serif", fontWeight: 800, fontSize: "clamp(2rem, 5vw, 3.5rem)", color: "var(--foreground)", lineHeight: 1.15, maxWidth: 700, marginBottom: 20 }}
          >
            Passion untuk Ikan Hias,{" "}
            <span style={{ fontStyle: "italic", color: "var(--primary)" }}>Dedikasi untuk Anda</span>
          </h1>
          <p
            style={{ fontFamily: "'DM Sans', sans-serif", color: "rgba(232,244,255,0.75)", fontSize: "1rem", lineHeight: 1.7, maxWidth: 580 }}
          >
            Sejak 2012, AquaStore telah menjadi jembatan antara keindahan dunia bawah laut
            dengan rumah-rumah di seluruh Indonesia. Kami bukan sekadar toko ikan — kami adalah
            komunitas aquarist yang bersemangat.
          </p>
        </div>
      </div>

      <div className="max-w-screen-xl mx-auto px-6">
        {/* Story Section */}
        <section className="py-20 grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <p style={{ fontFamily: "'DM Mono', monospace", fontSize: "0.72rem", color: "var(--accent)", letterSpacing: "0.12em", marginBottom: 12 }}>
              KISAH KAMI
            </p>
            <h2 style={{ fontFamily: "'Playfair Display', serif", fontWeight: 800, fontSize: "2rem", color: "var(--foreground)", lineHeight: 1.2, marginBottom: 20 }}>
              Berawal dari Sebuah{" "}
              <span style={{ fontStyle: "italic", color: "var(--primary)" }}>Kolam Kecil</span>
            </h2>
            <div style={{ fontFamily: "'DM Sans', sans-serif", color: "var(--muted-foreground)", lineHeight: 1.85, fontSize: "0.95rem" }} className="flex flex-col gap-4">
              <p>
                Hendra Gunawan memulai segalanya dari kolam kecil di belakang rumahnya di Bogor tahun 2010.
                Dua tahun kemudian, ia mendirikan AquaStore dengan modal awal 5 juta rupiah dan sebuah laptop tua.
              </p>
              <p>
                Hari ini, AquaStore melayani lebih dari <strong style={{ color: "var(--foreground)" }}>28.000 pelanggan aktif</strong> dari
                Sabang sampai Merauke, dengan tim lebih dari 45 orang yang berdedikasi pada satu visi: menghadirkan
                ikan hias terbaik dunia ke setiap sudut Indonesia.
              </p>
              <p>
                Setiap ikan yang kami jual melewati proses seleksi ketat, karantina 7 hari, dan pemeriksaan dokter
                hewan sebelum tiba di tangan Anda. Karena kami percaya: kualitas bukan pilihan, itu standar kami.
              </p>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div className="rounded-2xl overflow-hidden" style={{ aspectRatio: "3/4" }}>
              <img
                src="https://images.unsplash.com/photo-1572358270968-e8716b8e8a98?w=400&h=600&fit=crop&auto=format"
                alt="Aquarium facility"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="flex flex-col gap-4 pt-8">
              <div className="rounded-2xl overflow-hidden flex-1">
                <img
                  src="https://images.unsplash.com/photo-1617994520675-765ddcc8f257?w=400&h=300&fit=crop&auto=format"
                  alt="Discus fish"
                  className="w-full h-full object-cover"
                />
              </div>
              <div
                className="rounded-2xl p-5 text-center"
                style={{ background: "linear-gradient(135deg, #00c8e8, #00e5c0)" }}
              >
                <div style={{ fontFamily: "'Playfair Display', serif", fontWeight: 800, fontSize: "2rem", color: "#04101f" }}>12+</div>
                <div style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "0.8rem", color: "#04101f", opacity: 0.8 }}>Tahun Pengalaman</div>
              </div>
            </div>
          </div>
        </section>

        {/* Values */}
        <section className="py-16 border-t border-b" style={{ borderColor: "rgba(0,200,232,0.1)" }}>
          <div className="text-center mb-12">
            <p style={{ fontFamily: "'DM Mono', monospace", fontSize: "0.72rem", color: "var(--accent)", letterSpacing: "0.12em", marginBottom: 8 }}>NILAI KAMI</p>
            <h2 style={{ fontFamily: "'Playfair Display', serif", fontWeight: 800, fontSize: "2rem", color: "var(--foreground)" }}>
              Yang Membuat Kami Berbeda
            </h2>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { icon: "🔬", title: "Kualitas Ilmiah", desc: "Setiap ikan melalui uji kesehatan dan karantina ketat oleh dokter hewan bersertifikat." },
              { icon: "🤝", title: "Kejujuran", desc: "Kami jujur tentang kondisi ikan, ketersediaan stok, dan estimasi pengiriman." },
              { icon: "♻️", title: "Berkelanjutan", desc: "Hanya bermitra dengan breeder legal dan mendukung konservasi spesies dilindungi." },
              { icon: "💡", title: "Edukasi", desc: "Kami percaya aquarist yang teredukasi adalah kunci ekosistem ikan hias yang sehat." },
            ].map((v) => (
              <div
                key={v.title}
                className="p-6 rounded-2xl text-center"
                style={{ background: "var(--card)", border: "1px solid rgba(0,200,232,0.1)" }}
              >
                <div className="text-3xl mb-4">{v.icon}</div>
                <h3 className="mb-2" style={{ fontFamily: "'DM Sans', sans-serif", fontWeight: 700, color: "var(--foreground)" }}>{v.title}</h3>
                <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "0.82rem", color: "var(--muted-foreground)", lineHeight: 1.6 }}>{v.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Team */}
        <section className="py-20">
          <div className="text-center mb-12">
            <p style={{ fontFamily: "'DM Mono', monospace", fontSize: "0.72rem", color: "var(--accent)", letterSpacing: "0.12em", marginBottom: 8 }}>TIM KAMI</p>
            <h2 style={{ fontFamily: "'Playfair Display', serif", fontWeight: 800, fontSize: "2rem", color: "var(--foreground)" }}>
              Para Ahli di Balik AquaStore
            </h2>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {TEAM.map((member) => (
              <div
                key={member.name}
                className="rounded-2xl overflow-hidden group"
                style={{ background: "var(--card)", border: "1px solid rgba(0,200,232,0.1)" }}
              >
                <div className="relative overflow-hidden" style={{ height: 220 }}>
                  <img
                    src={member.avatar}
                    alt={member.name}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  <div
                    className="absolute inset-0"
                    style={{ background: "linear-gradient(to top, rgba(4,16,31,0.8) 0%, transparent 50%)" }}
                  />
                  <div className="absolute bottom-3 left-3">
                    <span
                      className="px-2 py-1 rounded-full text-xs"
                      style={{ background: "rgba(0,200,232,0.9)", color: "#04101f", fontFamily: "'DM Mono', monospace", fontSize: "0.62rem" }}
                    >
                      {member.specialty}
                    </span>
                  </div>
                </div>
                <div className="p-5">
                  <h3 style={{ fontFamily: "'DM Sans', sans-serif", fontWeight: 700, color: "var(--foreground)", fontSize: "0.95rem" }}>
                    {member.name}
                  </h3>
                  <p className="mb-3" style={{ fontFamily: "'DM Mono', monospace", fontSize: "0.68rem", color: "var(--primary)", marginTop: 2 }}>
                    {member.role}
                  </p>
                  <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "0.78rem", color: "var(--muted-foreground)", lineHeight: 1.6 }}>
                    {member.bio}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Timeline */}
        <section className="py-16 border-t" style={{ borderColor: "rgba(0,200,232,0.1)" }}>
          <div className="text-center mb-12">
            <p style={{ fontFamily: "'DM Mono', monospace", fontSize: "0.72rem", color: "var(--accent)", letterSpacing: "0.12em", marginBottom: 8 }}>PERJALANAN</p>
            <h2 style={{ fontFamily: "'Playfair Display', serif", fontWeight: 800, fontSize: "2rem", color: "var(--foreground)" }}>
              12 Tahun Membangun Kepercayaan
            </h2>
          </div>
          <div className="max-w-2xl mx-auto">
            {MILESTONES.map((m, i) => (
              <div key={m.year} className="flex gap-6 mb-8 last:mb-0">
                <div className="flex flex-col items-center">
                  <div
                    className="w-12 h-12 rounded-full flex items-center justify-center flex-shrink-0"
                    style={{
                      background: i === MILESTONES.length - 1 ? "linear-gradient(135deg, #00c8e8, #00e5c0)" : "var(--card)",
                      border: `2px solid ${i === MILESTONES.length - 1 ? "transparent" : "rgba(0,200,232,0.2)"}`,
                    }}
                  >
                    <span
                      style={{
                        fontFamily: "'DM Mono', monospace",
                        fontWeight: 700,
                        fontSize: "0.65rem",
                        color: i === MILESTONES.length - 1 ? "#04101f" : "var(--primary)",
                      }}
                    >
                      {m.year}
                    </span>
                  </div>
                  {i < MILESTONES.length - 1 && (
                    <div className="flex-1 w-px mt-2" style={{ background: "rgba(0,200,232,0.15)" }} />
                  )}
                </div>
                <div className="pb-6">
                  <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "0.92rem", color: "var(--foreground)", lineHeight: 1.6, paddingTop: 12 }}>
                    {m.event}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Partners & Certs */}
        <section className="py-16 grid lg:grid-cols-2 gap-12 border-t mb-8" style={{ borderColor: "rgba(0,200,232,0.1)" }}>
          <div>
            <p style={{ fontFamily: "'DM Mono', monospace", fontSize: "0.72rem", color: "var(--accent)", letterSpacing: "0.12em", marginBottom: 12 }}>MITRA KAMI</p>
            <h3 className="mb-6" style={{ fontFamily: "'Playfair Display', serif", fontWeight: 700, fontSize: "1.5rem", color: "var(--foreground)" }}>
              Jaringan Global
            </h3>
            <div className="flex flex-col gap-3">
              {PARTNERS.map((p) => (
                <div key={p.name} className="flex items-center gap-4 p-4 rounded-xl" style={{ background: "var(--card)", border: "1px solid rgba(0,200,232,0.1)" }}>
                  <div className="w-10 h-10 rounded-xl flex items-center justify-center" style={{ background: "rgba(0,200,232,0.1)" }}>
                    <Fish size={18} style={{ color: "var(--primary)" }} />
                  </div>
                  <div>
                    <p style={{ fontFamily: "'DM Sans', sans-serif", fontWeight: 700, color: "var(--foreground)", fontSize: "0.9rem" }}>{p.name}</p>
                    <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "0.75rem", color: "var(--muted-foreground)" }}>{p.country} · {p.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div>
            <p style={{ fontFamily: "'DM Mono', monospace", fontSize: "0.72rem", color: "var(--accent)", letterSpacing: "0.12em", marginBottom: 12 }}>SERTIFIKASI</p>
            <h3 className="mb-6" style={{ fontFamily: "'Playfair Display', serif", fontWeight: 700, fontSize: "1.5rem", color: "var(--foreground)" }}>
              Terpercaya & Terverifikasi
            </h3>
            <div className="grid grid-cols-2 gap-3">
              {CERTS.map((c) => (
                <div key={c.name} className="p-4 rounded-xl text-center" style={{ background: "var(--card)", border: "1px solid rgba(0,229,192,0.15)" }}>
                  <Award size={24} className="mx-auto mb-2" style={{ color: "var(--accent)" }} />
                  <p style={{ fontFamily: "'DM Sans', sans-serif", fontWeight: 700, color: "var(--foreground)", fontSize: "0.85rem" }}>{c.name}</p>
                  <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "0.72rem", color: "var(--muted-foreground)", marginTop: 4 }}>{c.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
