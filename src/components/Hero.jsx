import React, { useState, useRef } from 'react';
import { ArrowDownRight, Play, Pause, Sparkles, MessageCircle } from 'lucide-react';
import { WHATSAPP_CONFIG, buildWhatsAppUrl } from '../data/products';

export default function Hero({ onExploreClick }) {
  const [isPlaying, setIsPlaying] = useState(true);
  const [useVideoElement, setUseVideoElement] = useState(true);
  const videoRef = useRef(null);

  const togglePlayback = () => {
    if (useVideoElement && videoRef.current) {
      if (isPlaying) {
        videoRef.current.pause();
        setIsPlaying(false);
      } else {
        videoRef.current.play();
        setIsPlaying(true);
      }
    } else {
      setIsPlaying(!isPlaying);
    }
  };

  return (
    <section className="relative min-h-[84vh] flex items-center justify-center overflow-hidden bg-[#0C2117] text-[#FCFBF4]">
      {/* Running Background Craft Video / Bundled Animated GIF Layer */}
      {useVideoElement ? (
        <video
          ref={videoRef}
          src="/craft-hero.mp4"
          poster="/craft-hero.gif"
          autoPlay
          loop
          muted
          playsInline
          onError={() => setUseVideoElement(false)}
          className="absolute inset-0 w-full h-full object-cover opacity-65 animate-hero-motion"
        />
      ) : (
        <img
          src="/craft-hero.gif"
          alt="Handwoven bamboo crafting motion background"
          className={`absolute inset-0 w-full h-full object-cover opacity-75 ${
            isPlaying ? 'animate-hero-motion' : ''
          }`}
        />
      )}

      {/* Deep Emerald Canopy Vignette for Crisp Readability */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(circle at 50% 45%, rgba(12, 33, 23, 0.32) 0%, rgba(12, 33, 23, 0.88) 100%)',
        }}
      />

      {/* Simple, Centered Editorial Hero Content */}
      <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 text-center space-y-7 py-20">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#153827]/80 backdrop-blur-md border border-[#EAB308]/50 text-[#FACC15] text-xs font-semibold uppercase tracking-[0.22em]">
          <Sparkles className="w-3.5 h-3.5 text-[#EAB308]" />
          Handcrafted in India • Book Directly on WhatsApp
        </div>

        <h1 className="font-editorial text-5xl sm:text-6xl lg:text-7xl font-semibold tracking-tight text-[#FCFBF4] leading-[1.06]">
          Pure Bamboo.{' '}
          <span className="italic font-normal text-[#EAB308]">
            Woven by Hand.
          </span>
        </h1>

        <p className="text-base sm:text-lg text-[#FCFBF4]/85 max-w-xl mx-auto font-normal leading-relaxed">
          Warm festive kandils, sculpted Kalka decor, and zero-plastic home essentials.
          Inspect any piece and book directly with our artisans on WhatsApp.
        </p>

        <div className="pt-2 flex flex-wrap items-center justify-center gap-4">
          <button
            type="button"
            onClick={onExploreClick}
            className="inline-flex items-center gap-2.5 px-8 py-4 rounded-full bg-[#EAB308] hover:bg-[#FACC15] text-[#0C2117] font-bold text-sm tracking-wide transition-all shadow-lg"
          >
            Explore Handcrafted Collection
            <ArrowDownRight className="w-4 h-4" />
          </button>

          <a
            href={buildWhatsAppUrl()}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-7 py-4 rounded-full bg-[#153827]/80 hover:bg-[#153827] backdrop-blur-md border border-[#EAB308]/40 text-[#FCFBF4] font-semibold text-sm transition-colors"
          >
            <MessageCircle className="w-4 h-4 text-[#EAB308]" />
            Chat on WhatsApp ({WHATSAPP_CONFIG.displayNumber})
          </a>
        </div>
      </div>

      {/* Live Craft Motion Control */}
      <button
        type="button"
        onClick={togglePlayback}
        aria-label={isPlaying ? 'Pause background motion' : 'Play background motion'}
        className="absolute bottom-6 right-6 z-10 inline-flex items-center gap-2 px-3.5 py-2 rounded-full bg-[#0C2117]/80 hover:bg-[#0C2117] backdrop-blur-md border border-[#EAB308]/35 text-[11px] font-medium text-[#FCFBF4]/90 transition-colors"
      >
        {isPlaying ? (
          <Pause className="w-3.5 h-3.5 text-[#EAB308]" />
        ) : (
          <Play className="w-3.5 h-3.5 text-[#EAB308]" />
        )}
        <span>{isPlaying ? 'Craft Background Live' : 'Paused'}</span>
      </button>
    </section>
  );
}
