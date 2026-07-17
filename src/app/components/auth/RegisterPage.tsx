import { useState } from "react";
import { Fish, Eye, EyeOff, ArrowRight, Mail, Lock, User, Phone, CheckCircle, AlertCircle } from "lucide-react";

interface RegisterPageProps {
  onRegister: (user: { name: string; email: string }) => void;
  onGoLogin: () => void;
  onBack: () => void;
}

type Step = "form" | "otp" | "success";

const STRENGTH_LEVELS = [
  { label: "Sangat Lemah", color: "#e84545", width: "20%" },
  { label: "Lemah",        color: "#f59e0b", width: "40%" },
  { label: "Sedang",       color: "#f59e0b", width: "60%" },
  { label: "Kuat",         color: "#22c55e", width: "80%" },
  { label: "Sangat Kuat",  color: "#00e5c0", width: "100%" },
];

function getStrength(pw: string): number {
  let s = 0;
  if (pw.length >= 8) s++;
  if (/[A-Z]/.test(pw)) s++;
  if (/[0-9]/.test(pw)) s++;
  if (/[^A-Za-z0-9]/.test(pw)) s++;
  return Math.min(s, 4);
}

export function RegisterPage({ onRegister, onGoLogin, onBack }: RegisterPageProps) {
  const [step, setStep] = useState<Step>("form");
  const [form, setForm] = useState({ firstName: "", lastName: "", email: "", phone: "", password: "", confirm: "", agree: false, newsletter: false });
  const [showPw, setShowPw] = useState(false);
  const [otp, setOtp] = useState(["", "", "", "", "", ""]);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const strength = getStrength(form.password);
  const strengthInfo = STRENGTH_LEVELS[strength];

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    if (form.password !== form.confirm) { setError("Password tidak cocok."); return; }
    if (!form.agree) { setError("Anda harus menyetujui syarat & ketentuan."); return; }
    if (strength < 2) { setError("Password terlalu lemah. Tambahkan huruf kapital dan angka."); return; }
    setLoading(true);
    setTimeout(() => { setLoading(false); setStep("otp"); }, 900);
  };

  const handleOtpChange = (i: number, val: string) => {
    if (!/^\d?$/.test(val)) return;
    const next = [...otp];
    next[i] = val;
    setOtp(next);
    if (val && i < 5) {
      (document.getElementById(`otp-${i + 1}`) as HTMLInputElement)?.focus();
    }
  };

  const handleOtpSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const code = otp.join("");
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      if (code === "123456" || code.length === 6) {
        setStep("success");
        setTimeout(() => onRegister({ name: `${form.firstName} ${form.lastName}`.trim(), email: form.email }), 1800);
      } else {
        setError("Kode OTP salah. Coba 123456 untuk demo.");
      }
    }, 900);
  };

  const f = (k: keyof typeof form, v: string | boolean) => setForm({ ...form, [k]: v });

  return (
    <div className="min-h-screen flex" style={{ background: "var(--background)" }}>
      {/* Left panel */}
      <div
        className="hidden lg:flex flex-col justify-between p-12 relative overflow-hidden"
        style={{ width: 480, background: "linear-gradient(160deg, #021428 0%, #071830 100%)", flexShrink: 0 }}
      >
        <div className="absolute inset-0 pointer-events-none" style={{ background: "radial-gradient(ellipse at 70% 40%, rgba(0,229,192,0.12) 0%, transparent 65%)" }} />
        <button onClick={onBack} className="flex items-center gap-3 group relative z-10">
          <div className="w-10 h-10 rounded-xl flex items-center justify-center" style={{ background: "linear-gradient(135deg, #00c8e8, #00e5c0)" }}>
            <Fish size={20} style={{ color: "#04101f" }} />
          </div>
          <div>
            <div style={{ fontFamily: "'Playfair Display', serif", fontWeight: 700, color: "#e8f4ff", fontSize: "1.2rem", lineHeight: 1 }}>AquaStore</div>
            <div style={{ fontFamily: "'DM Mono', monospace", fontSize: "0.58rem", color: "rgba(232,244,255,0.5)", letterSpacing: "0.12em" }}>PREMIUM ORNAMENTAL FISH</div>
          </div>
        </button>

        <div className="relative z-10">
          <div className="text-6xl mb-6">🌊</div>
          <h2 style={{ fontFamily: "'Playfair Display', serif", fontWeight: 800, fontSize: "2rem", color: "#e8f4ff", lineHeight: 1.2, marginBottom: 16 }}>
            Bergabunglah dengan<br />
            <span style={{ fontStyle: "italic", color: "#00e5c0" }}>28.000+ Aquarist</span>
          </h2>
          <p style={{ fontFamily: "'DM Sans', sans-serif", color: "rgba(232,244,255,0.65)", lineHeight: 1.7, fontSize: "0.92rem", marginBottom: 28 }}>
            Daftar gratis dan mulai perjalanan aquarium impian Anda hari ini.
          </p>
          <div className="grid grid-cols-2 gap-3">
            {[
              { icon: "🎁", label: "Voucher Rp 50.000", sub: "untuk member baru" },
              { icon: "🚚", label: "Gratis Ongkir", sub: "pembelian pertama" },
              { icon: "💬", label: "Konsultasi Gratis", sub: "dengan pakar ikan" },
              { icon: "🏆", label: "Poin Reward", sub: "di setiap transaksi" },
            ].map((b) => (
              <div key={b.label} className="p-3 rounded-xl" style={{ background: "rgba(0,200,232,0.08)", border: "1px solid rgba(0,200,232,0.12)" }}>
                <div className="text-lg mb-1">{b.icon}</div>
                <p style={{ fontFamily: "'DM Sans', sans-serif", fontWeight: 700, fontSize: "0.78rem", color: "#e8f4ff" }}>{b.label}</p>
                <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "0.68rem", color: "rgba(232,244,255,0.5)" }}>{b.sub}</p>
              </div>
            ))}
          </div>
        </div>
        <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "0.75rem", color: "rgba(232,244,255,0.35)", position: "relative", zIndex: 1 }}>© 2024 AquaStore Indonesia</p>
      </div>

      {/* Right panel */}
      <div className="flex-1 flex items-start justify-center p-6 lg:p-12 overflow-y-auto">
        <div className="w-full py-4" style={{ maxWidth: 480 }}>
          <button onClick={onBack} className="flex items-center gap-2 mb-6 lg:hidden">
            <div className="w-8 h-8 rounded-lg flex items-center justify-center" style={{ background: "linear-gradient(135deg, #00c8e8, #00e5c0)" }}>
              <Fish size={15} style={{ color: "#04101f" }} />
            </div>
            <span style={{ fontFamily: "'Playfair Display', serif", fontWeight: 700, color: "var(--foreground)" }}>AquaStore</span>
          </button>

          {/* ── Step: Form ── */}
          {step === "form" && (
            <>
              <h1 className="mb-1" style={{ fontFamily: "'Playfair Display', serif", fontWeight: 800, fontSize: "1.8rem", color: "var(--foreground)" }}>Buat Akun</h1>
              <p className="mb-6" style={{ fontFamily: "'DM Sans', sans-serif", color: "var(--muted-foreground)", fontSize: "0.9rem" }}>
                Sudah punya akun?{" "}
                <button onClick={onGoLogin} style={{ color: "var(--primary)", fontWeight: 600 }}>Masuk di sini</button>
              </p>

              {/* Social */}
              <div className="flex gap-3 mb-6">
                {["Google", "Facebook"].map((p) => (
                  <button key={p} className="flex-1 flex items-center justify-center gap-2 py-3 rounded-xl text-sm transition-all hover:bg-white/5" style={{ border: "1px solid rgba(0,200,232,0.2)", color: "var(--foreground)", fontFamily: "'DM Sans', sans-serif" }}>
                    {p === "Google" ? "🔵" : "🔷"} {p}
                  </button>
                ))}
              </div>
              <div className="flex items-center gap-3 mb-5">
                <div className="flex-1 h-px" style={{ background: "rgba(0,200,232,0.1)" }} />
                <span style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "0.78rem", color: "var(--muted-foreground)" }}>atau isi formulir</span>
                <div className="flex-1 h-px" style={{ background: "rgba(0,200,232,0.1)" }} />
              </div>

              {error && (
                <div className="flex items-start gap-2 p-3 rounded-xl mb-4" style={{ background: "rgba(232,69,69,0.08)", border: "1px solid rgba(232,69,69,0.2)" }}>
                  <AlertCircle size={14} style={{ color: "#e84545", flexShrink: 0, marginTop: 2 }} />
                  <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "0.8rem", color: "#e84545" }}>{error}</p>
                </div>
              )}

              <form onSubmit={handleFormSubmit} className="flex flex-col gap-4">
                <div className="grid grid-cols-2 gap-3">
                  <RField icon={<User size={14} />} label="Nama Depan" placeholder="Budi" value={form.firstName} onChange={(v) => f("firstName", v)} required />
                  <RField icon={<User size={14} />} label="Nama Belakang" placeholder="Santoso" value={form.lastName} onChange={(v) => f("lastName", v)} />
                </div>
                <RField icon={<Mail size={14} />} label="Email" type="email" placeholder="email@anda.com" value={form.email} onChange={(v) => f("email", v)} required />
                <RField icon={<Phone size={14} />} label="Nomor WhatsApp" type="tel" placeholder="+62 812-XXXX-XXXX" value={form.phone} onChange={(v) => f("phone", v)} />

                {/* Password */}
                <div>
                  <label style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "0.8rem", fontWeight: 600, color: "var(--foreground)", display: "block", marginBottom: 6 }}>Password</label>
                  <div className="relative flex items-center">
                    <span className="absolute left-3.5" style={{ color: "var(--muted-foreground)" }}><Lock size={14} /></span>
                    <input type={showPw ? "text" : "password"} placeholder="Min. 8 karakter" value={form.password} onChange={(e) => f("password", e.target.value)} required
                      className="w-full pl-10 pr-10 py-3 rounded-xl outline-none text-sm"
                      style={{ background: "var(--secondary)", border: "1px solid rgba(0,200,232,0.15)", color: "var(--foreground)", fontFamily: "'DM Sans', sans-serif" }}
                    />
                    <button type="button" onClick={() => setShowPw(!showPw)} className="absolute right-3.5" style={{ color: "var(--muted-foreground)" }}>
                      {showPw ? <EyeOff size={14} /> : <Eye size={14} />}
                    </button>
                  </div>
                  {form.password && (
                    <div className="mt-2">
                      <div className="h-1.5 w-full rounded-full" style={{ background: "var(--secondary)" }}>
                        <div className="h-full rounded-full transition-all" style={{ width: strengthInfo.width, background: strengthInfo.color }} />
                      </div>
                      <p className="mt-1 text-xs" style={{ fontFamily: "'DM Sans', sans-serif", color: strengthInfo.color }}>{strengthInfo.label}</p>
                    </div>
                  )}
                </div>

                <RField icon={<Lock size={14} />} label="Konfirmasi Password" type="password" placeholder="Ulangi password" value={form.confirm} onChange={(v) => f("confirm", v)} required />

                <div className="flex flex-col gap-2">
                  {[
                    { key: "agree", label: (<>Saya setuju dengan <span style={{ color: "var(--primary)" }}>Syarat & Ketentuan</span> dan <span style={{ color: "var(--primary)" }}>Kebijakan Privasi</span> AquaStore</>), required: true },
                    { key: "newsletter", label: "Saya ingin menerima tips aquarium dan promo eksklusif via email", required: false },
                  ].map(({ key, label, required }) => (
                    <label key={key} className="flex items-start gap-2 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={!!form[key as keyof typeof form]}
                        onChange={(e) => f(key as keyof typeof form, e.target.checked)}
                        className="mt-0.5 flex-shrink-0"
                        style={{ accentColor: "var(--primary)", width: 15, height: 15 }}
                      />
                      <span style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "0.8rem", color: "var(--muted-foreground)", lineHeight: 1.5 }}>{label}</span>
                    </label>
                  ))}
                </div>

                <button type="submit" disabled={loading}
                  className="w-full flex items-center justify-center gap-2 py-3.5 rounded-xl font-bold transition-all hover:opacity-90"
                  style={{ background: "linear-gradient(135deg, #00c8e8, #00e5c0)", color: "#04101f", fontFamily: "'DM Sans', sans-serif", fontWeight: 700, opacity: loading ? 0.7 : 1, marginTop: 4 }}
                >
                  {loading ? <Spinner /> : <><ArrowRight size={16} /> Buat Akun Gratis</>}
                </button>
              </form>
            </>
          )}

          {/* ── Step: OTP ── */}
          {step === "otp" && (
            <>
              <div className="w-16 h-16 rounded-2xl flex items-center justify-center mb-6" style={{ background: "rgba(0,200,232,0.1)", border: "1px solid rgba(0,200,232,0.2)" }}>
                <Mail size={28} style={{ color: "var(--primary)" }} />
              </div>
              <h1 className="mb-2" style={{ fontFamily: "'Playfair Display', serif", fontWeight: 800, fontSize: "1.8rem", color: "var(--foreground)" }}>Verifikasi Email</h1>
              <p className="mb-8" style={{ fontFamily: "'DM Sans', sans-serif", color: "var(--muted-foreground)", fontSize: "0.9rem" }}>
                Kode 6 digit telah dikirim ke <strong style={{ color: "var(--foreground)" }}>{form.email}</strong>. Masukkan kode di bawah ini.
              </p>

              {error && (
                <div className="flex items-start gap-2 p-3 rounded-xl mb-4" style={{ background: "rgba(232,69,69,0.08)", border: "1px solid rgba(232,69,69,0.2)" }}>
                  <AlertCircle size={14} style={{ color: "#e84545", flexShrink: 0, marginTop: 2 }} />
                  <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "0.8rem", color: "#e84545" }}>{error}</p>
                </div>
              )}

              <form onSubmit={handleOtpSubmit}>
                <div className="flex gap-3 mb-8 justify-center">
                  {otp.map((digit, i) => (
                    <input
                      key={i}
                      id={`otp-${i}`}
                      type="text"
                      inputMode="numeric"
                      maxLength={1}
                      value={digit}
                      onChange={(e) => handleOtpChange(i, e.target.value)}
                      className="text-center rounded-xl outline-none text-xl font-bold"
                      style={{
                        width: 52, height: 60,
                        background: digit ? "rgba(0,200,232,0.1)" : "var(--secondary)",
                        border: `2px solid ${digit ? "rgba(0,200,232,0.5)" : "rgba(0,200,232,0.15)"}`,
                        color: "var(--foreground)",
                        fontFamily: "'DM Mono', monospace",
                        transition: "all 0.15s",
                      }}
                    />
                  ))}
                </div>

                <button type="submit" disabled={loading || otp.join("").length < 6}
                  className="w-full flex items-center justify-center gap-2 py-3.5 rounded-xl font-bold transition-all hover:opacity-90"
                  style={{ background: "linear-gradient(135deg, #00c8e8, #00e5c0)", color: "#04101f", fontFamily: "'DM Sans', sans-serif", fontWeight: 700, opacity: (loading || otp.join("").length < 6) ? 0.6 : 1 }}
                >
                  {loading ? <Spinner /> : "Verifikasi & Buat Akun"}
                </button>

                <p className="mt-4 text-center text-sm" style={{ fontFamily: "'DM Sans', sans-serif", color: "var(--muted-foreground)" }}>
                  Tidak menerima kode?{" "}
                  <button type="button" style={{ color: "var(--primary)", fontWeight: 600 }}>Kirim Ulang</button>
                  <span style={{ color: "rgba(232,244,255,0.2)" }}> · </span>
                  <span style={{ color: "var(--muted-foreground)", fontSize: "0.78rem" }}>Demo: gunakan 123456</span>
                </p>
              </form>
            </>
          )}

          {/* ── Step: Success ── */}
          {step === "success" && (
            <div className="text-center py-12">
              <div className="w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6" style={{ background: "linear-gradient(135deg, #00c8e8, #00e5c0)" }}>
                <CheckCircle size={40} style={{ color: "#04101f" }} />
              </div>
              <h1 className="mb-3" style={{ fontFamily: "'Playfair Display', serif", fontWeight: 800, fontSize: "2rem", color: "var(--foreground)" }}>
                Selamat Bergabung! 🎉
              </h1>
              <p style={{ fontFamily: "'DM Sans', sans-serif", color: "var(--muted-foreground)" }}>
                Akun Anda berhasil dibuat. Mengarahkan ke halaman utama...
              </p>
              <div className="mt-6 inline-flex items-center gap-2 px-4 py-2 rounded-full" style={{ background: "rgba(0,229,192,0.1)", border: "1px solid rgba(0,229,192,0.2)" }}>
                <span style={{ fontFamily: "'DM Mono', monospace", fontSize: "0.72rem", color: "var(--accent)" }}>Voucher Rp 50.000 sudah masuk ke akun Anda 🎁</span>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

function RField({ icon, label, type = "text", placeholder, value, onChange, required }: {
  icon: React.ReactNode; label: string; type?: string; placeholder: string;
  value: string; onChange: (v: string) => void; required?: boolean;
}) {
  return (
    <div>
      <label style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "0.8rem", fontWeight: 600, color: "var(--foreground)", display: "block", marginBottom: 6 }}>{label}</label>
      <div className="relative flex items-center">
        <span className="absolute left-3.5" style={{ color: "var(--muted-foreground)" }}>{icon}</span>
        <input type={type} placeholder={placeholder} value={value} onChange={(e) => onChange(e.target.value)} required={required}
          className="w-full pl-10 pr-4 py-3 rounded-xl outline-none text-sm"
          style={{ background: "var(--secondary)", border: "1px solid rgba(0,200,232,0.15)", color: "var(--foreground)", fontFamily: "'DM Sans', sans-serif" }}
        />
      </div>
    </div>
  );
}

function Spinner() {
  return <span className="inline-block w-4 h-4 rounded-full border-2 border-t-transparent" style={{ borderColor: "#04101f #04101f #04101f transparent", animation: "spin 0.7s linear infinite" }} />;
}
