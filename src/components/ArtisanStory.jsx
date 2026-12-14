import React from 'react';
import { IMPACT_STATS } from '../data/products';
import { Flame, Scissors, Droplets } from 'lucide-react';

export default function ArtisanStory() {
  const steps = [
    {
      icon: Flame,
      title: '1. Harvest & Smoke Seasoning',
      desc: 'Mature 4-year-old culms are sustainably harvested and seasoned over natural wood smoke to remove starches without toxic chemicals.',
    },
    {
      icon: Scissors,
      title: '2. Hand Splitting & Flame Bending',
      desc: 'Artisans hand-split strips to millimeter precision and heat-bend structural curves—like our signature Kalka boat silhouettes—over controlled embers.',
    },
    {
      icon: Droplets,
      title: '3. Cold-Pressed Beeswax Finish',
      desc: 'Every surface is hand-sanded smooth and buffed with raw forest beeswax and cold-pressed oil for a warm, water-resistant satin glow.',
    },
  ];

  return (
    <section id="story" className="py-20 bg-[#0C2117] text-[#FCFBF4]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        {/* Top Narrative */}
        <div className="grid lg:grid-cols-12 gap-10 items-end">
          <div className="lg:col-span-7 space-y-4">
            <span className="text-xs font-bold uppercase tracking-[0.22em] text-[#EAB308]">
              Why Bamboo • The Green Gold Movement
            </span>
            <h2 className="font-editorial text-3xl sm:text-5xl font-bold leading-tight">
              Replacing Single-Use Plastic with Regenerative Craftsmanship.
            </h2>
          </div>
          <p className="lg:col-span-5 text-sm sm:text-base text-[#FCFBF4]/75 leading-relaxed">
            Bamboo absorbs 35% more carbon dioxide than equivalent hardwood stands and
            regenerates from its own root network after harvest. By partnering directly
            with rural craftspeople, every piece preserves indigenous joinery while
            sustaining village economies.
          </p>
        </div>

        {/* Impact Metrics Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {IMPACT_STATS.map((stat, idx) => (
            <div
              key={idx}
              className="p-6 rounded-2xl bg-[#153827] border border-[#EAB308]/20"
            >
              <p className="font-editorial text-4xl font-bold text-[#FACC15]">{stat.value}</p>
              <p className="text-sm font-semibold text-white mt-2">{stat.label}</p>
              <p className="text-xs text-[#FCFBF4]/70 mt-1 leading-relaxed">{stat.detail}</p>
            </div>
          ))}
        </div>

        {/* 3-Step Craftsmanship Process */}
        <div id="process" className="pt-8 border-t border-white/10">
          <h3 className="font-editorial text-2xl sm:text-3xl font-bold mb-8 text-center">
            From Forest Culm to Heirloom Object
          </h3>
          <div className="grid md:grid-cols-3 gap-6">
            {steps.map((step, idx) => {
              const Icon = step.icon;
              return (
                <div
                  key={idx}
                  className="p-6 rounded-2xl bg-[#153827]/85 border border-white/10 space-y-3"
                >
                  <div className="w-11 h-11 rounded-xl bg-[#EAB308]/20 text-[#FACC15] flex items-center justify-center">
                    <Icon className="w-5 h-5" />
                  </div>
                  <h4 className="font-editorial text-xl font-bold text-white">{step.title}</h4>
                  <p className="text-xs sm:text-sm text-[#FCFBF4]/75 leading-relaxed">
                    {step.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
