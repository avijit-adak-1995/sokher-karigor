import React, { useState } from 'react';
import {
  X,
  Ruler,
  MapPin,
  Sparkles,
  MessageCircle,
  CheckCircle2,
  Copy,
  Check,
  Phone,
} from 'lucide-react';
import ProductIllustration from './ProductIllustration';
import { WHATSAPP_CONFIG, buildWhatsAppUrl } from '../data/products';

export default function QuickViewModal({ product, onClose }) {
  const [copied, setCopied] = useState(false);

  if (!product) return null;

  const handleCopyNumber = () => {
    navigator.clipboard?.writeText(WHATSAPP_CONFIG.displayNumber);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#0C2117]/70 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="bg-[#FCFBF4] rounded-3xl max-w-3xl w-full max-h-[92vh] overflow-y-auto border border-[#E5DEC9] shadow-2xl p-6 sm:p-8 relative"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={onClose}
          aria-label="Close modal"
          className="absolute top-5 right-5 p-2 rounded-full bg-[#F5F1DF] hover:bg-[#EAB308] text-[#132A1E] transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="grid md:grid-cols-2 gap-8 items-start">
          {/* Left Visual */}
          <div className="space-y-4">
            <ProductIllustration type={product.illustrationType} className="w-full h-72" />
            <div className="p-4 rounded-2xl bg-[#F5F1DF] border border-[#E5DEC9] space-y-2 text-xs">
              <div className="flex items-center gap-2 text-[#153827] font-semibold">
                <MapPin className="w-4 h-4 shrink-0 text-[#2A6345]" />
                <span>Artisan Provenance</span>
              </div>
              <p className="text-[#132A1E]/75 leading-relaxed">{product.artisanOrigin}</p>
            </div>
          </div>

          {/* Right Specifications & WhatsApp Booking Box (No Cart / No Checkout) */}
          <div className="space-y-5">
            <div>
              <span className="text-xs font-bold uppercase tracking-widest text-[#2A6345]">
                {product.category}
              </span>
              <h2 className="font-editorial text-3xl font-bold text-[#132A1E] mt-1">
                {product.name}
              </h2>
              <div className="flex items-baseline gap-3 mt-2">
                <span className="text-2xl font-bold text-[#153827]">
                  ₹{product.price.toLocaleString('en-IN')}
                </span>
                <span className="text-sm text-[#132A1E]/45 line-through">
                  ₹{product.originalPrice.toLocaleString('en-IN')}
                </span>
              </div>
            </div>

            <p className="text-sm text-[#132A1E]/80 leading-relaxed">{product.description}</p>

            {/* Specs Grid */}
            <div className="grid grid-cols-2 gap-3 text-xs">
              <div className="p-3 rounded-xl bg-white border border-[#E5DEC9]">
                <span className="text-[#132A1E]/55 flex items-center gap-1 mb-1">
                  <Ruler className="w-3.5 h-3.5 text-[#EAB308]" /> Dimensions
                </span>
                <p className="font-semibold text-[#132A1E]">{product.dimensions}</p>
              </div>
              <div className="p-3 rounded-xl bg-white border border-[#E5DEC9]">
                <span className="text-[#132A1E]/55 flex items-center gap-1 mb-1">
                  <Sparkles className="w-3.5 h-3.5 text-[#2A6345]" /> Bamboo Species
                </span>
                <p className="font-semibold text-[#132A1E]">{product.bambooSpecies}</p>
              </div>
            </div>

            {/* Care Guide */}
            <div>
              <h4 className="text-xs font-bold uppercase tracking-wider text-[#132A1E] mb-2">
                Craft Care Guide
              </h4>
              <ul className="space-y-1.5">
                {product.careInstructions.map((item, idx) => (
                  <li key={idx} className="text-xs text-[#132A1E]/75 flex items-start gap-2">
                    <CheckCircle2 className="w-3.5 h-3.5 text-[#2A6345] shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Direct WhatsApp Booking Card */}
            <div className="p-4 rounded-2xl bg-[#0C2117] text-[#FCFBF4] border border-[#EAB308]/40 space-y-3">
              <div className="flex items-center justify-between gap-2">
                <div>
                  <p className="text-[11px] uppercase tracking-wider text-[#FACC15] font-bold">
                    Direct Studio Booking • No Online Checkout
                  </p>
                  <p className="text-xs text-[#FCFBF4]/80 mt-0.5">
                    To book this craft, contact our team directly on WhatsApp:
                  </p>
                </div>
              </div>

              <div className="flex items-center justify-between gap-2 px-3.5 py-2.5 rounded-xl bg-[#153827] border border-white/10">
                <span className="inline-flex items-center gap-2 text-sm font-bold text-[#FACC15]">
                  <Phone className="w-4 h-4" />
                  {WHATSAPP_CONFIG.displayNumber}
                </span>
                <button
                  type="button"
                  onClick={handleCopyNumber}
                  className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-white/10 hover:bg-white/20 text-[11px] font-semibold text-[#FCFBF4]"
                >
                  {copied ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-[#FACC15]" />
                      Copied
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" />
                      Copy
                    </>
                  )}
                </button>
              </div>

              <a
                href={buildWhatsAppUrl(product)}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-3.5 px-6 rounded-full bg-[#EAB308] hover:bg-[#FACC15] text-[#0C2117] font-bold text-sm inline-flex items-center justify-center gap-2 transition-colors shadow-md"
              >
                <MessageCircle className="w-4 h-4" />
                Book on WhatsApp Now
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
