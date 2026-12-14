import React from 'react';
import { Gift, Building2, MessageCircle, Phone } from 'lucide-react';
import { WHATSAPP_CONFIG, buildWhatsAppUrl } from '../data/products';

export default function BulkOrderSection() {
  return (
    <section id="bulk" className="py-20 bg-[#F5F1DF] border-t border-[#E5DEC9]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-12 gap-12 items-center">
          {/* Left Pitch */}
          <div className="lg:col-span-7 space-y-6">
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#2A6345]">
              Bespoke Commissions & Bulk Orders
            </span>
            <h2 className="font-editorial text-3xl sm:text-5xl font-bold text-[#132A1E] leading-tight">
              Custom Laser-Engraved Bamboo Hampers for Events & Brands.
            </h2>
            <p className="text-sm sm:text-base text-[#132A1E]/75 leading-relaxed">
              Looking for meaningful plastic-free corporate gifts, wedding favors, or custom
              architectural bamboo lamps? Message our team directly on WhatsApp for custom
              dimensions, Kalka motif carvings, and brand monograms.
            </p>

            <div className="grid sm:grid-cols-2 gap-4 pt-2">
              <div className="p-4 rounded-2xl bg-[#FCFBF4] border border-[#E5DEC9] flex items-start gap-3">
                <Building2 className="w-5 h-5 text-[#2A6345] shrink-0 mt-0.5" />
                <div>
                  <h4 className="text-sm font-bold text-[#132A1E]">Corporate Hampers</h4>
                  <p className="text-xs text-[#132A1E]/65 mt-1">
                    Custom brand engraving on flasks, desk caddies & tea chests.
                  </p>
                </div>
              </div>
              <div className="p-4 rounded-2xl bg-[#FCFBF4] border border-[#E5DEC9] flex items-start gap-3">
                <Gift className="w-5 h-5 text-[#EAB308] shrink-0 mt-0.5" />
                <div>
                  <h4 className="text-sm font-bold text-[#132A1E]">Wedding & Festive Favors</h4>
                  <p className="text-xs text-[#132A1E]/65 mt-1">
                    Hand-tied jute ribbons with personalized artisan story cards.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Direct WhatsApp Contact Card */}
          <div className="lg:col-span-5">
            <div className="bg-[#0C2117] text-[#FCFBF4] rounded-3xl p-7 sm:p-9 border border-[#EAB308]/40 shadow-xl space-y-6">
              <div className="space-y-2">
                <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#FACC15]">
                  Direct Studio Desk
                </span>
                <h3 className="font-editorial text-3xl font-bold">
                  Book or Enquire via WhatsApp
                </h3>
                <p className="text-xs sm:text-sm text-[#FCFBF4]/75 leading-relaxed">
                  We currently accept all product bookings and custom orders personally on
                  WhatsApp so our artisans can confirm stock and customization directly.
                </p>
              </div>

              <div className="p-4 rounded-2xl bg-[#153827] border border-white/10 flex items-center gap-3">
                <Phone className="w-5 h-5 text-[#FACC15] shrink-0" />
                <div>
                  <p className="text-[11px] text-[#FCFBF4]/60">Official WhatsApp Number</p>
                  <p className="text-lg font-bold text-[#FACC15]">
                    {WHATSAPP_CONFIG.displayNumber}
                  </p>
                </div>
              </div>

              <a
                href={buildWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-4 px-6 rounded-full bg-[#EAB308] hover:bg-[#FACC15] text-[#0C2117] font-bold text-sm inline-flex items-center justify-center gap-2 transition-colors shadow-md"
              >
                <MessageCircle className="w-4 h-4" />
                Message Us on WhatsApp
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
