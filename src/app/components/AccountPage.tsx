import { useState } from "react";
import {
  User, Package, Heart, Star, Settings, Bell, LogOut,
  ChevronRight, CheckCircle, Truck, Clock, MapPin, Award,
  Edit3, Camera, Shield, Eye, EyeOff, Lock, Phone, Mail,
  Plus, Trash2, X
} from "lucide-react";

export interface AuthUser {
  name: string;
  email: string;
  avatar?: string;
  phone?: string;
  city?: string;
  birthdate?: string;
  member?: string;
}

interface AccountPageProps {
  user: AuthUser;
  onLogout: () => void;
  onUpdateUser: (u: AuthUser) => void;
}

const ORDERS = [
  {
    id: "#AQS-2024-0841", date: "10 Jun 2024", status: "Diterima", statusColor: "#22c55e",
    items: [
      { name: "Cupang Halfmoon Galaxy", qty: 1, price: 185000, image: "https://images.unsplash.com/photo-1534043464124-3be32fe000c9?w=80&h=80&fit=crop&auto=format" },
      { name: "Neon Tetra Cardinal (10 ekor)", qty: 10, price: 120000, image: "https://images.unsplash.com/photo-1691387668414-8f142b0aa76c?w=80&h=80&fit=crop&auto=format" },
    ],
    total: 325000, courier: "J&T Express", awb: "JT2024061000841",
  },
  {
    id: "#AQS-2024-0765", date: "28 Mei 2024", status: "Dalam Pengiriman", statusColor: "#00c8e8",
    items: [
      { name: "Discus Blue Diamond Royal", qty: 2, price: 1500000, image: "https://images.unsplash.com/photo-1617994520675-765ddcc8f257?w=80&h=80&fit=crop&auto=format" },
    ],
    total: 1535000, courier: "SiCepat Express", awb: "SCP2024052800765",
  },
  {
    id: "#AQS-2024-0612", date: "5 Mei 2024", status: "Diterima", statusColor: "#22c55e",
    items: [
      { name: "Koi Kohaku Jumbo", qty: 1, price: 850000, image: "https://images.unsplash.com/photo-1592237163215-c97b487faeb5?w=80&h=80&fit=crop&auto=format" },
    ],
    total: 890000, courier: "J&T Express", awb: "JT2024050500612",
  },
];

const fmt = (n: number) => new Intl.NumberFormat("id-ID", { style: "currency", currency: "IDR", minimumFractionDigits: 0 }).format(n);

const STATUS_ICON: Record<string, React.ReactNode> = {
  "Diterima": <CheckCircle size={12} />,
  "Dalam Pengiriman": <Truck size={12} />,
  "Diproses": <Clock size={12} />,
};

export function AccountPage({ user, onLogout, onUpdateUser }: AccountPageProps) {
  const [activeTab, setActiveTab] = useState("orders");
  const [showLogoutModal, setShowLogoutModal] = useState(false);
  const [editField, setEditField] = useState<string | null>(null);
  const [editForm, setEditForm] = useState({ ...user, phone: user.phone || "+62 812-3456-7890", city: user.city || "Jakarta Selatan", birthdate: user.birthdate || "1990-01-15" });
  const [pwForm, setPwForm] = useState({ current: "", newPw: "", confirm: "" });
  const [showPw, setShowPw] = useState({ current: false, new: false, confirm: false });
  const [pwSuccess, setPwSuccess] = useState(false);
  const [notifs, setNotifs] = useState({ email: true, wa: true, newsletter: false, wishlist: true, promo: true });
  const [addresses, setAddresses] = useState([
    { id: 1, label: "Rumah 🏠", name: "Budi Santoso", addr: "Jl. Aquarium No. 12, Kebayoran Baru, Jakarta Selatan 12345", phone: "+62 812-3456-7890", primary: true },
    { id: 2, label: "Kantor 🏢", name: "Budi Santoso", addr: "Jl. Sudirman Kav. 52, Senayan, Jakarta Pusat 10220", phone: "+62 812-3456-7890", primary: false },
  ]);

  const TABS = [
    { id: "orders",   label: "Pesanan", icon: Package },
    { id: "profile",  label: "Profil",  icon: User },
    { id: "address",  label: "Alamat",  icon: MapPin },
    { id: "security", label: "Keamanan", icon: Shield },
    { id: "notif",    label: "Notifikasi", icon: Bell },
    { id: "settings", label: "Lainnya",  icon: Settings },
  ];

  const saveProfile = () => {
    onUpdateUser({ ...user, ...editForm });
    setEditField(null);
  };

  const savePw = () => {
    if (pwForm.newPw !== pwForm.confirm || pwForm.newPw.length < 6) return;
    setPwSuccess(true);
    setPwForm({ current: "", newPw: "", confirm: "" });
    setTimeout(() => setPwSuccess(false), 3000);
  };

  return (
    <div className="max-w-screen-xl mx-auto px-6 py-12">
      {/* Logout Modal */}
      {showLogoutModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center" style={{ background: "rgba(4,16,31,0.75)", backdropFilter: "blur(6px)" }}>
          <div className="rounded-2xl p-8 text-center w-full max-w-sm mx-4" style={{ background: "var(--card)", border: "1px solid rgba(0,200,232,0.15)", boxShadow: "0 24px 60px rgba(0,0,0,0.5)" }}>
            <div className="w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-5" style={{ background: "rgba(232,69,69,0.1)" }}>
              <LogOut size={28} style={{ color: "#e84545" }} />
            </div>
            <h3 className="mb-2" style={{ fontFamily: "'Playfair Display', serif", fontWeight: 700, fontSize: "1.3rem", color: "var(--foreground)" }}>Keluar dari Akun?</h3>
            <p className="mb-6 text-sm" style={{ fontFamily: "'DM Sans', sans-serif", color: "var(--muted-foreground)" }}>
              Anda akan keluar dari akun <strong style={{ color: "var(--foreground)" }}>{user.email}</strong>. Keranjang belanja akan tersimpan.
            </p>
            <div className="flex gap-3">
              <button onClick={() => setShowLogoutModal(false)} className="flex-1 py-3 rounded-xl text-sm font-semibold" style={{ border: "1px solid rgba(0,200,232,0.2)", color: "var(--foreground)", fontFamily: "'DM Sans', sans-serif" }}>
                Batal
              </button>
              <button onClick={() => { setShowLogoutModal(false); onLogout(); }} className="flex-1 py-3 rounded-xl text-sm font-semibold" style={{ background: "#e84545", color: "white", fontFamily: "'DM Sans', sans-serif", fontWeight: 700 }}>
                Ya, Keluar
              </button>
            </div>
          </div>
        </div>
      )}

      <div className="grid lg:grid-cols-4 gap-8">
        {/* Sidebar */}
        <aside>
          <div className="rounded-2xl p-6 mb-4 text-center relative" style={{ background: "var(--card)", border: "1px solid rgba(0,200,232,0.1)" }}>
            <div className="relative inline-block mb-4">
              <div className="w-20 h-20 rounded-full flex items-center justify-center" style={{ background: "linear-gradient(135deg, #00c8e8, #00e5c0)" }}>
                <User size={36} style={{ color: "#04101f" }} />
              </div>
              <button className="absolute bottom-0 right-0 w-7 h-7 rounded-full flex items-center justify-center" style={{ background: "var(--primary)", border: "2px solid var(--card)" }}>
                <Camera size={12} style={{ color: "#04101f" }} />
              </button>
            </div>
            <h2 style={{ fontFamily: "'Playfair Display', serif", fontWeight: 700, fontSize: "1.05rem", color: "var(--foreground)" }}>{user.name}</h2>
            <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "0.75rem", color: "var(--muted-foreground)", marginTop: 2 }}>{user.email}</p>
            <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full mt-3" style={{ background: "rgba(0,229,192,0.1)", border: "1px solid rgba(0,229,192,0.2)" }}>
              <Award size={11} style={{ color: "var(--accent)" }} />
              <span style={{ fontFamily: "'DM Mono', monospace", fontSize: "0.6rem", color: "var(--accent)", letterSpacing: "0.05em" }}>AQUA PREMIUM MEMBER</span>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-2 mb-4">
            {[
              { label: "Pesanan", val: "12" },
              { label: "Poin", val: "2.840" },
              { label: "Ikan Dibeli", val: "47" },
              { label: "Review", val: "8" },
            ].map((s) => (
              <div key={s.label} className="rounded-xl p-3 text-center" style={{ background: "var(--secondary)", border: "1px solid rgba(0,200,232,0.08)" }}>
                <p style={{ fontFamily: "'Playfair Display', serif", fontWeight: 700, color: "var(--primary)", fontSize: "1.1rem" }}>{s.val}</p>
                <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "0.62rem", color: "var(--muted-foreground)", marginTop: 1 }}>{s.label}</p>
              </div>
            ))}
          </div>

          <div className="rounded-2xl overflow-hidden" style={{ background: "var(--card)", border: "1px solid rgba(0,200,232,0.1)" }}>
            {TABS.map(({ id, label, icon: Icon }) => (
              <button key={id} onClick={() => setActiveTab(id)}
                className="w-full flex items-center gap-3 px-4 py-3 text-left transition-all"
                style={{ background: activeTab === id ? "rgba(0,200,232,0.08)" : "transparent", color: activeTab === id ? "var(--primary)" : "var(--muted-foreground)", borderBottom: "1px solid rgba(0,200,232,0.05)", fontFamily: "'DM Sans', sans-serif", fontWeight: activeTab === id ? 700 : 400, fontSize: "0.85rem" }}
              >
                <Icon size={15} /> {label} <ChevronRight size={13} className="ml-auto" />
              </button>
            ))}
            <button onClick={() => setShowLogoutModal(true)}
              className="w-full flex items-center gap-3 px-4 py-3 text-left hover:bg-red-500/5 transition-all"
              style={{ color: "#e84545", fontFamily: "'DM Sans', sans-serif", fontSize: "0.85rem" }}
            >
              <LogOut size={15} /> Keluar
            </button>
          </div>
        </aside>

        {/* ─── Main Content ─────────────────────────────────── */}
        <div className="lg:col-span-3">
          {/* ORDERS */}
          {activeTab === "orders" && (
            <div>
              <h2 className="mb-6" style={{ fontFamily: "'Playfair Display', serif", fontWeight: 800, fontSize: "1.6rem", color: "var(--foreground)" }}>Pesanan Saya</h2>
              <div className="flex flex-col gap-5">
                {ORDERS.map((order) => (
                  <div key={order.id} className="rounded-2xl overflow-hidden" style={{ background: "var(--card)", border: "1px solid rgba(0,200,232,0.1)" }}>
                    <div className="flex items-center justify-between px-6 py-4" style={{ borderBottom: "1px solid rgba(0,200,232,0.07)", background: "rgba(0,200,232,0.02)" }}>
                      <div>
                        <p style={{ fontFamily: "'DM Mono', monospace", fontWeight: 700, color: "var(--foreground)", fontSize: "0.85rem" }}>{order.id}</p>
                        <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "0.72rem", color: "var(--muted-foreground)" }}>{order.date}</p>
                      </div>
                      <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold" style={{ background: `${order.statusColor}15`, color: order.statusColor, fontFamily: "'DM Sans', sans-serif" }}>
                        {STATUS_ICON[order.status]} {order.status}
                      </div>
                    </div>
                    <div className="p-5">
                      {order.items.map((item) => (
                        <div key={item.name} className="flex items-center gap-3 mb-3 last:mb-0">
                          <img src={item.image} alt={item.name} className="w-12 h-12 rounded-xl object-cover flex-shrink-0" />
                          <div className="flex-1 min-w-0">
                            <p className="truncate text-sm" style={{ fontFamily: "'DM Sans', sans-serif", fontWeight: 600, color: "var(--foreground)" }}>{item.name}</p>
                            <p style={{ fontFamily: "'DM Mono', monospace", fontSize: "0.7rem", color: "var(--muted-foreground)" }}>x{item.qty}</p>
                          </div>
                          <p style={{ fontFamily: "'Playfair Display', serif", fontWeight: 700, color: "var(--primary)", fontSize: "0.9rem", flexShrink: 0 }}>{fmt(item.price)}</p>
                        </div>
                      ))}
                    </div>
                    <div className="flex items-center justify-between px-5 py-4" style={{ borderTop: "1px solid rgba(0,200,232,0.07)" }}>
                      <span style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "0.78rem", color: "var(--muted-foreground)" }}>{order.courier} · {order.awb}</span>
                      <div className="flex items-center gap-2">
                        <span style={{ fontFamily: "'Playfair Display', serif", fontWeight: 700, color: "var(--primary)" }}>{fmt(order.total)}</span>
                        <button className="px-3 py-1.5 rounded-lg text-xs" style={{ background: "rgba(0,200,232,0.1)", color: "var(--primary)", fontFamily: "'DM Sans', sans-serif", fontWeight: 600, border: "1px solid rgba(0,200,232,0.2)" }}>Lacak</button>
                        {order.status === "Diterima" && (
                          <button className="px-3 py-1.5 rounded-lg text-xs flex items-center gap-1" style={{ background: "rgba(245,158,11,0.1)", color: "#f59e0b", fontFamily: "'DM Sans', sans-serif", fontWeight: 600, border: "1px solid rgba(245,158,11,0.2)" }}>
                            <Star size={10} /> Ulasan
                          </button>
                        )}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* PROFILE EDIT */}
          {activeTab === "profile" && (
            <div>
              <h2 className="mb-6" style={{ fontFamily: "'Playfair Display', serif", fontWeight: 800, fontSize: "1.6rem", color: "var(--foreground)" }}>Edit Profil</h2>
              <div className="rounded-2xl p-7" style={{ background: "var(--card)", border: "1px solid rgba(0,200,232,0.1)" }}>
                <div className="grid sm:grid-cols-2 gap-5 mb-6">
                  {[
                    { key: "name", label: "Nama Lengkap", icon: <User size={14} />, placeholder: "Nama Anda" },
                    { key: "email", label: "Email", icon: <Mail size={14} />, placeholder: "email@anda.com", type: "email" },
                    { key: "phone", label: "Nomor WhatsApp", icon: <Phone size={14} />, placeholder: "+62 812-XXXX-XXXX" },
                    { key: "birthdate", label: "Tanggal Lahir", icon: null, placeholder: "", type: "date" },
                    { key: "city", label: "Kota", icon: <MapPin size={14} />, placeholder: "Kota Anda" },
                  ].map(({ key, label, icon, placeholder, type = "text" }) => (
                    <div key={key} className={key === "name" ? "sm:col-span-2" : ""}>
                      <label style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "0.78rem", fontWeight: 600, color: "var(--muted-foreground)", display: "block", marginBottom: 6 }}>{label}</label>
                      <div className="relative flex items-center">
                        {icon && <span className="absolute left-3.5" style={{ color: "var(--muted-foreground)" }}>{icon}</span>}
                        <input
                          type={type}
                          placeholder={placeholder}
                          value={editForm[key as keyof typeof editForm] as string || ""}
                          onChange={(e) => setEditForm({ ...editForm, [key]: e.target.value })}
                          className="w-full py-3 rounded-xl outline-none text-sm"
                          style={{ paddingLeft: icon ? 40 : 16, paddingRight: 16, background: "var(--secondary)", border: "1px solid rgba(0,200,232,0.15)", color: "var(--foreground)", fontFamily: "'DM Sans', sans-serif" }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
                <div className="flex gap-3">
                  <button onClick={saveProfile} className="px-6 py-3 rounded-xl font-semibold transition-all hover:opacity-90" style={{ background: "linear-gradient(135deg, #00c8e8, #00e5c0)", color: "#04101f", fontFamily: "'DM Sans', sans-serif", fontWeight: 700 }}>
                    Simpan Perubahan
                  </button>
                  <button onClick={() => setEditForm({ ...user, phone: user.phone || "+62 812-3456-7890", city: user.city || "Jakarta Selatan", birthdate: user.birthdate || "1990-01-15" })}
                    className="px-5 py-3 rounded-xl text-sm" style={{ border: "1px solid rgba(0,200,232,0.2)", color: "var(--muted-foreground)", fontFamily: "'DM Sans', sans-serif" }}>
                    Reset
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* ADDRESS */}
          {activeTab === "address" && (
            <div>
              <div className="flex items-center justify-between mb-6">
                <h2 style={{ fontFamily: "'Playfair Display', serif", fontWeight: 800, fontSize: "1.6rem", color: "var(--foreground)" }}>Alamat Tersimpan</h2>
                <button className="flex items-center gap-2 px-4 py-2 rounded-xl text-sm" style={{ background: "rgba(0,200,232,0.1)", color: "var(--primary)", fontFamily: "'DM Sans', sans-serif", fontWeight: 600, border: "1px solid rgba(0,200,232,0.2)" }}>
                  <Plus size={14} /> Tambah Alamat
                </button>
              </div>
              <div className="flex flex-col gap-4">
                {addresses.map((addr) => (
                  <div key={addr.id} className="rounded-2xl p-5" style={{ background: "var(--card)", border: `1px solid ${addr.primary ? "rgba(0,200,232,0.35)" : "rgba(0,200,232,0.1)"}` }}>
                    <div className="flex items-start justify-between mb-3">
                      <div className="flex items-center gap-2">
                        <span style={{ fontFamily: "'DM Sans', sans-serif", fontWeight: 700, color: "var(--foreground)" }}>{addr.label}</span>
                        {addr.primary && (
                          <span className="px-2 py-0.5 rounded-full text-xs" style={{ background: "rgba(0,200,232,0.15)", color: "var(--primary)", fontFamily: "'DM Mono', monospace" }}>UTAMA</span>
                        )}
                      </div>
                      <div className="flex gap-2">
                        <button className="w-7 h-7 rounded-lg flex items-center justify-center hover:bg-white/5 transition-colors" style={{ border: "1px solid rgba(0,200,232,0.15)" }}>
                          <Edit3 size={12} style={{ color: "var(--primary)" }} />
                        </button>
                        {!addr.primary && (
                          <button onClick={() => setAddresses((prev) => prev.filter((a) => a.id !== addr.id))}
                            className="w-7 h-7 rounded-lg flex items-center justify-center hover:bg-red-500/10 transition-colors" style={{ border: "1px solid rgba(232,69,69,0.2)" }}>
                            <Trash2 size={12} style={{ color: "#e84545" }} />
                          </button>
                        )}
                      </div>
                    </div>
                    <p style={{ fontFamily: "'DM Sans', sans-serif", fontWeight: 600, color: "var(--foreground)", fontSize: "0.875rem", marginBottom: 4 }}>{addr.name}</p>
                    <div className="flex items-start gap-2 mb-2">
                      <MapPin size={13} className="mt-0.5 flex-shrink-0" style={{ color: "var(--accent)" }} />
                      <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "0.82rem", color: "var(--muted-foreground)", lineHeight: 1.5 }}>{addr.addr}</p>
                    </div>
                    <div className="flex items-center gap-2">
                      <Phone size={13} style={{ color: "var(--accent)" }} />
                      <p style={{ fontFamily: "'DM Mono', monospace", fontSize: "0.78rem", color: "var(--muted-foreground)" }}>{addr.phone}</p>
                    </div>
                    {!addr.primary && (
                      <button onClick={() => setAddresses((prev) => prev.map((a) => ({ ...a, primary: a.id === addr.id })))}
                        className="mt-3 text-xs" style={{ color: "var(--primary)", fontFamily: "'DM Sans', sans-serif", fontWeight: 600 }}>
                        Jadikan Alamat Utama
                      </button>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* SECURITY */}
          {activeTab === "security" && (
            <div>
              <h2 className="mb-6" style={{ fontFamily: "'Playfair Display', serif", fontWeight: 800, fontSize: "1.6rem", color: "var(--foreground)" }}>Keamanan Akun</h2>

              {pwSuccess && (
                <div className="flex items-center gap-2 p-4 rounded-xl mb-5" style={{ background: "rgba(0,229,192,0.08)", border: "1px solid rgba(0,229,192,0.2)" }}>
                  <CheckCircle size={16} style={{ color: "var(--accent)" }} />
                  <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "0.85rem", color: "var(--accent)" }}>Password berhasil diubah!</p>
                </div>
              )}

              <div className="rounded-2xl p-7 mb-5" style={{ background: "var(--card)", border: "1px solid rgba(0,200,232,0.1)" }}>
                <h3 className="mb-5 flex items-center gap-2" style={{ fontFamily: "'DM Sans', sans-serif", fontWeight: 700, color: "var(--foreground)" }}>
                  <Lock size={16} style={{ color: "var(--primary)" }} /> Ubah Password
                </h3>
                <div className="flex flex-col gap-4">
                  {[
                    { key: "current", label: "Password Saat Ini", show: showPw.current, toggle: () => setShowPw({ ...showPw, current: !showPw.current }) },
                    { key: "newPw",   label: "Password Baru",    show: showPw.new,     toggle: () => setShowPw({ ...showPw, new: !showPw.new }) },
                    { key: "confirm", label: "Konfirmasi Password Baru", show: showPw.confirm, toggle: () => setShowPw({ ...showPw, confirm: !showPw.confirm }) },
                  ].map(({ key, label, show, toggle }) => (
                    <div key={key}>
                      <label style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "0.78rem", fontWeight: 600, color: "var(--muted-foreground)", display: "block", marginBottom: 6 }}>{label}</label>
                      <div className="relative flex items-center">
                        <Lock size={14} className="absolute left-3.5" style={{ color: "var(--muted-foreground)" }} />
                        <input type={show ? "text" : "password"} placeholder="••••••••"
                          value={pwForm[key as keyof typeof pwForm]}
                          onChange={(e) => setPwForm({ ...pwForm, [key]: e.target.value })}
                          className="w-full pl-10 pr-10 py-3 rounded-xl outline-none text-sm"
                          style={{ background: "var(--secondary)", border: "1px solid rgba(0,200,232,0.15)", color: "var(--foreground)", fontFamily: "'DM Sans', sans-serif" }}
                        />
                        <button type="button" onClick={toggle} className="absolute right-3.5" style={{ color: "var(--muted-foreground)" }}>
                          {show ? <EyeOff size={14} /> : <Eye size={14} />}
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
                <button onClick={savePw} className="mt-5 px-6 py-3 rounded-xl font-semibold transition-all hover:opacity-90"
                  style={{ background: "linear-gradient(135deg, #00c8e8, #00e5c0)", color: "#04101f", fontFamily: "'DM Sans', sans-serif", fontWeight: 700 }}>
                  Simpan Password Baru
                </button>
              </div>

              <div className="rounded-2xl p-7" style={{ background: "var(--card)", border: "1px solid rgba(0,200,232,0.1)" }}>
                <h3 className="mb-2 flex items-center gap-2" style={{ fontFamily: "'DM Sans', sans-serif", fontWeight: 700, color: "var(--foreground)" }}>
                  <Shield size={16} style={{ color: "var(--primary)" }} /> Autentikasi Dua Faktor (2FA)
                </h3>
                <p className="mb-4 text-sm" style={{ color: "var(--muted-foreground)", fontFamily: "'DM Sans', sans-serif" }}>
                  Tingkatkan keamanan akun dengan kode verifikasi tambahan setiap kali login.
                </p>
                <button className="px-5 py-2.5 rounded-xl text-sm font-semibold" style={{ border: "1px solid rgba(0,200,232,0.3)", color: "var(--primary)", fontFamily: "'DM Sans', sans-serif" }}>
                  Aktifkan 2FA via WhatsApp
                </button>
              </div>
            </div>
          )}

          {/* NOTIFICATIONS */}
          {activeTab === "notif" && (
            <div>
              <h2 className="mb-6" style={{ fontFamily: "'Playfair Display', serif", fontWeight: 800, fontSize: "1.6rem", color: "var(--foreground)" }}>Pengaturan Notifikasi</h2>
              <div className="rounded-2xl overflow-hidden" style={{ background: "var(--card)", border: "1px solid rgba(0,200,232,0.1)" }}>
                {(Object.keys(notifs) as (keyof typeof notifs)[]).map((key, i, arr) => {
                  const META: Record<string, { icon: React.ReactNode; title: string; desc: string }> = {
                    email:      { icon: <Mail size={15} />,    title: "Notifikasi Email",     desc: "Update pesanan, invoice, dan konfirmasi pembayaran" },
                    wa:         { icon: <Phone size={15} />,   title: "WhatsApp",             desc: "Status pengiriman real-time dan kode OTP" },
                    newsletter: { icon: <Bell size={15} />,    title: "Newsletter Mingguan",  desc: "Tips aquarium, panduan, dan koleksi baru setiap Senin" },
                    wishlist:   { icon: <Heart size={15} />,   title: "Pengingat Wishlist",   desc: "Notif ketika harga turun atau stok hampir habis" },
                    promo:      { icon: <Star size={15} />,    title: "Promo & Penawaran",    desc: "Flash sale, voucher eksklusif, dan event member" },
                  };
                  const m = META[key];
                  return (
                    <div key={key} className="flex items-center gap-4 px-6 py-4" style={{ borderBottom: i < arr.length - 1 ? "1px solid rgba(0,200,232,0.06)" : "none" }}>
                      <div className="w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0" style={{ background: "var(--secondary)" }}>
                        <span style={{ color: "var(--primary)" }}>{m.icon}</span>
                      </div>
                      <div className="flex-1">
                        <p style={{ fontFamily: "'DM Sans', sans-serif", fontWeight: 600, color: "var(--foreground)", fontSize: "0.875rem" }}>{m.title}</p>
                        <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "0.75rem", color: "var(--muted-foreground)" }}>{m.desc}</p>
                      </div>
                      <button
                        onClick={() => setNotifs({ ...notifs, [key]: !notifs[key] })}
                        className="relative flex-shrink-0 transition-colors rounded-full"
                        style={{ width: 46, height: 26, background: notifs[key] ? "var(--primary)" : "var(--secondary)", border: "1px solid rgba(0,200,232,0.2)" }}
                      >
                        <div className="absolute top-0.5 w-5 h-5 rounded-full bg-white shadow transition-all" style={{ left: notifs[key] ? "calc(100% - 22px)" : 2 }} />
                      </button>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* SETTINGS */}
          {activeTab === "settings" && (
            <div>
              <h2 className="mb-6" style={{ fontFamily: "'Playfair Display', serif", fontWeight: 800, fontSize: "1.6rem", color: "var(--foreground)" }}>Pengaturan Lainnya</h2>
              <div className="flex flex-col gap-4">
                {[
                  { title: "Unduh Data Akun", desc: "Ekspor semua data akun dan riwayat pesanan Anda dalam format CSV", btn: "Unduh", color: "var(--primary)" },
                  { title: "Hapus Akun", desc: "Tindakan ini permanen dan tidak dapat dibatalkan. Semua data akan dihapus.", btn: "Hapus Akun", color: "#e84545" },
                ].map((s) => (
                  <div key={s.title} className="rounded-2xl p-6 flex items-center justify-between gap-4" style={{ background: "var(--card)", border: "1px solid rgba(0,200,232,0.1)" }}>
                    <div>
                      <p style={{ fontFamily: "'DM Sans', sans-serif", fontWeight: 700, color: "var(--foreground)", fontSize: "0.9rem" }}>{s.title}</p>
                      <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "0.78rem", color: "var(--muted-foreground)", marginTop: 3 }}>{s.desc}</p>
                    </div>
                    <button className="flex-shrink-0 px-4 py-2.5 rounded-xl text-sm font-semibold whitespace-nowrap" style={{ border: `1px solid ${s.color}40`, color: s.color, fontFamily: "'DM Sans', sans-serif" }}>
                      {s.btn}
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
