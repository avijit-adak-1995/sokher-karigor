import React, { useState, useMemo, useRef } from 'react';
import { CATEGORIES, PRODUCTS, WHATSAPP_CONFIG, buildWhatsAppUrl } from './data/products';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import ProductCard from './components/ProductCard';
import QuickViewModal from './components/QuickViewModal';
import ArtisanStory from './components/ArtisanStory';
import TeamSection from './components/TeamSection';
import BulkOrderSection from './components/BulkOrderSection';
import Footer from './components/Footer';
import { Search, MessageCircle } from 'lucide-react';

export default function App() {
  const [selectedCategory, setSelectedCategory] = useState('All Products');
  const [searchQuery, setSearchQuery] = useState('');
  const [quickViewProduct, setQuickViewProduct] = useState(null);

  const catalogRef = useRef(null);

  const filteredProducts = useMemo(() => {
    return PRODUCTS.filter((product) => {
      const matchesCategory =
        selectedCategory === 'All Products' || product.category === selectedCategory;
      const matchesSearch =
        product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        product.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
        product.category.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesCategory && matchesSearch;
    });
  }, [selectedCategory, searchQuery]);

  return (
    <div className="min-h-screen flex flex-col bg-[#FCFBF4] text-[#132A1E]">
      <Navbar
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
      />

      <main className="flex-1">
        {/* Clean Full-Bleed Hero with Running Craft Background */}
        <Hero
          onExploreClick={() =>
            catalogRef.current?.scrollIntoView({ behavior: 'smooth' })
          }
        />

        {/* Shop Products Header + Outlined Category Pills + Centered Name Filter */}
        <section id="catalog" ref={catalogRef}>
          <div
            className="w-full py-12 px-4 text-center relative overflow-hidden"
            style={{
              backgroundColor: '#153827',
              backgroundImage:
                'repeating-linear-gradient(90deg, rgba(234,179,8,0.08) 0px, rgba(234,179,8,0.08) 18px, rgba(0,0,0,0.22) 18px, rgba(0,0,0,0.22) 36px)',
            }}
          >
            <h2 className="font-editorial text-4xl sm:text-5xl font-medium text-[#FCFBF4] tracking-wide">
              Shop Products
            </h2>
            <p className="text-xs sm:text-sm text-[#FACC15] mt-2">
              Click any product to inspect details & book directly on WhatsApp ({WHATSAPP_CONFIG.displayNumber})
            </p>
          </div>

          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 pb-20">
            {/* Clean Outlined Pill Category Row */}
            <div className="flex flex-wrap items-center justify-center gap-2.5">
              {CATEGORIES.map((cat) => {
                const isActive = selectedCategory === cat.id;
                return (
                  <button
                    key={cat.id}
                    type="button"
                    onClick={() => setSelectedCategory(cat.id)}
                    className={`px-4 py-2 rounded-full text-xs sm:text-sm font-medium transition-all border ${
                      isActive
                        ? 'bg-[#2A6345] text-[#FCFBF4] border-[#2A6345] shadow-xs'
                        : 'bg-[#FCFBF4] text-[#132A1E] border-[#C9C3AE] hover:border-[#EAB308]'
                    }`}
                  >
                    {cat.emoji ? `${cat.emoji}${cat.label}` : cat.label}
                    {typeof cat.count === 'number' ? ` (${cat.count})` : ''}
                  </button>
                );
              })}
            </div>

            {/* Centered Filter Input Pill */}
            <div className="mt-5 flex justify-center">
              <div className="relative w-full max-w-sm">
                <Search className="w-4 h-4 text-[#132A1E]/45 absolute left-4 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Filter products by name..."
                  aria-label="Filter products by name"
                  className="w-full pl-10 pr-4 py-2.5 rounded-full bg-white border border-[#DCD5BE] text-xs sm:text-sm text-[#132A1E] placeholder:text-[#132A1E]/45 focus:outline-none focus:border-[#2A6345] transition-colors"
                />
              </div>
            </div>

            {/* Product Grid */}
            {filteredProducts.length > 0 ? (
              <div className="mt-10 grid sm:grid-cols-2 lg:grid-cols-3 gap-7">
                {filteredProducts.map((product) => (
                  <ProductCard
                    key={product.id}
                    product={product}
                    onQuickView={setQuickViewProduct}
                  />
                ))}
              </div>
            ) : (
              <div className="mt-10 text-center py-16 bg-[#F5F1DF]/70 rounded-3xl border border-[#DCD5BE]">
                <p className="font-editorial text-2xl font-bold text-[#132A1E]">
                  No products matched your filter
                </p>
                <p className="text-xs text-[#132A1E]/65 mt-1">
                  Try clearing your search text or selecting "All Products".
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSelectedCategory('All Products');
                    setSearchQuery('');
                  }}
                  className="mt-4 px-5 py-2 rounded-full bg-[#2A6345] text-[#FCFBF4] text-xs font-semibold"
                >
                  Reset Filters
                </button>
              </div>
            )}
          </div>
        </section>

        <ArtisanStory />
        <TeamSection />
        <BulkOrderSection />
      </main>

      <Footer />

      {/* Product Details + Direct WhatsApp Booking Modal (No Checkout) */}
      <QuickViewModal
        product={quickViewProduct}
        onClose={() => setQuickViewProduct(null)}
      />

      {/* Floating Quick WhatsApp Button */}
      <a
        href={buildWhatsAppUrl()}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Contact us on WhatsApp"
        className="fixed bottom-6 right-6 z-40 inline-flex items-center gap-2 px-4 py-3 rounded-full bg-[#2A6345] hover:bg-[#153827] text-[#FCFBF4] border-2 border-[#EAB308] text-xs font-bold shadow-xl transition-all"
      >
        <MessageCircle className="w-4 h-4 text-[#FACC15]" />
        <span>WhatsApp Booking</span>
      </a>
    </div>
  );
}
