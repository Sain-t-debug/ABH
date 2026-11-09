import React, { useState } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import LotusLogo from '../components/common/LotusLogo';
import { ArrowRight, Lock, Mail, AlertCircle, Eye, ShieldCheck, User } from '../components/common/Icons';
import { useAuth } from '../context/AuthContext';

export default function LoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState(null);

  const { login } = useAuth();
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const redirect = searchParams.get('redirect') || '/profile';

  const fillAdmin = () => {
    setEmail('hibatullahi@gmail.com');
    setPassword('HeebaJewelry2026');
    setErrorMsg(null);
  };

  const fillCustomer = () => {
    setEmail('customer@example.com');
    setPassword('CustomerPass123!');
    setErrorMsg(null);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrorMsg(null);
    setLoading(true);

    const result = await login(email.trim(), password.trim());
    setLoading(false);

    if (result?.success) {
      if (result.user?.role === 'seller' && !searchParams.get('redirect')) {
        navigate('/seller');
      } else {
        navigate(redirect);
      }
    } else {
      setErrorMsg(result?.error || 'Invalid credentials. Please verify your email and password.');
    }
  };

  return (
    <div className="min-h-screen bg-[#FAF4ED] py-14 sm:py-20 flex items-center justify-center border-b border-[#DCC8A9]/50">
      <div className="max-w-md w-full mx-4">
        <div className="bg-[#FFF9F1] rounded-2xl border border-[#DCC8A9] p-8 sm:p-10 shadow-lux space-y-6">
          <div className="text-center space-y-2">
            <LotusLogo variant="stacked" size="md" className="mx-auto" />
            <h1 className="font-serif text-2xl text-[#5A3517] pt-2">
              Welcome Back
            </h1>
            <p className="text-xs text-[#7A4D27] font-light">
              Sign in to manage your orders, wishlist, and boutique concierge privileges.
            </p>
          </div>

          {/* Quick One-Click Credential Buttons */}
          <div className="p-3 bg-[#FAF4ED] rounded-xl border border-[#DCC8A9]/80 space-y-2">
            <p className="text-[10px] font-bold uppercase tracking-wider text-[#C5A477] text-center">
              Quick Sign-In Autofill
            </p>
            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={fillAdmin}
                className="py-1.5 px-2 bg-[#FFF9F1] hover:bg-[#F3CD97]/30 border border-[#C5A477] rounded text-[11px] font-semibold text-[#5A3517] flex items-center justify-center gap-1 transition-colors"
                title="Autofill Admin / Seller credentials"
              >
                <ShieldCheck className="w-3.5 h-3.5 text-[#E98B50]" />
                <span>Admin (Heeba)</span>
              </button>
              <button
                type="button"
                onClick={fillCustomer}
                className="py-1.5 px-2 bg-[#FFF9F1] hover:bg-[#F3CD97]/30 border border-[#DCC8A9] rounded text-[11px] font-semibold text-[#5A3517] flex items-center justify-center gap-1 transition-colors"
                title="Autofill Customer demo credentials"
              >
                <User className="w-3.5 h-3.5 text-[#C5A477]" />
                <span>Demo Customer</span>
              </button>
            </div>
          </div>

          {errorMsg && (
            <div className="p-3 bg-red-100 border border-red-300 rounded-lg text-xs text-red-800 font-medium flex items-center gap-2">
              <AlertCircle className="w-4 h-4 shrink-0 text-red-600" />
              <span>{errorMsg}</span>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4 text-xs">
            <div>
              <label className="font-medium text-[#5A3517] block mb-1">
                Email Address
              </label>
              <div className="relative">
                <Mail className="w-4 h-4 text-[#C5A477] absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="email"
                  required
                  placeholder="name@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full pl-9 pr-3 py-2.5 bg-[#FAF4ED] border border-[#DCC8A9] rounded-lg text-[#5A3517] focus:outline-none focus:border-[#C5A477]"
                />
              </div>
            </div>

            <div>
              <label className="font-medium text-[#5A3517] block mb-1">
                Password
              </label>
              <div className="relative">
                <Lock className="w-4 h-4 text-[#C5A477] absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type={showPassword ? 'text' : 'password'}
                  required
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full pl-9 pr-10 py-2.5 bg-[#FAF4ED] border border-[#DCC8A9] rounded-lg text-[#5A3517] focus:outline-none focus:border-[#C5A477]"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-[#7A4D27] hover:text-[#5A3517] p-0.5"
                  title={showPassword ? 'Hide password' : 'Show password'}
                >
                  <Eye className="w-4 h-4" />
                </button>
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className={`w-full py-3.5 bg-[#F3CD97] hover:bg-[#E8BE82] text-[#5A3517] font-semibold text-xs tracking-[0.2em] uppercase rounded-lg shadow-sm transition-all flex items-center justify-center gap-2 ${
                loading ? 'opacity-70 cursor-wait' : ''
              }`}
            >
              <span>{loading ? 'Authenticating...' : 'Sign In'}</span>
              {!loading && <ArrowRight className="w-4 h-4" />}
            </button>
          </form>

          <div className="text-center pt-2 border-t border-[#DCC8A9]/50 text-xs text-[#7A4D27]">
            New to ADORNE BY HEEBA?{' '}
            <Link
              to={`/register${redirect ? `?redirect=${encodeURIComponent(redirect)}` : ''}`}
              className="font-bold text-[#E98B50] hover:underline"
            >
              Create Account
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

