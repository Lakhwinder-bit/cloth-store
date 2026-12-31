import { useState } from 'react';
import { Mail, MapPin, Clock } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import Button from '../components/ui/Button';

export default function ContactPage() {
  const { showToast } = useStore();
  const [form, setForm] = useState({ name: '', email: '', orderId: '', message: '' });

  const handleSubmit = (e) => {
    e.preventDefault();
    showToast('Message received. Our team replies within 24 hours.');
    setForm({ name: '', email: '', orderId: '', message: '' });
  };

  const inputCls =
    'w-full h-12 px-4 bg-white border border-[#D4D1C9] focus:border-[#0E0E0E] text-sm placeholder:text-[#9A9A96] focus:outline-none transition-colors';

  return (
    <div className="bg-white min-h-[80vh] pb-20">
      <div className="border-b border-[#E5E3DE] bg-[#F6F5F2]">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 py-10 sm:py-12">
          <p className="text-[10px] font-mono uppercase tracking-[0.22em] text-[#737373] mb-1.5">
            Client Support
          </p>
          <h1 className="font-display text-3xl sm:text-4xl font-bold uppercase">Contact Us</h1>
        </div>
      </div>

      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 py-12 grid grid-cols-1 lg:grid-cols-12 gap-10">
        <div className="lg:col-span-5 space-y-6">
          <p className="text-sm text-[#525252] leading-relaxed">
            Questions about sizing, orders, returns, or collaborations? Reach out directly to our Bengaluru studio team.
          </p>

          <div className="space-y-4 pt-2 text-sm">
            <div className="flex items-start gap-3">
              <Mail size={18} strokeWidth={1.6} className="mt-0.5 shrink-0" />
              <div>
                <p className="font-display text-xs font-bold uppercase tracking-[0.12em]">Email</p>
                <p className="text-[#525252] mt-0.5">support@arkivstudio.in</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <MapPin size={18} strokeWidth={1.6} className="mt-0.5 shrink-0" />
              <div>
                <p className="font-display text-xs font-bold uppercase tracking-[0.12em]">Studio</p>
                <p className="text-[#525252] mt-0.5">12th Main Indiranagar, Bengaluru 560038, KA</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <Clock size={18} strokeWidth={1.6} className="mt-0.5 shrink-0" />
              <div>
                <p className="font-display text-xs font-bold uppercase tracking-[0.12em]">Hours</p>
                <p className="text-[#525252] mt-0.5">Mon – Sat · 10:00 AM to 7:00 PM IST</p>
              </div>
            </div>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="lg:col-span-7 border border-[#E5E3DE] bg-[#F6F5F2]/50 p-6 sm:p-8 space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <input
              type="text"
              required
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              placeholder="Your name *"
              className={inputCls}
            />
            <input
              type="email"
              required
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              placeholder="Email address *"
              className={inputCls}
            />
          </div>
          <input
            type="text"
            value={form.orderId}
            onChange={(e) => setForm({ ...form, orderId: e.target.value })}
            placeholder="Order ID (optional, e.g. ARK-2612-8841)"
            className={inputCls}
          />
          <textarea
            required
            rows={5}
            value={form.message}
            onChange={(e) => setForm({ ...form, message: e.target.value })}
            placeholder="How can we help? *"
            className="w-full p-4 bg-white border border-[#D4D1C9] focus:border-[#0E0E0E] text-sm placeholder:text-[#9A9A96] focus:outline-none transition-colors resize-none"
          />
          <Button type="submit" variant="primary" size="lg">
            Send Message
          </Button>
        </form>
      </div>
    </div>
  );
}
