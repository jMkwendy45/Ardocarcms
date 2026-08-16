import React, { useState } from 'react';

export const GalleryViewer = ({ images = [] }) => {
  const [selected, setSelected] = useState(0);
  const fallback = 'https://images.unsplash.com/photo-1621007947382-bb3c3994e3fb?w=800&auto=format&fit=crop&q=80';
  const gallery = images.length > 0 ? images : [fallback];

  return (
    <div className="space-y-3">
      <div className="relative aspect-[16/10] rounded-3xl overflow-hidden bg-slate-900 border border-slate-200 shadow-xl">
        <img
          src={gallery[selected]}
          onError={(e) => { e.target.src = fallback; }}
          alt="Vehicle detail main"
          className="w-full h-full object-cover transition-opacity duration-300"
        />
      </div>

      {gallery.length > 1 && (
        <div className="flex gap-2 overflow-x-auto pb-2">
          {gallery.map((img, i) => (
            <button
              key={i}
              onClick={() => setSelected(i)}
              className={`relative w-24 h-16 rounded-2xl overflow-hidden border-2 transition-all flex-shrink-0 ${selected === i ? 'border-ardo-blueAccent ring-4 ring-blue-500/20 scale-105' : 'border-slate-200 opacity-70 hover:opacity-100'}`}
            >
              <img
                src={img}
                onError={(e) => { e.target.src = fallback; }}
                alt={`Thumbnail ${i + 1}`}
                className="w-full h-full object-cover"
              />
            </button>
          ))}
        </div>
      )}
    </div>
  );
};
