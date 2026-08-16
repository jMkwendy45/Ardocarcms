import React from 'react';
import { ShieldCheck, Phone, MessageSquare, MapPin, Share2 } from 'lucide-react';
import { Button } from '../ui/Button';

export const SellerCard = ({ seller, onContactClick }) => {
  if (!seller) return null;

  const cleanPhone = (seller.whatsapp || seller.phone || '').replace(/[^0-9]/g, '');
  const whatsappUrl = `https://wa.me/${cleanPhone}?text=${encodeURIComponent(`Hello ${seller.businessName}, I am interested in your vehicle listing on Ardo Cars.`)}`;
  const facebookUrl = seller.facebook ? `https://facebook.com/${seller.facebook}` : `https://facebook.com/ardocarsng`;
  const instagramUrl = seller.instagram ? `https://instagram.com/${seller.instagram}` : `https://instagram.com/ardocars_official`;

  return (
    <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-5">
      
      {/* Dealer Info */}
      <div className="flex items-center gap-4 pb-4 border-b border-slate-100">
        <img
          src={seller.businessLogo || 'https://images.unsplash.com/photo-1560179707-f14e90ef3623?w=150&auto=format&fit=crop&q=80'}
          alt={seller.businessName}
          className="w-14 h-14 rounded-2xl object-cover border border-slate-200 shadow-sm"
        />
        <div>
          <h4 className="font-bold text-slate-900 text-base flex items-center gap-1.5">
            {seller.businessName}
            {seller.verificationStatus === 'APPROVED' && (
              <ShieldCheck className="w-4 h-4 text-emerald-500" title="Verified Car Dealer" />
            )}
          </h4>
          <p className="text-xs text-slate-500 flex items-center gap-1 mt-0.5">
            <MapPin className="w-3.5 h-3.5 text-slate-400" />{seller.businessAddress || 'Lagos, Nigeria'}
          </p>
        </div>
      </div>

      {/* Main Direct Actions */}
      <div className="space-y-2.5">
        {/* WhatsApp Direct Button */}
        <a href={whatsappUrl} target="_blank" rel="noopener noreferrer" className="block">
          <Button variant="primary" className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-bold gap-2">
            <span className="text-lg">💬</span> Chat on WhatsApp
          </Button>
        </a>

        {/* In-App Direct Message */}
        <Button variant="primary" className="w-full bg-ardo-blueAccent hover:bg-blue-700 text-white font-bold" onClick={onContactClick}>
          <MessageSquare className="w-4 h-4" /> Send In-App Message
        </Button>

        {/* Phone Call */}
        <a href={`tel:${seller.phone || '+2348012345678'}`} className="block">
          <Button variant="outline" className="w-full font-bold text-slate-800 border-slate-300">
            <Phone className="w-4 h-4 text-emerald-600" /> Call Seller ({seller.phone})
          </Button>
        </a>
      </div>

      {/* Social Media Connections */}
      <div className="pt-3 border-t border-slate-100 space-y-2">
        <span className="text-[11px] font-extrabold uppercase text-slate-400 tracking-wider block">Connect on Social Media</span>
        <div className="grid grid-cols-2 gap-2 text-xs font-bold">
          <a
            href={facebookUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-2 p-2.5 rounded-xl bg-blue-50 text-blue-700 hover:bg-blue-100 border border-blue-200 transition-colors"
          >
            <span className="text-base">📘</span> Facebook
          </a>
          <a
            href={instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-2 p-2.5 rounded-xl bg-pink-50 text-pink-700 hover:bg-pink-100 border border-pink-200 transition-colors"
          >
            <span className="text-base">📸</span> Instagram
          </a>
        </div>
      </div>

    </div>
  );
};
