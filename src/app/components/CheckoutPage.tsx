import { useState } from "react";
import {
  ArrowLeft, MapPin, Truck, CreditCard, CheckCircle,
  ChevronRight, Shield, Fish, Copy, Check, QrCode, Smartphone
} from "lucide-react";
import type { CartItem } from "../App";

interface CheckoutPageProps {
  items: CartItem[];
  onBack: () => void;
  onSuccess: () => void;
}

const fmt = (n: number) =>
  new Intl.NumberFormat("id-ID", { style: "currency", currency: "IDR", minimumFractionDigits: 0 }).format(n);

const STEPS = ["Alamat", "Pengiriman", "Pembayaran", "Konfirmasi"];

const PAYMENT_GROUPS = [
  {
    group: "Transfer Bank",
    icon: "🏦",
    methods: [
      { id: "bca",     label: "Bank BCA",      logo: "BCA",     color: "#005faf", desc: "Transfer via ATM, m-BCA, atau klikBCA" },
      { id: "mandiri", label: "Bank Mandiri",   logo: "MDR",     color: "#003d8f", desc: "Transfer via ATM atau Livin' by Mandiri" },
      { id: "bni",     label: "Bank BNI",       logo: "BNI",     color: "#f26522", desc: "Transfer via ATM atau BNI Mobile Banking" },
      { id: "bri",     label: "Bank BRI",       logo: "BRI",     color: "#003087", desc: "Transfer via ATM atau BRImo" },
      { id: "permata", label: "Bank Permata",   logo: "PRM",     color: "#e41e26", desc: "Transfer via ATM atau PermataMobile" },
    ],
  },
  {
    group: "Dompet Digital",
    icon: "📱",
    methods: [
      { id: "gopay",   label: "GoPay",          logo: "G",       color: "#00aed6", desc: "Bayar langsung dari saldo GoPay Anda" },
      { id: "ovo",     label: "OVO",             logo: "O",       color: "#4c3494", desc: "Bayar dari saldo atau OVO Points" },
      { id: "dana",    label: "DANA",            logo: "D",       color: "#118eda", desc: "Bayar langsung dari aplikasi DANA" },
      { id: "shopeepay", label: "ShopeePay",     logo: "S",       color: "#ee4d2d", desc: "Bayar dari saldo ShopeePay" },
      { id: "linkaja", label: "LinkAja",         logo: "L",       color: "#e3051b", desc: "Bayar dari saldo LinkAja" },
    ],
  },
  {
    group: "Kartu Kredit / Debit",
    icon: "💳",
    methods: [
      { id: "cc_visa",  label: "Visa",           logo: "VISA",    color: "#1a1f71", desc: "Semua kartu berlogo Visa" },
      { id: "cc_mc",    label: "Mastercard",     logo: "MC",      color: "#eb001b", desc: "Semua kartu berlogo Mastercard" },
      { id: "cc_jcb",   label: "JCB",            logo: "JCB",     color: "#003087", desc: "Kartu kredit / debit berlogo JCB" },
    ],
  },
  {
    group: "Bayar di Tempat",
    icon: "🏪",
    methods: [
      { id: "qris",    label: "QRIS",            logo: "QR",      color: "#e03c31", desc: "Scan kode QR dari aplikasi apapun" },
      { id: "indomaret", label: "Indomaret",     logo: "IDM",     color: "#e22128", desc: "Bayar tunai di gerai Indomaret terdekat" },
      { id: "alfamart", label: "Alfamart",        logo: "ALF",     color: "#e4002b", desc: "Bayar tunai di gerai Alfamart terdekat" },
      { id: "cod",     label: "Bayar di Tempat (COD)", logo: "COD", color: "#22c55e", desc: "Hanya untuk Jabodetabek — max Rp 1.000.000" },
    ],
  },
];

const SHIPPING_OPTS = [
  { id: "reguler",   label: "Reguler (J&T / JNE)",    time: "2–4 hari kerja", priceKey: "reguler" },
  { id: "express",   label: "Express (SiCepat BEST)",  time: "1–2 hari kerja", priceKey: "express" },
  { id: "sameday",   label: "Same Day (Gojek / Grab)", time: "3–6 jam · Jabodetabek", priceKey: "sameday" },
  { id: "nextday",   label: "Next Day (J&T Yes)",      time: "Besok pagi",     priceKey: "nextday" },
];

function VirtualAccountDisplay({ bank, total }: { bank: string; total: number }) {
  const [copied, setCopied] = useState(false);
  const vaNumber = `${bank.toUpperCase()}${Math.floor(Math.random() * 9000000000) + 1000000000}`;
  const copy = () => { navigator.clipboard.writeText(vaNumber).catch(() => {}); setCopied(true); setTimeout(() => setCopied(false), 2000); };
  return (
    <div className="mt-4 rounded-xl p-4" style={{ background: "rgba(0,200,232,0.05)", border: "1px solid rgba(0,200,232,0.15)" }}>
      <p className="text-xs mb-1" style={{ fontFamily: "'DM Sans', sans-serif", color: "var(--muted-foreground)" }}>Nomor Virtual Account {bank.toUpperCase()}</p>
      <div className="flex items-center gap-3">
        <p style={{ fontFamily: "'DM Mono', monospace", fontWeight: 700, color: "var(--primary)", fontSize: "1.05rem", letterSpacing: "0.06em" }}>{vaNumber}</p>
        <button onClick={copy} className="flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs transition-all" style={{ background: "rgba(0,200,232,0.12)", color: "var(--primary)", border: "1px solid rgba(0,200,232,0.2)", fontFamily: "'DM Sans', sans-serif" }}>
          {copied ? <Check size={11} /> : <Copy size={11} />} {copied ? "Disalin" : "Salin"}
        </button>
      </div>
      <p className="text-xs mt-2" style={{ fontFamily: "'DM Sans', sans-serif", color: "var(--muted-foreground)" }}>Transfer tepat <strong style={{ color: "var(--foreground)" }}>{fmt(total)}</strong> — berbeda 1 rupiah pun tidak terproses</p>
    </div>
  );
}

function QrisDisplay({ total }: { total: number }) {
  return (
    <div className="mt-4 flex flex-col items-center gap-3 p-5 rounded-xl" style={{ background: "rgba(0,200,232,0.05)", border: "1px solid rgba(0,200,232,0.15)" }}>
      <div className="w-36 h-36 rounded-xl flex items-center justify-center" style={{ background: "white", border: "3px solid #e03c31" }}>
        <QrCode size={90} style={{ color: "#e03c31" }} />
      </div>
      <p className="text-sm font-semibold" style={{ fontFamily: "'DM Sans', sans-serif", color: "var(--foreground)" }}>Scan dengan aplikasi pembayaran apapun</p>
      <p className="text-xs" style={{ fontFamily: "'DM Mono', monospace", color: "var(--primary)" }}>{fmt(total)}</p>
      <p className="text-xs text-center" style={{ fontFamily: "'DM Sans', sans-serif", color: "var(--muted-foreground)" }}>Kode QR berlaku 15 menit</p>
    </div>
  );
}

function EwalletDisplay({ label }: { label: string }) {
  return (
    <div className="mt-4 p-4 rounded-xl flex items-center gap-3" style={{ background: "rgba(0,200,232,0.05)", border: "1px solid rgba(0,200,232,0.15)" }}>
      <Smartphone size={20} style={{ color: "var(--primary)" }} />
      <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "0.85rem", color: "var(--muted-foreground)" }}>
        Setelah konfirmasi, Anda akan diarahkan ke aplikasi <strong style={{ color: "var(--foreground)" }}>{label}</strong> untuk menyelesaikan pembayaran.
      </p>
    </div>
  );
}

function MinimarketDisplay({ label }: { label: string }) {
  const [copied, setCopied] = useState(false);
  const code = `AQS${Math.floor(Math.random() * 9000000) + 1000000}`;
  const copy = () => { navigator.clipboard.writeText(code).catch(() => {}); setCopied(true); setTimeout(() => setCopied(false), 2000); };
  return (
    <div className="mt-4 p-4 rounded-xl" style={{ background: "rgba(0,200,232,0.05)", border: "1px solid rgba(0,200,232,0.15)" }}>
      <p className="text-xs mb-1" style={{ fontFamily: "'DM Sans', sans-serif", color: "var(--muted-foreground)" }}>Kode Pembayaran {label}</p>
      <div className="flex items-center gap-3 mb-2">
        <p style={{ fontFamily: "'DM Mono', monospace", fontWeight: 700, color: "var(--primary)", fontSize: "1.15rem", letterSpacing: "0.1em" }}>{code}</p>
        <button onClick={copy} className="flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs" style={{ background: "rgba(0,200,232,0.12)", color: "var(--primary)", border: "1px solid rgba(0,200,232,0.2)", fontFamily: "'DM Sans', sans-serif" }}>
          {copied ? <Check size={11} /> : <Copy size={11} />} {copied ? "Disalin" : "Salin"}
        </button>
      </div>
      <p className="text-xs" style={{ fontFamily: "'DM Sans', sans-serif", color: "var(--muted-foreground)" }}>
        Tunjukkan kode ini ke kasir {label}. Berlaku 24 jam.
      </p>
    </div>
  );
}

export function CheckoutPage({ items, onBack, onSuccess }: CheckoutPageProps) {
  const [step, setStep] = useState(0);
  const [shipping, setShipping] = useState("reguler");
  const [payment, setPayment] = useState("bca");
  const [confirmed, setConfirmed] = useState(false);

  const subtotal = items.reduce((s, i) => s + i.price * i.qty, 0);
  const shippingFees: Record<string, number> = {
    reguler: subtotal >= 500000 ? 0 : 35000,
    express: 65000,
    sameday: 85000,
    nextday: 50000,
  };
  const shippingFee = shippingFees[shipping] ?? 0;
  const packingFee = 20000;
  const total = subtotal + shippingFee + packingFee;

  const selectedMethod = PAYMENT_GROUPS.flatMap((g) => g.methods).find((m) => m.id === payment);
  const isBankTransfer = ["bca", "mandiri", "bni", "bri", "permata"].includes(payment);
  const isEwallet = ["gopay", "ovo", "dana", "shopeepay", "linkaja"].includes(payment);
  const isQris = payment === "qris";
  const isMinimarket = ["indomaret", "alfamart"].includes(payment);
  const isCOD = payment === "cod";
  const isCC = payment.startsWith("cc_");

  if (step === 4) {
    return (
      <div className="max-w-screen-xl mx-auto px-6 py-20 flex flex-col items-center justify-center text-center" style={{ minHeight: "70vh" }}>
        <div className="w-24 h-24 rounded-full flex items-center justify-center mb-8" style={{ background: "linear-gradient(135deg, #00c8e8, #00e5c0)" }}>
          <CheckCircle size={48} style={{ color: "#04101f" }} />
        </div>
        <div className="inline-block px-4 py-2 rounded-full mb-6" style={{ background: "rgba(0,229,192,0.1)", border: "1px solid rgba(0,229,192,0.2)" }}>
          <span style={{ fontFamily: "'DM Mono', monospace", fontSize: "0.72rem", color: "var(--accent)", letterSpacing: "0.1em" }}>PESANAN DIKONFIRMASI</span>
        </div>
        <h1 className="mb-3" style={{ fontFamily: "'Playfair Display', serif", fontWeight: 800, fontSize: "2.5rem", color: "var(--foreground)" }}>Terima Kasih! 🎉</h1>
        <p className="mb-8" style={{ fontFamily: "'DM Sans', sans-serif", color: "var(--muted-foreground)", fontSize: "1rem" }}>
          Pesanan <strong style={{ color: "var(--primary)" }}>#AQS-2024-{Math.floor(Math.random() * 9000) + 1000}</strong> sedang diproses.
        </p>
        <div className="rounded-2xl p-6 mb-8 text-left max-w-sm w-full" style={{ background: "var(--card)", border: "1px solid rgba(0,200,232,0.1)" }}>
          {[
            { icon: "✅", label: "Pesanan Dikonfirmasi" },
            { icon: "🔬", label: "Karantina Kesehatan" },
            { icon: "📦", label: "Packing & Kirim" },
            { icon: "🚚", label: "Dalam Perjalanan" },
            { icon: "🐠", label: "Tiba di Tangan Anda" },
          ].map((s, i) => (
            <div key={i} className="flex items-center gap-3 py-2" style={{ borderBottom: i < 4 ? "1px solid rgba(0,200,232,0.06)" : "none" }}>
              <span>{s.icon}</span>
              <span style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "0.85rem", color: i === 0 ? "var(--foreground)" : "var(--muted-foreground)", fontWeight: i === 0 ? 700 : 400 }}>{s.label}</span>
              {i === 0 && <CheckCircle size={13} className="ml-auto" style={{ color: "var(--accent)" }} />}
            </div>
          ))}
        </div>
        <button onClick={onSuccess} className="px-8 py-3.5 rounded-xl font-semibold hover:opacity-90 transition-all" style={{ background: "linear-gradient(135deg, #00c8e8, #00e5c0)", color: "#04101f", fontFamily: "'DM Sans', sans-serif", fontWeight: 700 }}>
          Kembali ke Beranda
        </button>
      </div>
    );
  }

  return (
    <div className="max-w-screen-xl mx-auto px-6 py-12">
      {/* Header */}
      <div className="flex items-center gap-4 mb-10">
        <button onClick={onBack} className="flex items-center gap-1.5 hover:text-primary transition-colors" style={{ color: "var(--muted-foreground)", fontFamily: "'DM Sans', sans-serif", fontSize: "0.85rem" }}>
          <ArrowLeft size={14} /> Kembali
        </button>
        <h1 style={{ fontFamily: "'Playfair Display', serif", fontWeight: 800, fontSize: "1.8rem", color: "var(--foreground)" }}>Checkout</h1>
      </div>

      {/* Step indicator */}
      <div className="flex items-center mb-12">
        {STEPS.map((s, i) => (
          <div key={s} className="flex items-center flex-1 last:flex-none">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold transition-all"
                style={{ background: i <= step ? "linear-gradient(135deg, #00c8e8, #00e5c0)" : "var(--secondary)", color: i <= step ? "#04101f" : "var(--muted-foreground)", fontFamily: "'DM Mono', monospace" }}>
                {i < step ? "✓" : i + 1}
              </div>
              <span style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "0.82rem", fontWeight: i === step ? 700 : 400, color: i === step ? "var(--foreground)" : "var(--muted-foreground)" }}>{s}</span>
            </div>
            {i < STEPS.length - 1 && <div className="flex-1 mx-3 h-px" style={{ background: i < step ? "var(--primary)" : "rgba(0,200,232,0.12)" }} />}
          </div>
        ))}
      </div>

      <div className="grid lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2">
          {/* ── STEP 0: Address ── */}
          {step === 0 && (
            <div className="rounded-2xl p-7" style={{ background: "var(--card)", border: "1px solid rgba(0,200,232,0.1)" }}>
              <div className="flex items-center gap-3 mb-6"><MapPin size={20} style={{ color: "var(--primary)" }} /><h2 style={{ fontFamily: "'DM Sans', sans-serif", fontWeight: 700, color: "var(--foreground)" }}>Alamat Pengiriman</h2></div>
              <div className="grid sm:grid-cols-2 gap-4">
                {[
                  { label: "Nama Depan", ph: "Budi", col: 1 }, { label: "Nama Belakang", ph: "Santoso", col: 1 },
                  { label: "Nomor WhatsApp", ph: "+62 812-XXXX-XXXX", col: 2 }, { label: "Email", ph: "budi@email.com", col: 1, type: "email" },
                  { label: "Provinsi", ph: "DKI Jakarta", col: 1 }, { label: "Kota", ph: "Jakarta Selatan", col: 1 },
                  { label: "Kecamatan", ph: "Kebayoran Baru", col: 1 }, { label: "Kode Pos", ph: "12345", col: 1 },
                ].map((f) => (
                  <div key={f.label}>
                    <label style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "0.78rem", fontWeight: 600, color: "var(--foreground)", display: "block", marginBottom: 6 }}>{f.label}</label>
                    <input placeholder={f.ph} type={f.type || "text"} className="w-full px-4 py-3 rounded-xl outline-none text-sm" style={{ background: "var(--secondary)", border: "1px solid rgba(0,200,232,0.15)", color: "var(--foreground)", fontFamily: "'DM Sans', sans-serif" }} />
                  </div>
                ))}
                <div className="sm:col-span-2">
                  <label style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "0.78rem", fontWeight: 600, color: "var(--foreground)", display: "block", marginBottom: 6 }}>Alamat Lengkap</label>
                  <textarea rows={3} placeholder="Jl. Aquarium Raya No. 12, RT 05/RW 03" className="w-full px-4 py-3 rounded-xl outline-none text-sm resize-none" style={{ background: "var(--secondary)", border: "1px solid rgba(0,200,232,0.15)", color: "var(--foreground)", fontFamily: "'DM Sans', sans-serif" }} />
                </div>
                <div className="sm:col-span-2">
                  <label style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "0.78rem", fontWeight: 600, color: "var(--foreground)", display: "block", marginBottom: 6 }}>Catatan untuk Kurir (opsional)</label>
                  <input placeholder="Contoh: titip ke satpam jika tidak ada di rumah" className="w-full px-4 py-3 rounded-xl outline-none text-sm" style={{ background: "var(--secondary)", border: "1px solid rgba(0,200,232,0.15)", color: "var(--foreground)", fontFamily: "'DM Sans', sans-serif" }} />
                </div>
              </div>
            </div>
          )}

          {/* ── STEP 1: Shipping ── */}
          {step === 1 && (
            <div className="rounded-2xl p-7" style={{ background: "var(--card)", border: "1px solid rgba(0,200,232,0.1)" }}>
              <div className="flex items-center gap-3 mb-6"><Truck size={20} style={{ color: "var(--primary)" }} /><h2 style={{ fontFamily: "'DM Sans', sans-serif", fontWeight: 700, color: "var(--foreground)" }}>Metode Pengiriman</h2></div>
              <div className="flex flex-col gap-3 mb-5">
                {SHIPPING_OPTS.map((opt) => {
                  const fee = shippingFees[opt.id];
                  return (
                    <button key={opt.id} onClick={() => setShipping(opt.id)}
                      className="flex items-center gap-4 p-5 rounded-xl text-left transition-all"
                      style={{ background: shipping === opt.id ? "rgba(0,200,232,0.07)" : "var(--secondary)", border: `1px solid ${shipping === opt.id ? "rgba(0,200,232,0.4)" : "rgba(0,200,232,0.1)"}` }}
                    >
                      <div className="w-5 h-5 rounded-full border-2 flex items-center justify-center flex-shrink-0" style={{ borderColor: shipping === opt.id ? "var(--primary)" : "var(--muted-foreground)" }}>
                        {shipping === opt.id && <div className="w-2.5 h-2.5 rounded-full" style={{ background: "var(--primary)" }} />}
                      </div>
                      <div className="flex-1">
                        <p style={{ fontFamily: "'DM Sans', sans-serif", fontWeight: 600, color: "var(--foreground)", fontSize: "0.9rem" }}>{opt.label}</p>
                        <p style={{ fontFamily: "'DM Sans', sans-serif', fontSize: '0.78rem", color: "var(--muted-foreground)", marginTop: 2, fontSize: "0.78rem" }}>{opt.time}</p>
                      </div>
                      <p style={{ fontFamily: "'Playfair Display', serif", fontWeight: 700, color: fee === 0 ? "#22c55e" : "var(--foreground)" }}>
                        {fee === 0 ? "GRATIS" : fmt(fee)}
                      </p>
                    </button>
                  );
                })}
              </div>
              <div className="p-4 rounded-xl flex items-start gap-3" style={{ background: "rgba(0,229,192,0.05)", border: "1px solid rgba(0,229,192,0.15)" }}>
                <Shield size={15} className="flex-shrink-0 mt-0.5" style={{ color: "var(--accent)" }} />
                <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "0.8rem", color: "var(--muted-foreground)" }}>
                  Semua pengiriman menggunakan <strong style={{ color: "var(--foreground)" }}>packing khusus ikan</strong> — box styrofoam, oxygen bag, dan anti-stress formula. Garansi hidup 48 jam.
                </p>
              </div>
            </div>
          )}

          {/* ── STEP 2: Payment ── */}
          {step === 2 && (
            <div className="rounded-2xl p-7" style={{ background: "var(--card)", border: "1px solid rgba(0,200,232,0.1)" }}>
              <div className="flex items-center gap-3 mb-6"><CreditCard size={20} style={{ color: "var(--primary)" }} /><h2 style={{ fontFamily: "'DM Sans', sans-serif", fontWeight: 700, color: "var(--foreground)" }}>Metode Pembayaran</h2></div>
              <div className="flex flex-col gap-6">
                {PAYMENT_GROUPS.map((group) => (
                  <div key={group.group}>
                    <p className="mb-3 flex items-center gap-2" style={{ fontFamily: "'DM Mono', monospace", fontSize: "0.68rem", color: "var(--muted-foreground)", letterSpacing: "0.08em" }}>
                      <span>{group.icon}</span> {group.group.toUpperCase()}
                    </p>
                    <div className="grid sm:grid-cols-2 gap-2">
                      {group.methods.map((m) => (
                        <button key={m.id} onClick={() => setPayment(m.id)}
                          className="flex items-center gap-3 p-3.5 rounded-xl text-left transition-all"
                          style={{ background: payment === m.id ? "rgba(0,200,232,0.08)" : "var(--secondary)", border: `1px solid ${payment === m.id ? "rgba(0,200,232,0.4)" : "rgba(0,200,232,0.08)"}` }}
                        >
                          <div className="w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0 text-xs font-black"
                            style={{ background: m.color, color: "white", fontFamily: "'DM Mono', monospace" }}>
                            {m.logo}
                          </div>
                          <div className="flex-1 min-w-0">
                            <p style={{ fontFamily: "'DM Sans', sans-serif", fontWeight: payment === m.id ? 700 : 500, color: payment === m.id ? "var(--primary)" : "var(--foreground)", fontSize: "0.85rem" }}>{m.label}</p>
                            <p className="truncate" style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "0.68rem", color: "var(--muted-foreground)", marginTop: 1 }}>{m.desc}</p>
                          </div>
                          <div className="w-4 h-4 rounded-full border-2 flex-shrink-0 flex items-center justify-center" style={{ borderColor: payment === m.id ? "var(--primary)" : "var(--muted-foreground)" }}>
                            {payment === m.id && <div className="w-2 h-2 rounded-full" style={{ background: "var(--primary)" }} />}
                          </div>
                        </button>
                      ))}
                    </div>
                  </div>
                ))}
              </div>

              {/* Payment detail display */}
              {isBankTransfer && <VirtualAccountDisplay bank={payment} total={total} />}
              {isEwallet && <EwalletDisplay label={selectedMethod?.label || ""} />}
              {isQris && <QrisDisplay total={total} />}
              {isMinimarket && <MinimarketDisplay label={selectedMethod?.label || ""} />}
              {isCOD && (
                <div className="mt-4 p-4 rounded-xl" style={{ background: "rgba(34,197,94,0.06)", border: "1px solid rgba(34,197,94,0.2)" }}>
                  <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "0.82rem", color: "var(--muted-foreground)" }}>
                    Siapkan uang tunai saat kurir tiba. Maksimal pembelian COD <strong style={{ color: "var(--foreground)" }}>Rp 1.000.000</strong>. Tersedia untuk area Jabodetabek saja.
                  </p>
                </div>
              )}
              {isCC && (
                <div className="mt-4 grid sm:grid-cols-2 gap-4 p-5 rounded-xl" style={{ background: "rgba(0,200,232,0.04)", border: "1px solid rgba(0,200,232,0.15)" }}>
                  {[
                    { label: "Nomor Kartu", ph: "0000 0000 0000 0000", col: 2 },
                    { label: "Nama di Kartu", ph: "BUDI SANTOSO", col: 2 },
                    { label: "Masa Berlaku", ph: "MM / YY", col: 1 },
                    { label: "CVV", ph: "•••", col: 1 },
                  ].map((f) => (
                    <div key={f.label} className={f.col === 2 ? "sm:col-span-2" : ""}>
                      <label style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "0.75rem", fontWeight: 600, color: "var(--foreground)", display: "block", marginBottom: 5 }}>{f.label}</label>
                      <input placeholder={f.ph} className="w-full px-3 py-2.5 rounded-lg outline-none text-sm" style={{ background: "var(--secondary)", border: "1px solid rgba(0,200,232,0.15)", color: "var(--foreground)", fontFamily: "'DM Mono', monospace" }} />
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* ── STEP 3: Review ── */}
          {step === 3 && (
            <div className="rounded-2xl p-7" style={{ background: "var(--card)", border: "1px solid rgba(0,200,232,0.1)" }}>
              <div className="flex items-center gap-3 mb-5"><Fish size={20} style={{ color: "var(--primary)" }} /><h2 style={{ fontFamily: "'DM Sans', sans-serif", fontWeight: 700, color: "var(--foreground)" }}>Konfirmasi Pesanan</h2></div>
              {items.map((item) => (
                <div key={item.id} className="flex gap-4 p-4 rounded-xl mb-3" style={{ background: "var(--secondary)" }}>
                  <img src={item.image} alt={item.name} className="w-16 h-16 rounded-xl object-cover flex-shrink-0" />
                  <div className="flex-1 min-w-0">
                    <p className="truncate" style={{ fontFamily: "'DM Sans', sans-serif", fontWeight: 700, color: "var(--foreground)", fontSize: "0.9rem" }}>{item.name}</p>
                    <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "0.75rem", color: "var(--muted-foreground)" }}>x{item.qty} ekor · {item.category}</p>
                  </div>
                  <p style={{ fontFamily: "'Playfair Display', serif", fontWeight: 700, color: "var(--primary)", flexShrink: 0 }}>{fmt(item.price * item.qty)}</p>
                </div>
              ))}
              <div className="flex items-start gap-3 p-4 rounded-xl mt-4" style={{ background: "rgba(0,229,192,0.05)", border: "1px solid rgba(0,229,192,0.15)" }}>
                <input type="checkbox" id="confirm" checked={confirmed} onChange={(e) => setConfirmed(e.target.checked)} className="mt-0.5" style={{ accentColor: "var(--primary)", width: 15, height: 15 }} />
                <label htmlFor="confirm" style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "0.82rem", color: "var(--muted-foreground)", lineHeight: 1.6, cursor: "pointer" }}>
                  Saya menyetujui <span style={{ color: "var(--primary)" }}>Syarat & Ketentuan</span> termasuk <strong style={{ color: "var(--foreground)" }}>garansi hidup 48 jam</strong>. Metode pembayaran: <strong style={{ color: "var(--foreground)" }}>{selectedMethod?.label}</strong>.
                </label>
              </div>
            </div>
          )}

          {/* Nav Buttons */}
          <div className="flex gap-4 mt-6">
            {step > 0 && (
              <button onClick={() => setStep(step - 1)} className="px-6 py-3.5 rounded-xl transition-all hover:bg-white/5" style={{ border: "1px solid rgba(0,200,232,0.2)", color: "var(--foreground)", fontFamily: "'DM Sans', sans-serif", fontWeight: 600 }}>
                ← Kembali
              </button>
            )}
            <button
              onClick={() => step < 3 ? setStep(step + 1) : setStep(4)}
              disabled={step === 3 && !confirmed}
              className="flex-1 flex items-center justify-center gap-2 py-3.5 rounded-xl font-bold transition-all hover:opacity-90"
              style={{ background: "linear-gradient(135deg, #00c8e8, #00e5c0)", color: "#04101f", fontFamily: "'DM Sans', sans-serif", fontSize: "1rem", opacity: (step === 3 && !confirmed) ? 0.5 : 1 }}
            >
              {step === 3 ? "Konfirmasi & Bayar" : `Lanjut: ${STEPS[step + 1]}`}
              <ChevronRight size={18} />
            </button>
          </div>
        </div>

        {/* Summary Sidebar */}
        <div>
          <div className="rounded-2xl p-6 sticky top-28" style={{ background: "var(--card)", border: "1px solid rgba(0,200,232,0.1)" }}>
            <h3 className="mb-4" style={{ fontFamily: "'DM Sans', sans-serif", fontWeight: 700, color: "var(--foreground)" }}>Ringkasan Pesanan</h3>
            <div className="flex flex-col gap-3 mb-4">
              {items.map((item) => (
                <div key={item.id} className="flex gap-3">
                  <img src={item.image} alt={item.name} className="w-12 h-12 rounded-lg object-cover flex-shrink-0" />
                  <div className="flex-1 min-w-0">
                    <p className="truncate text-sm" style={{ fontFamily: "'DM Sans', sans-serif", fontWeight: 600, color: "var(--foreground)" }}>{item.name}</p>
                    <p className="text-xs" style={{ color: "var(--muted-foreground)", fontFamily: "'DM Mono', monospace" }}>x{item.qty} · {fmt(item.price)}</p>
                  </div>
                </div>
              ))}
            </div>
            <div className="h-px mb-4" style={{ background: "rgba(0,200,232,0.1)" }} />
            <div className="flex flex-col gap-2.5 text-sm">
              <div className="flex justify-between">
                <span style={{ color: "var(--muted-foreground)", fontFamily: "'DM Sans', sans-serif" }}>Subtotal</span>
                <span style={{ fontFamily: "'DM Mono', monospace", color: "var(--foreground)" }}>{fmt(subtotal)}</span>
              </div>
              <div className="flex justify-between">
                <span style={{ color: "var(--muted-foreground)", fontFamily: "'DM Sans', sans-serif" }}>Ongkir</span>
                <span style={{ fontFamily: "'DM Mono', monospace", color: shippingFee === 0 ? "#22c55e" : "var(--foreground)" }}>{shippingFee === 0 ? "GRATIS" : fmt(shippingFee)}</span>
              </div>
              <div className="flex justify-between">
                <span style={{ color: "var(--muted-foreground)", fontFamily: "'DM Sans', sans-serif" }}>Packing Aman</span>
                <span style={{ fontFamily: "'DM Mono', monospace", color: "var(--foreground)" }}>{fmt(packingFee)}</span>
              </div>
              <div className="h-px my-1" style={{ background: "rgba(0,200,232,0.1)" }} />
              <div className="flex justify-between">
                <span style={{ fontFamily: "'DM Sans', sans-serif", fontWeight: 700, color: "var(--foreground)" }}>Total</span>
                <span style={{ fontFamily: "'Playfair Display', serif", fontWeight: 700, color: "var(--primary)", fontSize: "1.1rem" }}>{fmt(total)}</span>
              </div>
            </div>

            {selectedMethod && (
              <div className="mt-4 flex items-center gap-2 p-3 rounded-xl" style={{ background: "rgba(0,200,232,0.05)", border: "1px solid rgba(0,200,232,0.12)" }}>
                <div className="w-7 h-7 rounded-lg flex items-center justify-center text-xs font-black flex-shrink-0" style={{ background: selectedMethod.color, color: "white", fontFamily: "'DM Mono', monospace" }}>
                  {selectedMethod.logo.slice(0, 3)}
                </div>
                <span style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "0.78rem", color: "var(--muted-foreground)" }}>{selectedMethod.label}</span>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
