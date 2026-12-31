import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { authService } from '../services/authService';
import { useStore } from '../context/StoreContext';
import { BRAND_IMAGES } from '../data/mockData';
import Button from '../components/ui/Button';
import { cn } from '../utils/formatters';

export default function LoginPage() {
  const [mode, setMode] = useState('login');
  const [form, setForm] = useState({ name: '', email: '', phone: '', password: '' });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const { loginUser } = useStore();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      const res =
        mode === 'login'
          ? await authService.login({ email: form.email, password: form.password })
          : await authService.register(form);
      loginUser(res.user, res.token);
      navigate('/account');
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const inputCls =
    'w-full h-12 px-4 bg-white border border-[#D4D1C9] focus:border-[#0E0E0E] text-sm placeholder:text-[#9A9A96] focus:outline-none transition-colors';

  return (
    <div className="min-h-[82vh] grid grid-cols-1 lg:grid-cols-12 bg-white">
      {/* Editorial Image Side */}
      <div className="hidden lg:block lg:col-span-6 relative bg-[#111111] overflow-hidden">
        <img
          src={BRAND_IMAGES.jacketEditorial}
          alt="ARKIV streetwear"
          className="w-full h-full object-cover object-center opacity-85"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent flex flex-col justify-end p-14 text-white">
          <p className="text-[10px] font-mono uppercase tracking-[0.24em] text-[#C2B59F] mb-2">
            Archive Membership
          </p>
          <h2 className="font-display text-4xl font-bold uppercase leading-tight">
            Unlock Early Drops &<br />Private Restocks.
          </h2>
        </div>
      </div>

      {/* Form Side */}
      <div className="lg:col-span-6 flex items-center justify-center px-4 sm:px-8 py-14">
        <div className="w-full max-w-md space-y-7">
          <div>
            <p className="text-[10px] font-mono uppercase tracking-[0.22em] text-[#737373] mb-1.5">
              ARKIV Account
            </p>
            <h1 className="font-display text-3xl font-bold uppercase">
              {mode === 'login' ? 'Sign In' : 'Create Account'}
            </h1>
          </div>

          <div className="grid grid-cols-2 border border-[#E5E3DE]">
            {['login', 'register'].map((m) => (
              <button
                key={m}
                type="button"
                onClick={() => {
                  setMode(m);
                  setError('');
                }}
                className={cn(
                  'h-11 text-[11px] font-display font-semibold uppercase tracking-[0.14em] transition-colors',
                  mode === m ? 'bg-[#0E0E0E] text-white' : 'bg-white text-[#525252]'
                )}
              >
                {m === 'login' ? 'Sign In' : 'Register'}
              </button>
            ))}
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            {mode === 'register' && (
              <>
                <input
                  type="text"
                  required
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  placeholder="Full name"
                  className={inputCls}
                />
                <input
                  type="tel"
                  value={form.phone}
                  onChange={(e) => setForm({ ...form, phone: e.target.value })}
                  placeholder="Mobile number (optional)"
                  className={inputCls}
                />
              </>
            )}
            <input
              type="email"
              required
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              placeholder="Email address"
              className={inputCls}
            />
            <input
              type="password"
              required
              value={form.password}
              onChange={(e) => setForm({ ...form, password: e.target.value })}
              placeholder="Password"
              className={inputCls}
            />

            {error && <p className="text-xs text-[#A64B2A]">{error}</p>}

            <Button type="submit" variant="primary" size="lg" fullWidth loading={loading}>
              {mode === 'login' ? 'Sign In' : 'Join Archive'}
            </Button>
          </form>

          <p className="text-[11px] text-[#737373] text-center">
            Demo mode active — enter any email & password to explore Account & Orders.
          </p>
        </div>
      </div>
    </div>
  );
}
