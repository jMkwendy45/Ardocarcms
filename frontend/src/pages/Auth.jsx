import React, { useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { Car, Building2, User, Lock, Mail, Phone, ShieldCheck } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { Input } from '../components/ui/Input';
import { Button } from '../components/ui/Button';

export const Auth = ({ initialMode = 'login' }) => {
  const [searchParams] = useSearchParams();
  const mode = searchParams.get('mode') || initialMode; // 'login' | 'customer-register' | 'dealer-register'
  const [activeTab, setActiveTab] = useState(mode);

  const { login, registerCustomer, registerBusiness } = useAuth();
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: '', email: '', phone: '', password: '', businessName: '', businessAddress: '', businessDescription: ''
  });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      if (activeTab === 'login') {
        const res = await login(formData.email, formData.password);
        if (res.user.role === 'ADMIN') navigate('/admin/dashboard');
        else if (res.user.role === 'BUSINESS') navigate('/business/dashboard');
        else navigate('/customer/dashboard');
      } else if (activeTab === 'customer-register') {
        await registerCustomer({ name: formData.name, email: formData.email, phone: formData.phone, password: formData.password });
        navigate('/customer/dashboard');
      } else if (activeTab === 'dealer-register') {
        await registerBusiness(formData);
        navigate('/business/dashboard');
      }
    } catch (err) {
      setError(err.response?.data?.error || 'Authentication error. Please check your details.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-[80vh] flex items-center justify-center px-4 py-12">
      <div className="w-full max-w-md bg-white p-8 rounded-3xl border border-slate-200 shadow-xl space-y-6">
        
        {/* Header Logo */}
        <div className="text-center space-y-2">
          <div className="w-12 h-12 rounded-2xl bg-brand-600 flex items-center justify-center text-white mx-auto shadow-lg shadow-brand-500/20">
            <Car className="w-6 h-6" />
          </div>
          <h2 className="text-2xl font-extrabold text-slate-900">
            {activeTab === 'login' && 'Welcome Back'}
            {activeTab === 'customer-register' && 'Create Buyer Account'}
            {activeTab === 'dealer-register' && 'Register Car Dealership'}
          </h2>
          <p className="text-xs text-slate-500">Access Nigeria's premier vehicle marketplace platform</p>
        </div>

        {/* Tab Selection */}
        <div className="flex bg-slate-100 p-1 rounded-xl text-xs font-bold text-slate-600">
          <button onClick={() => setActiveTab('login')} className={`flex-1 py-2 rounded-lg transition-all ${activeTab === 'login' ? 'bg-white text-slate-900 shadow-sm' : 'hover:text-slate-900'}`}>
            Sign In
          </button>
          <button onClick={() => setActiveTab('customer-register')} className={`flex-1 py-2 rounded-lg transition-all ${activeTab === 'customer-register' ? 'bg-white text-slate-900 shadow-sm' : 'hover:text-slate-900'}`}>
            Buyer Account
          </button>
          <button onClick={() => setActiveTab('dealer-register')} className={`flex-1 py-2 rounded-lg transition-all ${activeTab === 'dealer-register' ? 'bg-white text-slate-900 shadow-sm' : 'hover:text-slate-900'}`}>
            Car Dealer
          </button>
        </div>

        {error && <div className="p-3 bg-rose-50 border border-rose-200 text-rose-700 text-xs rounded-xl font-medium">{error}</div>}

        <form onSubmit={handleSubmit} className="space-y-3">
          {activeTab !== 'login' && (
            <Input label="Full Name" icon={User} required placeholder="Chidi Okafor" value={formData.name} onChange={e => setFormData({ ...formData, name: e.target.value })} />
          )}

          {activeTab === 'dealer-register' && (
            <>
              <Input label="Business / Dealership Name" icon={Building2} required placeholder="AutoHub Nigeria Ltd" value={formData.businessName} onChange={e => setFormData({ ...formData, businessName: e.target.value })} />
              <Input label="Business Address" placeholder="15 Victoria Island Expressway, Lagos" value={formData.businessAddress} onChange={e => setFormData({ ...formData, businessAddress: e.target.value })} />
            </>
          )}

          <Input label="Email Address" icon={Mail} type="email" required placeholder="name@domain.com" value={formData.email} onChange={e => setFormData({ ...formData, email: e.target.value })} />
          <Input label="Phone Number" icon={Phone} required placeholder="+234 800 000 0000" value={formData.phone} onChange={e => setFormData({ ...formData, phone: e.target.value })} />
          <Input label="Password" icon={Lock} type="password" required placeholder="••••••••" value={formData.password} onChange={e => setFormData({ ...formData, password: e.target.value })} />

          <Button variant="primary" className="w-full h-11 mt-2" disabled={loading}>
            {loading ? 'Processing...' : activeTab === 'login' ? 'Sign In to Account' : activeTab === 'dealer-register' ? 'Register Business for Approval' : 'Create Buyer Account'}
          </Button>
        </form>

        {/* Quick Credentials Info Box for Testing */}
        {/* <div className="pt-4 border-t border-slate-100 text-[11px] text-slate-400 bg-slate-50 p-3 rounded-xl space-y-1">
          <p className="font-bold text-slate-700 uppercase">Demo Login Accounts:</p>
          <p>• Admin: <span className="font-semibold text-slate-900">admin@ardocars.com</span> / admin123</p>
          <p>• Dealer: <span className="font-semibold text-slate-900">dealer@autohub.com</span> / dealer123</p>
          <p>• Customer: <span className="font-semibold text-slate-900">john@gmail.com</span> / customer123</p>
        </div> */}

      </div>
    </div>
  );
};
