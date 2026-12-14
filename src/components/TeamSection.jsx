import React from 'react';
import { TEAM_MEMBERS, WHATSAPP_CONFIG, buildWhatsAppUrl } from '../data/products';
import { MessageCircle, Sparkles } from 'lucide-react';

export default function TeamSection() {
  return (
    <section id="team" className="py-20 bg-[#FCFBF4] border-t border-[#E5DEC9]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto space-y-3">
          <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.22em] text-[#2A6345]">
            <Sparkles className="w-3.5 h-3.5 text-[#EAB308]" />
            Meet Our Studio Team
          </span>
          <h2 className="font-editorial text-3xl sm:text-5xl font-bold text-[#132A1E]">
            The Hands & Minds Behind Sokher Karigor
          </h2>
          <p className="text-xs sm:text-sm text-[#132A1E]/70 leading-relaxed">
            Our 3-member core studio team works directly with rural bamboo artisans and
            assists every customer personally on WhatsApp for bookings and custom orders.
          </p>
        </div>

        {/* 3 Team Cards */}
        <div className="grid md:grid-cols-3 gap-7">
          {TEAM_MEMBERS.map((member) => (
            <article
              key={member.id}
              className="bg-white rounded-3xl p-7 border border-[#E5DEC9] hover:border-[#EAB308] hover:shadow-xl transition-all flex flex-col justify-between space-y-6"
            >
              <div className="space-y-4">
                <div className="flex items-center gap-4">
                  <div className="w-14 h-14 rounded-2xl bg-[#0C2117] border-2 border-[#EAB308] text-[#FACC15] font-editorial text-xl font-bold flex items-center justify-center shrink-0">
                    {member.initials}
                  </div>
                  <div>
                    <h3 className="font-editorial text-2xl font-bold text-[#132A1E] leading-tight">
                      {member.name}
                    </h3>
                    <p className="text-xs font-semibold text-[#2A6345] mt-0.5">
                      {member.role}
                    </p>
                  </div>
                </div>

                <div className="px-3.5 py-2 rounded-xl bg-[#F5F1DF] border border-[#E5DEC9] text-[11px] font-semibold text-[#153827]">
                  Focus: {member.specialty}
                </div>

                <p className="text-xs sm:text-sm text-[#132A1E]/75 leading-relaxed">
                  {member.bio}
                </p>
              </div>

              <div className="pt-4 border-t border-[#F5F1DF] flex items-center justify-between text-xs">
                <span className="text-[#132A1E]/55 font-medium">WhatsApp Desk</span>
                <a
                  href={buildWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 font-bold text-[#153827] hover:text-[#2A6345]"
                >
                  <MessageCircle className="w-3.5 h-3.5 text-[#EAB308]" />
                  {WHATSAPP_CONFIG.displayNumber}
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
