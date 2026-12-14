import React, { useState } from 'react';
import { MessageCircle, Search, Sprout, Menu, X } from 'lucide-react';
import { WHATSAPP_CONFIG, buildWhatsAppUrl } from '../data/products';

export default function Navbar({
  searchQuery,
  onSearchChange,
}) {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 bg-[#0C2117]/95 backdrop-blur-md border-b border-[#EAB308]/20 text-[#FCFBF4]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between gap-4">
        {/* Brand Wordmark */}
        <a href="#" className="flex items-center gap-3 group">
          <div className="w-10 h-10 rounded-xl bg-[#EAB308]/15 border border-[#EAB308]/45 text-[#EAB308] flex items-center justify-center group-hover:bg-[#EAB308] group-hover:text-[#0C2117] transition-colors">
            <Sprout className="w-5 h-5" />
          </div>
          <div>
            <span className="font-editorial text-2xl font-bold tracking-tight text-[#FCFBF4] block leading-none">
              Sokher Karigor
            </span>
            <span className="text-[10px] uppercase tracking-[0.24em] text-[#EAB308] font-semibold">
              Bamboo Atelier
            </span>
          </div>
        </a>

        {/* Navigation Links including Team */}
        <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-[#FCFBF4]/85">
          <a href="#catalog" className="hover:text-[#EAB308] transition-colors">
            Shop Products
          </a>
          <a href="#story" className="hover:text-[#EAB308] transition-colors">
            Artisan Story
          </a>
          <a href="#team" className="hover:text-[#EAB308] transition-colors">
            Team
          </a>
          <a href="#bulk" className="hover:text-[#EAB308] transition-colors">
            Custom Orders
          </a>
        </nav>

        {/* Search & Direct WhatsApp Booking CTA (No Cart/Checkout) */}
        <div className="flex items-center gap-3">
          <div className="relative hidden lg:block">
            <Search className="w-4 h-4 text-[#FCFBF4]/45 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              placeholder="Search crafts..."
              className="pl-9 pr-4 py-2 w-48 rounded-full bg-white/10 border border-white/15 text-xs text-[#FCFBF4] placeholder:text-[#FCFBF4]/45 focus:outline-none focus:border-[#EAB308] transition-all"
            />
          </div>

          <a
            href={buildWhatsAppUrl()}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-[#EAB308] hover:bg-[#FACC15] text-[#0C2117] transition-colors text-xs sm:text-sm font-bold shadow-sm"
          >
            <MessageCircle className="w-4 h-4" />
            <span className="hidden sm:inline">WhatsApp: {WHATSAPP_CONFIG.displayNumber}</span>
            <span className="sm:hidden">WhatsApp</span>
          </a>

          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="md:hidden p-2 rounded-lg text-[#FCFBF4] hover:bg-white/10"
            aria-label="Toggle menu"
          >
            {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown */}
      {mobileOpen && (
        <div className="md:hidden bg-[#0C2117] border-b border-white/10 px-4 pt-3 pb-5 space-y-3">
          <div className="relative">
            <Search className="w-4 h-4 text-[#FCFBF4]/45 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              placeholder="Search crafts..."
              className="pl-9 pr-4 py-2 w-full rounded-full bg-white/10 border border-white/15 text-sm text-[#FCFBF4] focus:outline-none focus:border-[#EAB308]"
            />
          </div>
          <nav className="flex flex-col gap-1.5 text-sm font-medium pt-1">
            <a href="#catalog" onClick={() => setMobileOpen(false)} className="py-2 px-3 rounded-lg hover:bg-white/10">
              Shop Products
            </a>
            <a href="#story" onClick={() => setMobileOpen(false)} className="py-2 px-3 rounded-lg hover:bg-white/10">
              Artisan Story
            </a>
            <a href="#team" onClick={() => setMobileOpen(false)} className="py-2 px-3 rounded-lg hover:bg-white/10">
              Team
            </a>
            <a href="#bulk" onClick={() => setMobileOpen(false)} className="py-2 px-3 rounded-lg hover:bg-white/10">
              Custom Orders
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
