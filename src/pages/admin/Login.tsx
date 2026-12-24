import React, { useState } from "react";
import { useNavigate, Navigate, Link } from "react-router-dom";
import { motion } from "motion/react";
import { ArrowRight, ArrowLeft, ShieldCheck, Loader2 } from "lucide-react";
import { supabase } from "../../lib/supabase";
import { useAuth } from "../../context/AuthContext";
import macklemoreLogo from "@/src/assets/macklemorelogo.png";

const EASE_OUT = [0.22, 1, 0.36, 1] as const;

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const navigate = useNavigate();
  const { user } = useAuth();

  if (user) {
    return <Navigate to="/admin" replace />;
  }

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    const { error } = await supabase.auth.signInWithPassword({
      email,
      password,
    });

    if (error) {
      setError(error.message);
      setLoading(false);
    } else {
      navigate("/admin");
    }
  };

  return (
    <div className="min-h-screen grid lg:grid-cols-12 bg-white">
      {/* Left Midnight Navy Brand Panel */}
      <div className="hidden lg:flex lg:col-span-6 bg-midnight livera-crosshair-bg text-white p-12 xl:p-16 flex-col justify-between">
        <div className="inline-flex items-center bg-white rounded-2xl px-4 py-2.5 w-fit">
          <img
            src={macklemoreLogo}
            alt="Macklemore Solutions"
            className="h-9 w-auto"
          />
        </div>

        <motion.div
          initial={{ opacity: 0, filter: "blur(5px)" }}
          animate={{ opacity: 1, filter: "blur(0px)" }}
          transition={{ duration: 0.5, ease: EASE_OUT }}
          className="space-y-5 max-w-md"
        >
          <div className="inline-flex items-center gap-2 text-xs font-medium text-red-300">
            <ShieldCheck className="w-4 h-4" />
            Internal Content &amp; Operations Portal
          </div>
          <h1 className="text-4xl font-display font-normal text-white leading-[1.12] tracking-[-0.025em]">
            Manage products, content, and enterprise leads in one workspace.
          </h1>
          <p className="text-sm text-slate-200 leading-relaxed">
            Preview blog posts, case studies, playbooks, and product updates live before publishing to Macklemore Solutions.
          </p>
        </motion.div>

        <div className="text-xs text-slate-300">
          Macklemore Solutions · USA · Canada · Nigeria
        </div>
      </div>

      {/* Right Sign-In Form */}
      <div className="lg:col-span-6 flex items-center justify-center p-6 sm:p-12 bg-[#F7F8FA]">
        <motion.div
          initial={{ opacity: 0, scale: 0.98 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.38, ease: EASE_OUT }}
          className="w-full max-w-md bg-white rounded-[32px] border border-slate-200/80 p-8 sm:p-10 shadow-[0_24px_60px_-24px_rgba(10,17,40,0.12)]"
        >
          <div className="lg:hidden flex justify-center mb-6">
            <img
              src={macklemoreLogo}
              alt="Macklemore Solutions"
              className="h-10 w-auto"
            />
          </div>

          <div className="space-y-2 mb-8">
            <span className="text-xs font-medium text-brand-crimson block">
              Admin Portal
            </span>
            <h2 className="text-3xl font-display font-normal text-ink-900">
              Sign in
            </h2>
            <p className="text-sm text-ink-500">
              Enter your authorized administrator credentials.
            </p>
          </div>

          <form className="space-y-5" onSubmit={handleLogin}>
            {error && (
              <div
                role="alert"
                className="bg-red-50 text-red-700 p-3.5 rounded-2xl text-xs font-medium border border-red-200"
              >
                {error}
              </div>
            )}

            <div>
              <label
                htmlFor="email-address"
                className="block text-sm font-medium text-ink-900 mb-1.5"
              >
                Email address
              </label>
              <input
                id="email-address"
                name="email"
                type="email"
                autoComplete="email"
                required
                className="w-full px-4 py-3 rounded-xl border border-slate-200 text-sm text-ink-900 placeholder:text-slate-400 focus:border-brand-crimson focus:outline-none transition-colors"
                placeholder="admin@macklemoresolutions.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>

            <div>
              <label
                htmlFor="password"
                className="block text-sm font-medium text-ink-900 mb-1.5"
              >
                Password
              </label>
              <input
                id="password"
                name="password"
                type="password"
                autoComplete="current-password"
                required
                className="w-full px-4 py-3 rounded-xl border border-slate-200 text-sm text-ink-900 placeholder:text-slate-400 focus:border-brand-crimson focus:outline-none transition-colors"
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full inline-flex items-center justify-center gap-2 py-3.5 px-6 rounded-full bg-brand-crimson hover:bg-brand-crimson-hover text-white text-sm font-medium transition-colors disabled:opacity-60 cursor-pointer"
            >
              {loading ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  Signing in...
                </>
              ) : (
                <>
                  Sign in to Portal
                  <ArrowRight className="w-4 h-4" />
                </>
              )}
            </button>
          </form>

          <div className="mt-8 pt-6 border-t border-slate-100 text-center">
            <Link
              to="/"
              className="inline-flex items-center gap-1.5 text-xs font-medium text-ink-500 hover:text-brand-crimson transition-colors"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              Back to public website
            </Link>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
