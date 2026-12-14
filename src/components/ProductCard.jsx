import React from 'react';
import { Eye, Star, MessageCircle } from 'lucide-react';
import ProductIllustration from './ProductIllustration';

export default function ProductCard({ product, onQuickView }) {
  const discount = Math.round(
    ((product.originalPrice - product.price) / product.originalPrice) * 100
  );

  return (
    <article
      onClick={() => onQuickView(product)}
      className="group cursor-pointer bg-white rounded-2xl border border-[#E5DEC9] overflow-hidden hover:shadow-xl hover:border-[#EAB308] transition-all duration-300 flex flex-col"
    >
      {/* Visual Area */}
      <div className="relative p-4 pb-0">
        <div className="overflow-hidden rounded-xl">
          <ProductIllustration
            type={product.illustrationType}
            className="w-full h-56 group-hover:scale-[1.03] transition-transform duration-500"
          />
        </div>

        {/* Badge */}
        <span className="absolute top-7 left-7 px-3 py-1 rounded-full bg-[#0C2117]/90 text-[#FACC15] text-[11px] font-semibold tracking-wide">
          {product.badge}
        </span>

        {/* Inspect Icon */}
        <span
          aria-hidden="true"
          className="absolute top-7 right-7 p-2.5 rounded-full bg-[#FCFBF4]/95 text-[#132A1E] shadow-sm group-hover:bg-[#EAB308] group-hover:text-[#0C2117] transition-colors"
        >
          <Eye className="w-4 h-4" />
        </span>
      </div>

      {/* Product Details */}
      <div className="p-5 flex-1 flex flex-col justify-between">
        <div>
          <div className="flex items-center justify-between text-xs text-[#132A1E]/60 mb-1.5">
            <span className="uppercase tracking-wider font-semibold text-[#2A6345]">
              {product.category}
            </span>
            <span className="inline-flex items-center gap-1 font-medium text-[#132A1E]">
              <Star className="w-3.5 h-3.5 fill-[#EAB308] text-[#EAB308]" />
              {product.rating} ({product.reviews})
            </span>
          </div>

          <h3 className="font-editorial text-xl font-bold text-[#132A1E] group-hover:text-[#2A6345] transition-colors leading-snug">
            {product.name}
          </h3>

          <p className="text-xs text-[#132A1E]/65 mt-2 line-clamp-2 leading-relaxed">
            {product.description}
          </p>
        </div>

        <div className="pt-4 mt-4 border-t border-[#F5F1DF] flex items-center justify-between gap-3">
          <div>
            <div className="flex items-baseline gap-2">
              <span className="text-lg font-bold text-[#132A1E]">
                ₹{product.price.toLocaleString('en-IN')}
              </span>
              <span className="text-xs text-[#132A1E]/45 line-through">
                ₹{product.originalPrice.toLocaleString('en-IN')}
              </span>
            </div>
            <span className="text-[11px] font-semibold text-[#2A6345]">
              Save {discount}% • Eco-packed
            </span>
          </div>

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onQuickView(product);
            }}
            className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full bg-[#153827] group-hover:bg-[#EAB308] text-[#FCFBF4] group-hover:text-[#0C2117] text-xs font-bold transition-colors shadow-sm"
          >
            <MessageCircle className="w-3.5 h-3.5" />
            View & Book
          </button>
        </div>
      </div>
    </article>
  );
}
