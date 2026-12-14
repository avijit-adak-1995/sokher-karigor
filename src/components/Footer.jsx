import React from 'react';
import { Sprout, Mail, MapPin, MessageCircle } from 'lucide-react';
import { WHATSAPP_CONFIG, buildWhatsAppUrl } from '../data/products';

export default function Footer() {
  return (
    <footer className="bg-[#0C2117] text-[#FCFBF4]/80 pt-16 pb-10 border-t border-[#EAB308]/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-4 gap-10 pb-12 border-b border-white/10">
          <div className="md:col-span-2 space-y-4">
            <div className="flex items-center gap-2.5">
              <Sprout className="w-6 h-6 text-[#EAB308]" />
              <span className="font-editorial text-2xl font-bold text-white">
                Sokher Karigor Bamboo Atelier
              </span>
            </div>
            <p className="text-xs sm:text-sm text-[#FCFBF4]/65 max-w-md leading-relaxed">
              Celebrating India’s living bamboo heritage. Every purchase sustains rural
              artisan families, promotes regenerative agro-forestry, and keeps single-use
              plastics out of landfills.
            </p>
          </div>

          <div className="space-y-3 text-xs">
            <h4 className="font-bold uppercase tracking-wider text-white">Explore</h4>
            <ul className="space-y-2 text-[#FCFBF4]/65">
              <li><a href="#catalog" className="hover:text-[#EAB308]">Shop Products</a></li>
              <li><a href="#story" className="hover:text-[#EAB308]">Artisan Story</a></li>
              <li><a href="#team" className="hover:text-[#EAB308]">Our Team (3)</a></li>
              <li><a href="#bulk" className="hover:text-[#EAB308]">Custom & Bulk Orders</a></li>
            </ul>
          </div>

          <div className="space-y-3 text-xs">
            <h4 className="font-bold uppercase tracking-wider text-white">WhatsApp Booking Desk</h4>
            <ul className="space-y-2.5 text-[#FCFBF4]/65">
              <li className="flex items-start gap-2">
                <MapPin className="w-4 h-4 text-[#EAB308] shrink-0" />
                <span>Santiniketan & Kolkata Craft Hub, West Bengal, India</span>
              </li>
              <li className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-[#EAB308] shrink-0" />
                <span>studio@Sokher Karigor.in</span>
              </li>
              <li>
                <a
                  href={buildWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-[#FACC15] font-bold hover:underline"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>{WHATSAPP_CONFIG.displayNumber}</span>
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#FCFBF4]/50">
          <p>© {new Date().getFullYear()} Sokher Karigor Bamboo Atelier. All rights reserved.</p>
          <p>Handcrafted with Pride in India • Book Directly via WhatsApp</p>
        </div>
      </div>
    </footer>
  );
}
