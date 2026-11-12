import React, { useState } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import LotusLogo from '../components/common/LotusLogo';
import { ArrowRight, User, Mail, Lock, Phone, AlertCircle, ShieldCheck } from '../components/common/Icons';
import { useAuth } from '../context/AuthContext';

export default function RegisterPage() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    phone: '',
    street: '',
    city: '',
    state: 'Lagos'
  });

  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState(null);

  const { register } = useAuth();
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const redirectParam = searchParams.get('redirect');
  const redirect = (redirectParam && redirectParam !== '/profile') ? redirectParam : '/shop';

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrorMsg(null);
    setLoading(true);

    const payload = {
      name: formData.name,
      email: formData.email,
      password: formData.password,
      phone: formData.phone,
      shippingAddress: {
        street: formData.street,
        city: formData.city,
        state: formData.state,
        country: 'Nigeria'
      }
    };

    const result = await register(payload);
    setLoading(false);

    if (result?.success) {
      navigate(redirect);
    } else {
      setErrorMsg(result?.error || 'Registration failed. Please check your details.');
    }
  };

  return (
    <div className="min-h-screen bg-[#FAF4ED] py-12 sm:py-20 flex items-center justify-center border-b border-[#DCC8A9]/50">
      <div className="max-w-lg w-full mx-4">
        <div className="bg-[#FFF9F1] rounded-2xl border border-[#DCC8A9] p-8 sm:p-10 shadow-lux space-y-6">
          <div className="text-center space-y-2">
            <LotusLogo variant="stacked" size="md" className="mx-auto" />
            <h1 className="font-serif text-2xl text-[#5A3517] pt-2">
              Create Customer Account
            </h1>
            <p className="text-xs text-[#7A4D27] font-light">
              Join the ADORNE Circle to save your favorite jewelry, track orders, and experience personalized Adorne care.
            </p>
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
                Full Name *
              </label>
              <div className="relative">
                <User className="w-4 h-4 text-[#C5A477] absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  name="name"
                  required
                  placeholder="e.g. Amina Al-Mansoor"
                  value={formData.name}
                  onChange={handleChange}
                  className="w-full pl-9 pr-3 py-2 bg-[#FAF4ED] border border-[#DCC8A9] rounded-lg text-[#5A3517] focus:outline-none focus:border-[#C5A477]"
                />
              </div>
            </div>

            <div>
              <label className="font-medium text-[#5A3517] block mb-1">
                Email Address *
              </label>
              <div className="relative">
                <Mail className="w-4 h-4 text-[#C5A477] absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="email"
                  name="email"
                  required
                  placeholder="name@example.com"
                  value={formData.email}
                  onChange={handleChange}
                  className="w-full pl-9 pr-3 py-2 bg-[#FAF4ED] border border-[#DCC8A9] rounded-lg text-[#5A3517] focus:outline-none focus:border-[#C5A477]"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="font-medium text-[#5A3517] block mb-1">
                  Password (min 6 chars) *
                </label>
                <div className="relative">
                  <Lock className="w-4 h-4 text-[#C5A477] absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    type="password"
                    name="password"
                    required
                    minLength={6}
                    placeholder="••••••••"
                    value={formData.password}
                    onChange={handleChange}
                    className="w-full pl-9 pr-3 py-2 bg-[#FAF4ED] border border-[#DCC8A9] rounded-lg text-[#5A3517] focus:outline-none focus:border-[#C5A477]"
                  />
                </div>
              </div>

              <div>
                <label className="font-medium text-[#5A3517] block mb-1">
                  Phone Number *
                </label>
                <div className="relative">
                  <Phone className="w-4 h-4 text-[#C5A477] absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    type="tel"
                    name="phone"
                    required
                    placeholder="+234 706 422 6765"
                    value={formData.phone}
                    onChange={handleChange}
                    className="w-full pl-9 pr-3 py-2 bg-[#FAF4ED] border border-[#DCC8A9] rounded-lg text-[#5A3517] focus:outline-none focus:border-[#C5A477]"
                  />
                </div>
              </div>
            </div>

            <div>
              <label className="font-medium text-[#5A3517] block mb-1">
                Default Delivery Address
              </label>
              <input
                type="text"
                name="street"
                placeholder="14 Admiralty Way, Lekki Phase 1"
                value={formData.street}
                onChange={handleChange}
                className="w-full p-2 bg-[#FAF4ED] border border-[#DCC8A9] rounded-lg text-[#5A3517] focus:outline-none focus:border-[#C5A477]"
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="font-medium text-[#5A3517] block mb-1">
                  City
                </label>
                <input
                  type="text"
                  name="city"
                  placeholder="Lekki"
                  value={formData.city}
                  onChange={handleChange}
                  className="w-full p-2 bg-[#FAF4ED] border border-[#DCC8A9] rounded-lg text-[#5A3517] focus:outline-none focus:border-[#C5A477]"
                />
              </div>

              <div>
                <label className="font-medium text-[#5A3517] block mb-1">
                  State
                </label>
                <select
                  name="state"
                  value={formData.state}
                  onChange={handleChange}
                  className="w-full p-2 bg-[#FAF4ED] border border-[#DCC8A9] rounded-lg text-[#5A3517] focus:outline-none focus:border-[#C5A477]"
                >
                  <option value="Lagos">Lagos</option>
                  <option value="Osun">Osun</option>
                  <option value="Oyo">Oyo</option>
                  <option value="Ogun">Ogun</option>
                  <option value="Other Nigeria">Other Nigerian State</option>
                </select>
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className={`w-full py-3.5 bg-[#F3CD97] hover:bg-[#E8BE82] text-[#5A3517] font-semibold text-xs tracking-[0.2em] uppercase rounded-lg shadow-sm transition-all flex items-center justify-center gap-2 ${
                loading ? 'opacity-70 cursor-wait' : ''
              }`}
            >
              <span>{loading ? 'Creating Account...' : 'Register Account'}</span>
              {!loading && <ArrowRight className="w-4 h-4" />}
            </button>
          </form>

          <div className="text-center pt-2 border-t border-[#DCC8A9]/50 text-xs text-[#7A4D27]">
            Already have an account?{' '}
            <Link
              to={`/login${redirect ? `?redirect=${encodeURIComponent(redirect)}` : ''}`}
              className="font-bold text-[#E98B50] hover:underline"
            >
              Sign In
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

