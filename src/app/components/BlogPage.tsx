import { useState } from "react";
import { Search, Clock, Tag, ArrowRight, BookOpen, ChevronRight } from "lucide-react";

interface BlogPageProps {
  onReadArticle?: (id: number) => void;
}

const ARTICLES = [
  {
    id: 1,
    title: "Panduan Lengkap Merawat Ikan Cupang untuk Pemula 2024",
    excerpt: "Ikan cupang adalah salah satu ikan hias paling populer di dunia. Panduan ini membahas semua yang perlu Anda ketahui — dari pemilihan akuarium, kualitas air, hingga pakan terbaik.",
    category: "Panduan Pemula",
    author: "Drh. Sari Lestari",
    authorRole: "Dokter Hewan Akuatik",
    avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=60&h=60&fit=crop&auto=format",
    date: "12 Juni 2024",
    readTime: "8 menit",
    image: "https://images.unsplash.com/photo-1534043464124-3be32fe000c9?w=800&h=450&fit=crop&auto=format",
    featured: true,
    tags: ["cupang", "pemula", "perawatan"],
  },
  {
    id: 2,
    title: "Mengenal 7 Varietas Koi Jepang Paling Berharga",
    excerpt: "Dari Kohaku hingga Showa Sanshoku — panduan mengenal varietas koi terbaik Jepang yang bisa mencapai harga ratusan juta rupiah per ekornya.",
    category: "Koi & Kolam",
    author: "Bambang Supriyadi",
    authorRole: "Koi Breeder 25 Tahun",
    avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=60&h=60&fit=crop&auto=format",
    date: "8 Juni 2024",
    readTime: "12 menit",
    image: "https://images.unsplash.com/photo-1592237163215-c97b487faeb5?w=800&h=450&fit=crop&auto=format",
    featured: false,
    tags: ["koi", "jepang", "koleksi"],
  },
  {
    id: 3,
    title: "Tips Setting Aquascape untuk Ikan Tetra Shoaling",
    excerpt: "Ciptakan pemandangan bawah laut yang memukau dengan tanaman air, batu, dan kayu apung. Panduan lengkap aquascape ramah pemula dengan budget terjangkau.",
    category: "Aquascape",
    author: "Rini Wahyuni",
    authorRole: "Aquascape Designer",
    avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=60&h=60&fit=crop&auto=format",
    date: "5 Juni 2024",
    readTime: "10 menit",
    image: "https://images.unsplash.com/photo-1691387896833-dba10ea7d614?w=800&h=450&fit=crop&auto=format",
    featured: false,
    tags: ["aquascape", "tetra", "tanaman air"],
  },
  {
    id: 4,
    title: "Arwana Super Red: Harga, Perawatan, dan Mitos Feng Shui",
    excerpt: "Mengapa Arwana Super Red bisa seharga ratusan juta? Bagaimana cara merawatnya dengan benar? Dan apa rahasia di balik mitos keberuntungannya?",
    category: "Ikan Premium",
    author: "Dr. Rendra Kusuma",
    authorRole: "Kolektor & Peneliti",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=60&h=60&fit=crop&auto=format",
    date: "1 Juni 2024",
    readTime: "15 menit",
    image: "https://images.unsplash.com/photo-1764175760181-8fd06e08a16c?w=800&h=450&fit=crop&auto=format",
    featured: true,
    tags: ["arwana", "premium", "feng-shui"],
  },
  {
    id: 5,
    title: "Cara Mengobati Penyakit White Spot (Ich) pada Ikan Hias",
    excerpt: "White Spot adalah penyakit paling umum pada ikan hias. Pelajari cara mengenali gejala awal, metode pengobatan, dan pencegahan agar akuarium Anda tetap sehat.",
    category: "Kesehatan Ikan",
    author: "Drh. Sari Lestari",
    authorRole: "Dokter Hewan Akuatik",
    avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=60&h=60&fit=crop&auto=format",
    date: "28 Mei 2024",
    readTime: "7 menit",
    image: "https://images.unsplash.com/photo-1535591273668-578e31182c4f?w=800&h=450&fit=crop&auto=format",
    featured: false,
    tags: ["kesehatan", "penyakit", "pengobatan"],
  },
  {
    id: 6,
    title: "Memilih Filter Akuarium: Perbandingan 5 Merek Terbaik 2024",
    excerpt: "Filtrasi adalah jantung dari akuarium yang sehat. Review mendalam 5 merek filter terbaik di pasaran — dari yang budget-friendly hingga premium.",
    category: "Peralatan",
    author: "Eko Prasetyo",
    authorRole: "Aquarium Equipment Expert",
    avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=60&h=60&fit=crop&auto=format",
    date: "24 Mei 2024",
    readTime: "11 menit",
    image: "https://images.unsplash.com/photo-1711539137981-ddf32f60c77b?w=800&h=450&fit=crop&auto=format",
    featured: false,
    tags: ["filter", "peralatan", "review"],
  },
  {
    id: 7,
    title: "Discus: Raja Akuarium yang Membutuhkan Perhatian Ekstra",
    excerpt: "Discus bukan ikan untuk semua orang — tapi bagi yang berhasil merawatnya, hasilnya luar biasa. Panduan komprehensif dari setup akuarium hingga pemijahan.",
    category: "Ikan Premium",
    author: "Bambang Supriyadi",
    authorRole: "Koi Breeder 25 Tahun",
    avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=60&h=60&fit=crop&auto=format",
    date: "20 Mei 2024",
    readTime: "14 menit",
    image: "https://images.unsplash.com/photo-1617994520675-765ddcc8f257?w=800&h=450&fit=crop&auto=format",
    featured: false,
    tags: ["discus", "premium", "breeding"],
  },
  {
    id: 8,
    title: "Panduan Lengkap Akuarium Air Laut untuk Pemula",
    excerpt: "Membangun akuarium air laut lebih menantang dari air tawar, tapi hasilnya jauh lebih dramatis. Panduan step-by-step memulai reef tank pertama Anda.",
    category: "Ikan Laut",
    author: "Rini Wahyuni",
    authorRole: "Aquascape Designer",
    avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=60&h=60&fit=crop&auto=format",
    date: "15 Mei 2024",
    readTime: "18 menit",
    image: "https://images.unsplash.com/photo-1764958203772-30c4f03af7fc?w=800&h=450&fit=crop&auto=format",
    featured: false,
    tags: ["laut", "reef", "marine"],
  },
];

const CATEGORIES_BLOG = ["Semua", "Panduan Pemula", "Koi & Kolam", "Aquascape", "Ikan Premium", "Kesehatan Ikan", "Peralatan", "Ikan Laut"];

export function BlogPage({ onReadArticle }: BlogPageProps) {
  const [activeCategory, setActiveCategory] = useState("Semua");
  const [search, setSearch] = useState("");

  const filtered = ARTICLES.filter((a) => {
    const matchCat = activeCategory === "Semua" || a.category === activeCategory;
    const matchSearch = a.title.toLowerCase().includes(search.toLowerCase()) ||
      a.excerpt.toLowerCase().includes(search.toLowerCase());
    return matchCat && matchSearch;
  });

  const featured = ARTICLES.filter((a) => a.featured);
  const rest = filtered.filter((a) => !a.featured || activeCategory !== "Semua" || search);

  return (
    <div>
      {/* Hero */}
      <div
        className="py-20 text-center relative overflow-hidden"
        style={{ background: "linear-gradient(135deg, #021428, #071830)" }}
      >
        <div
          className="absolute inset-0 pointer-events-none"
          style={{ background: "radial-gradient(ellipse at 50% 0%, rgba(0,200,232,0.08) 0%, transparent 60%)" }}
        />
        <div className="relative max-w-2xl mx-auto px-6">
          <div
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full mb-6"
            style={{ background: "rgba(0,200,232,0.1)", border: "1px solid rgba(0,200,232,0.2)" }}
          >
            <BookOpen size={14} style={{ color: "var(--accent)" }} />
            <span style={{ fontFamily: "'DM Mono', monospace", fontSize: "0.72rem", color: "var(--accent)", letterSpacing: "0.1em" }}>
              AQUA KNOWLEDGE HUB
            </span>
          </div>
          <h1
            style={{ fontFamily: "'Playfair Display', serif", fontWeight: 800, fontSize: "clamp(2rem, 5vw, 3rem)", color: "var(--foreground)", lineHeight: 1.2, marginBottom: 16 }}
          >
            Panduan & Inspirasi
            <span style={{ display: "block", fontStyle: "italic", color: "var(--primary)" }}>Dunia Aquarium</span>
          </h1>
          <p style={{ fontFamily: "'DM Sans', sans-serif", color: "var(--muted-foreground)", marginBottom: 28, lineHeight: 1.7 }}>
            Tips perawatan, review produk, dan panduan dari para expert aquarist berpengalaman.
          </p>
          <div className="relative max-w-md mx-auto">
            <Search size={16} className="absolute left-4 top-1/2 -translate-y-1/2" style={{ color: "var(--muted-foreground)" }} />
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Cari artikel..."
              className="w-full pl-11 pr-4 py-3.5 rounded-xl outline-none text-sm"
              style={{ background: "rgba(255,255,255,0.06)", border: "1px solid rgba(0,200,232,0.2)", color: "var(--foreground)", fontFamily: "'DM Sans', sans-serif" }}
            />
          </div>
        </div>
      </div>

      <div className="max-w-screen-xl mx-auto px-6 py-16">
        {/* Featured Articles */}
        {!search && activeCategory === "Semua" && (
          <section className="mb-16">
            <p style={{ fontFamily: "'DM Mono', monospace", fontSize: "0.72rem", color: "var(--accent)", letterSpacing: "0.12em", marginBottom: 20 }}>
              ARTIKEL UNGGULAN
            </p>
            <div className="grid lg:grid-cols-2 gap-6">
              {featured.map((article, idx) => (
                <div
                  key={article.id}
                  className="group rounded-2xl overflow-hidden cursor-pointer relative"
                  style={{ background: "var(--card)", border: "1px solid rgba(0,200,232,0.1)" }}
                >
                  <div className="relative overflow-hidden" style={{ height: idx === 0 ? 280 : 220 }}>
                    <img
                      src={article.image}
                      alt={article.title}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <div
                      className="absolute inset-0"
                      style={{ background: "linear-gradient(to top, rgba(4,16,31,0.85) 0%, rgba(4,16,31,0.2) 60%)" }}
                    />
                    <div className="absolute top-4 left-4">
                      <span
                        className="px-3 py-1 rounded-full text-xs font-bold"
                        style={{ background: "rgba(0,200,232,0.9)", color: "#04101f", fontFamily: "'DM Sans', sans-serif" }}
                      >
                        ⭐ Unggulan
                      </span>
                    </div>
                  </div>
                  <div className="p-6">
                    <span
                      className="inline-block px-3 py-1 rounded-full text-xs mb-3"
                      style={{ background: "rgba(0,200,232,0.1)", color: "var(--primary)", fontFamily: "'DM Mono', monospace" }}
                    >
                      {article.category}
                    </span>
                    <h3
                      className="mb-2 group-hover:text-primary transition-colors"
                      style={{ fontFamily: "'Playfair Display', serif", fontWeight: 700, color: "var(--foreground)", fontSize: "1.15rem", lineHeight: 1.3 }}
                    >
                      {article.title}
                    </h3>
                    <p
                      className="mb-4 text-sm leading-relaxed line-clamp-2"
                      style={{ fontFamily: "'DM Sans', sans-serif", color: "var(--muted-foreground)" }}
                    >
                      {article.excerpt}
                    </p>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <img src={article.avatar} alt={article.author} className="w-7 h-7 rounded-full object-cover" />
                        <div>
                          <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "0.75rem", fontWeight: 700, color: "var(--foreground)" }}>{article.author}</p>
                          <div className="flex items-center gap-2">
                            <Clock size={10} style={{ color: "var(--muted-foreground)" }} />
                            <span style={{ fontFamily: "'DM Mono', monospace", fontSize: "0.65rem", color: "var(--muted-foreground)" }}>
                              {article.readTime} · {article.date}
                            </span>
                          </div>
                        </div>
                      </div>
                      <button className="flex items-center gap-1 text-sm group-hover:text-primary transition-colors" style={{ color: "var(--muted-foreground)", fontFamily: "'DM Sans', sans-serif", fontWeight: 600 }}>
                        Baca <ArrowRight size={14} />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Category Filter */}
        <div className="flex gap-2 flex-wrap mb-10">
          {CATEGORIES_BLOG.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className="px-4 py-2 rounded-full text-sm transition-all"
              style={{
                background: activeCategory === cat ? "linear-gradient(135deg, #00c8e8, #00e5c0)" : "var(--card)",
                color: activeCategory === cat ? "#04101f" : "var(--muted-foreground)",
                border: "1px solid rgba(0,200,232,0.15)",
                fontFamily: "'DM Sans', sans-serif",
                fontWeight: activeCategory === cat ? 700 : 400,
              }}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Article Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 mb-16">
          {(search || activeCategory !== "Semua" ? filtered : rest).map((article) => (
            <div
              key={article.id}
              className="group rounded-2xl overflow-hidden cursor-pointer"
              style={{ background: "var(--card)", border: "1px solid rgba(0,200,232,0.1)" }}
            >
              <div className="relative overflow-hidden" style={{ height: 180 }}>
                <img
                  src={article.image}
                  alt={article.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div
                  className="absolute inset-0"
                  style={{ background: "linear-gradient(to top, rgba(4,16,31,0.6) 0%, transparent 50%)" }}
                />
                <div className="absolute bottom-3 left-3 flex items-center gap-1.5">
                  <Clock size={11} style={{ color: "rgba(232,244,255,0.7)" }} />
                  <span style={{ fontFamily: "'DM Mono', monospace", fontSize: "0.65rem", color: "rgba(232,244,255,0.7)" }}>
                    {article.readTime}
                  </span>
                </div>
              </div>
              <div className="p-5">
                <span
                  className="inline-block px-2.5 py-1 rounded-full text-xs mb-3"
                  style={{ background: "rgba(0,200,232,0.1)", color: "var(--primary)", fontFamily: "'DM Mono', monospace" }}
                >
                  {article.category}
                </span>
                <h3
                  className="mb-2 group-hover:text-primary transition-colors leading-snug"
                  style={{ fontFamily: "'Playfair Display', serif", fontWeight: 700, color: "var(--foreground)", fontSize: "0.95rem" }}
                >
                  {article.title}
                </h3>
                <p
                  className="text-xs mb-4 leading-relaxed"
                  style={{ fontFamily: "'DM Sans', sans-serif", color: "var(--muted-foreground)", display: "-webkit-box", WebkitLineClamp: 2, WebkitBoxOrient: "vertical", overflow: "hidden" }}
                >
                  {article.excerpt}
                </p>
                <div className="flex items-center gap-2">
                  <img src={article.avatar} alt={article.author} className="w-6 h-6 rounded-full object-cover" />
                  <div className="flex-1 min-w-0">
                    <p className="truncate" style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "0.7rem", fontWeight: 700, color: "var(--foreground)" }}>
                      {article.author}
                    </p>
                    <p style={{ fontFamily: "'DM Mono', monospace", fontSize: "0.62rem", color: "var(--muted-foreground)" }}>{article.date}</p>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Tags Cloud */}
        <div
          className="rounded-2xl p-8"
          style={{ background: "var(--card)", border: "1px solid rgba(0,200,232,0.1)" }}
        >
          <div className="flex items-center gap-3 mb-5">
            <Tag size={18} style={{ color: "var(--primary)" }} />
            <h3 style={{ fontFamily: "'DM Sans', sans-serif", fontWeight: 700, color: "var(--foreground)" }}>Topik Populer</h3>
          </div>
          <div className="flex flex-wrap gap-2">
            {["cupang", "koi", "arwana", "discus", "aquascape", "pemula", "kesehatan ikan", "pakan", "filter", "breeding", "tetra", "guppy", "marine", "reef tank", "pH air", "suhu", "kolam", "feng shui"].map((tag) => (
              <button
                key={tag}
                className="px-3 py-1.5 rounded-full text-xs transition-all hover:bg-primary/20 hover:text-primary"
                style={{ background: "var(--secondary)", color: "var(--muted-foreground)", fontFamily: "'DM Sans', sans-serif", border: "1px solid rgba(0,200,232,0.1)" }}
              >
                #{tag}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
