import { useState } from "react";
import { Fish, Eye, EyeOff, ArrowRight, Mail, Lock, AlertCircle, CheckCircle } from "lucide-react";

interface LoginPageProps {
  onLogin: (user: { name: string; email: string; avatar?: string }) => void;
  onGoRegister: () => void;
  onBack: () => void;
}

const DEMO_ACCOUNTS = [
  { email: "budi@aquastore.id", password: "budi1234", name: "Budi Santoso" },
  { email: "siti@email.com",    password: "siti5678", name: "Siti Rahayu"  },
];

export function LoginPage({ onLogin, onGoRegister, onBack }: LoginPageProps) {
  const [form, setForm] = useState({ email: "", password: "" });
  const [showPw, setShowPw] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [forgotMode, setForgotMode] = useState(false);
  const [forgotSent, setForgotSent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    setTimeout(() => {
      const match = DEMO_ACCOUNTS.find(
        (a) => a.email === form.email && a.password === form.password
      );
      if (match) {
        onLogin({ name: match.name, email: match.email });
      } else {
        setError("Email atau password salah. Coba: budi@aquastore.id / budi1234");
      }
      setLoading(false);
    }, 900);
  };

  const handleSocialLogin = (provider: string) => {
    setLoading(true);
    setTimeout(() => {
      onLogin({ name: "Pengguna " + provider, email: `user@${provider.toLowerCase()}.com` });
      setLoading(false);
    }, 800);
  };

  const handleForgot = (e: React.FormEvent) => {
    e.preventDefault();
    setForgotSent(true);
  };

  return (
    <div
      className="min-h-screen flex"
      style={{ background: "var(--background)" }}
    >
      {/* Left panel — illustration */}
      <div
        className="hidden lg:flex flex-col justify-between p-12 relative overflow-hidden"
        style={{ width: 480, background: "linear-gradient(160deg, #021428 0%, #0a2545 60%, #071830 100%)", flexShrink: 0 }}
      >
        <div
          className="absolute inset-0 pointer-events-none"
          style={{ background: "radial-gradient(ellipse at 30% 60%, rgba(0,200,232,0.15) 0%, transparent 65%)" }}
        />
        {/* Logo */}
        <button onClick={onBack} className="flex items-center gap-3 group relative z-10">
          <div className="w-10 h-10 rounded-xl flex items-center justify-center" style={{ background: "linear-gradient(135deg, #00c8e8, #00e5c0)" }}>
            <Fish size={20} style={{ color: "#04101f" }} />
          </div>
          <div>
            <div style={{ fontFamily: "'Playfair Display', serif", fontWeight: 700, color: "#e8f4ff", fontSize: "1.2rem", lineHeight: 1 }}>AquaStore</div>
            <div style={{ fontFamily: "'DM Mono', monospace", fontSize: "0.58rem", color: "rgba(232,244,255,0.5)", letterSpacing: "0.12em" }}>PREMIUM ORNAMENTAL FISH</div>
          </div>
        </button>

        {/* Center content */}
        <div className="relative z-10">
          <div className="text-6xl mb-6">🐠</div>
          <h2 style={{ fontFamily: "'Playfair Display', serif", fontWeight: 800, fontSize: "2rem", color: "#e8f4ff", lineHeight: 1.2, marginBottom: 16 }}>
            Selamat Datang<br />
            <span style={{ fontStyle: "italic", color: "#00c8e8" }}>Kembali!</span>
          </h2>
          <p style={{ fontFamily: "'DM Sans', sans-serif", color: "rgba(232,244,255,0.65)", lineHeight: 1.7, fontSize: "0.92rem" }}>
            Masuk untuk mengakses ribuan spesies ikan hias premium, lacak pesanan Anda, dan nikmati penawaran eksklusif member.
          </p>
          {/* Benefits */}
          <div className="mt-8 flex flex-col gap-3">
            {[
              "Akses promo eksklusif member",
              "Riwayat & lacak pesanan real-time",
              "Konsultasi gratis dengan ahli ikan",
              "Poin reward di setiap pembelian",
            ].map((b) => (
              <div key={b} className="flex items-center gap-3">
                <CheckCircle size={15} style={{ color: "#00e5c0", flexShrink: 0 }} />
                <span style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "0.85rem", color: "rgba(232,244,255,0.75)" }}>{b}</span>
              </div>
            ))}
          </div>
        </div>

        <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "0.75rem", color: "rgba(232,244,255,0.35)", position: "relative", zIndex: 1 }}>
          © 2024 AquaStore Indonesia
        </p>
      </div>

      {/* Right panel — form */}
      <div className="flex-1 flex items-center justify-center p-6 lg:p-12">
        <div className="w-full" style={{ maxWidth: 420 }}>
          {/* Mobile logo */}
          <button onClick={onBack} className="flex items-center gap-2 mb-8 lg:hidden">
            <div className="w-8 h-8 rounded-lg flex items-center justify-center" style={{ background: "linear-gradient(135deg, #00c8e8, #00e5c0)" }}>
              <Fish size={15} style={{ color: "#04101f" }} />
            </div>
            <span style={{ fontFamily: "'Playfair Display', serif", fontWeight: 700, color: "var(--foreground)" }}>AquaStore</span>
          </button>

          {forgotMode ? (
            <>
              <h1 className="mb-2" style={{ fontFamily: "'Playfair Display', serif", fontWeight: 800, fontSize: "1.8rem", color: "var(--foreground)" }}>Reset Password</h1>
              <p className="mb-8" style={{ fontFamily: "'DM Sans', sans-serif", color: "var(--muted-foreground)", fontSize: "0.9rem" }}>
                Masukkan email Anda dan kami kirimkan tautan reset.
              </p>
              {forgotSent ? (
                <div className="rounded-2xl p-6 text-center" style={{ background: "rgba(0,229,192,0.08)", border: "1px solid rgba(0,229,192,0.2)" }}>
                  <CheckCircle size={36} className="mx-auto mb-3" style={{ color: "var(--accent)" }} />
                  <p style={{ fontFamily: "'DM Sans', sans-serif", fontWeight: 700, color: "var(--foreground)" }}>Email Terkirim!</p>
                  <p className="text-sm mt-1" style={{ color: "var(--muted-foreground)", fontFamily: "'DM Sans', sans-serif" }}>
                    Cek inbox Anda dan ikuti tautan reset password.
                  </p>
                  <button onClick={() => { setForgotMode(false); setForgotSent(false); }} className="mt-4 text-sm" style={{ color: "var(--primary)", fontFamily: "'DM Sans', sans-serif", fontWeight: 600 }}>
                    Kembali ke Login
                  </button>
                </div>
              ) : (
                <form onSubmit={handleForgot} className="flex flex-col gap-4">
                  <AuthInput icon={<Mail size={15} />} type="email" placeholder="email@anda.com" value={form.email} onChange={(v) => setForm({ ...form, email: v })} label="Email" />
                  <AuthButton loading={false}>Kirim Tautan Reset</AuthButton>
                  <button type="button" onClick={() => setForgotMode(false)} className="text-center text-sm" style={{ color: "var(--muted-foreground)", fontFamily: "'DM Sans', sans-serif" }}>
                    Kembali ke Login
                  </button>
                </form>
              )}
            </>
          ) : (
            <>
              <h1 className="mb-1" style={{ fontFamily: "'Playfair Display', serif", fontWeight: 800, fontSize: "1.8rem", color: "var(--foreground)" }}>Masuk</h1>
              <p className="mb-6" style={{ fontFamily: "'DM Sans', sans-serif", color: "var(--muted-foreground)", fontSize: "0.9rem" }}>
                Belum punya akun?{" "}
                <button onClick={onGoRegister} style={{ color: "var(--primary)", fontWeight: 600 }}>Daftar sekarang</button>
              </p>

              {/* Social Login */}
              <div className="flex flex-col gap-3 mb-6">
                {[
                  { provider: "Google",   icon: "🔵", label: "Lanjutkan dengan Google" },
                  { provider: "Facebook", icon: "🔷", label: "Lanjutkan dengan Facebook" },
                ].map(({ provider, icon, label }) => (
                  <button
                    key={provider}
                    onClick={() => handleSocialLogin(provider)}
                    disabled={loading}
                    className="flex items-center justify-center gap-3 w-full py-3 rounded-xl text-sm font-semibold transition-all hover:bg-white/5"
                    style={{ border: "1px solid rgba(0,200,232,0.2)", color: "var(--foreground)", fontFamily: "'DM Sans', sans-serif" }}
                  >
                    <span>{icon}</span> {label}
                  </button>
                ))}
              </div>

              <div className="flex items-center gap-3 mb-6">
                <div className="flex-1 h-px" style={{ background: "rgba(0,200,232,0.1)" }} />
                <span style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "0.78rem", color: "var(--muted-foreground)" }}>atau dengan email</span>
                <div className="flex-1 h-px" style={{ background: "rgba(0,200,232,0.1)" }} />
              </div>

              {error && (
                <div className="flex items-start gap-2 p-3 rounded-xl mb-4" style={{ background: "rgba(232,69,69,0.08)", border: "1px solid rgba(232,69,69,0.2)" }}>
                  <AlertCircle size={14} style={{ color: "#e84545", flexShrink: 0, marginTop: 2 }} />
                  <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "0.8rem", color: "#e84545" }}>{error}</p>
                </div>
              )}

              <form onSubmit={handleSubmit} className="flex flex-col gap-4">
                <AuthInput icon={<Mail size={15} />} type="email" placeholder="email@anda.com" value={form.email} onChange={(v) => setForm({ ...form, email: v })} label="Email" required />
                <div>
                  <AuthInput
                    icon={<Lock size={15} />}
                    type={showPw ? "text" : "password"}
                    placeholder="Password Anda"
                    value={form.password}
                    onChange={(v) => setForm({ ...form, password: v })}
                    label="Password"
                    required
                    suffix={
                      <button type="button" onClick={() => setShowPw(!showPw)} style={{ color: "var(--muted-foreground)" }}>
                        {showPw ? <EyeOff size={15} /> : <Eye size={15} />}
                      </button>
                    }
                  />
                  <button type="button" onClick={() => setForgotMode(true)} className="mt-1.5 text-xs float-right" style={{ color: "var(--primary)", fontFamily: "'DM Sans', sans-serif" }}>
                    Lupa password?
                  </button>
                </div>

                <div className="flex items-center gap-2 mt-1">
                  <input type="checkbox" id="remember" className="w-4 h-4 rounded" style={{ accentColor: "var(--primary)" }} />
                  <label htmlFor="remember" style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "0.82rem", color: "var(--muted-foreground)" }}>
                    Ingat saya selama 30 hari
                  </label>
                </div>

                <AuthButton loading={loading}>
                  Masuk <ArrowRight size={16} />
                </AuthButton>
              </form>

              {/* Demo hint */}
              <div className="mt-6 p-4 rounded-xl" style={{ background: "rgba(0,200,232,0.05)", border: "1px solid rgba(0,200,232,0.12)" }}>
                <p style={{ fontFamily: "'DM Mono', monospace", fontSize: "0.65rem", color: "var(--muted-foreground)", marginBottom: 4, letterSpacing: "0.06em" }}>DEMO AKUN</p>
                <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "0.78rem", color: "var(--muted-foreground)" }}>
                  Email: <span style={{ color: "var(--primary)" }}>budi@aquastore.id</span><br />
                  Password: <span style={{ color: "var(--primary)" }}>budi1234</span>
                </p>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}

/* ── Shared sub-components ── */
function AuthInput({
  icon, type, placeholder, value, onChange, label, required, suffix,
}: {
  icon: React.ReactNode; type: string; placeholder: string; value: string;
  onChange: (v: string) => void; label: string; required?: boolean; suffix?: React.ReactNode;
}) {
  return (
    <div>
      <label style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "0.8rem", fontWeight: 600, color: "var(--foreground)", display: "block", marginBottom: 6 }}>
        {label}
      </label>
      <div className="relative flex items-center">
        <span className="absolute left-3.5" style={{ color: "var(--muted-foreground)" }}>{icon}</span>
        <input
          type={type}
          placeholder={placeholder}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          required={required}
          className="w-full pl-10 pr-10 py-3 rounded-xl outline-none text-sm transition-colors"
          style={{ background: "var(--secondary)", border: "1px solid rgba(0,200,232,0.15)", color: "var(--foreground)", fontFamily: "'DM Sans', sans-serif" }}
        />
        {suffix && <span className="absolute right-3.5">{suffix}</span>}
      </div>
    </div>
  );
}

function AuthButton({ children, loading }: { children: React.ReactNode; loading: boolean }) {
  return (
    <button
      type="submit"
      disabled={loading}
      className="w-full flex items-center justify-center gap-2 py-3.5 rounded-xl font-bold transition-all hover:opacity-90 mt-2"
      style={{ background: "linear-gradient(135deg, #00c8e8, #00e5c0)", color: "#04101f", fontFamily: "'DM Sans', sans-serif", fontWeight: 700, opacity: loading ? 0.7 : 1 }}
    >
      {loading ? <span className="inline-block w-4 h-4 rounded-full border-2 border-t-transparent animate-spin" style={{ borderColor: "#04101f #04101f #04101f transparent" }} /> : children}
    </button>
  );
}
