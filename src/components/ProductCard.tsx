import React, { useState } from 'react';
import { Product } from '../types';
import { ImageWithFallback } from './ImageWithFallback';
import { Check, Eye } from 'lucide-react';

interface ProductCardProps {
  product: Product;
  onViewProduct: (product: Product) => void;
  onQuickAdd?: (product: Product) => void;
}

export const ProductCard: React.FC<ProductCardProps> = ({
  product,
  onViewProduct,
  onQuickAdd,
}) => {
  const [justAdded, setJustAdded] = useState(false);

  const handleQuickAdd = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (!product.inStock) return;
    if (onQuickAdd) {
      onQuickAdd(product);
      setJustAdded(true);
      setTimeout(() => setJustAdded(false), 1800);
    }
  };

  return (
    <div
      onClick={() => onViewProduct(product)}
      className="group bg-white rounded-xl overflow-hidden border border-[#D9C9AE]/40 shadow-xs hover:shadow-md transition-all duration-300 flex flex-col justify-between cursor-pointer"
    >
      {/* 1. Image Container (with out-of-stock badge or best-seller indicator) */}
      <div className="relative aspect-square w-full bg-[#ECE4D4]/30 overflow-hidden">
        <ImageWithFallback
          src={product.image}
          alt={product.name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          fallbackText={product.name}
        />

        {/* Visual indicators (Non-pill clean botanical labels) */}
        <div className="absolute top-3 left-3 flex flex-col gap-1.5 pointer-events-none">
          {!product.inStock && (
            <span className="bg-[#263F32] text-[#F5F1E8] text-xs font-semibold px-2.5 py-1 tracking-wider uppercase shadow-xs">
              Out of Stock
            </span>
          )}
          {product.inStock && product.isBestSeller && (
            <span className="bg-[#D9C9AE] text-[#263F32] text-xs font-medium px-2.5 py-1 tracking-wide shadow-xs">
              Best Seller
            </span>
          )}
          {product.isSignature && (
            <span className="bg-[#647A61] text-[#F5F1E8] text-xs font-medium px-2.5 py-1 tracking-wide shadow-xs">
              Signature Blend
            </span>
          )}
        </div>

        {/* Quick view hover icon button */}
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            onViewProduct(product);
          }}
          className="absolute bottom-3 right-3 min-h-[48px] min-w-[48px] rounded-full bg-white/90 text-[#263F32] flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-200 shadow-md hover:bg-white hover:scale-105"
          aria-label={`Lihat detail ${product.name} (${product.id})`}
          title={`Lihat Detail ${product.id}`}
        >
          <Eye className="w-5 h-5" />
        </button>
      </div>

      {/* 2. Structured Gestalt Grouping: Title > Gram Size > Price > Action */}
      <div className="p-4 sm:p-5 flex flex-col flex-1 justify-between bg-white">
        <div>
          {/* Category Kicker */}
          <span className="text-[11px] font-medium uppercase tracking-wider text-[#647A61]">
            {product.categoryLabel}
          </span>

          {/* Title */}
          <h3 className="font-serif text-lg font-semibold text-[#263F32] line-clamp-1 mt-1 group-hover:text-[#647A61] transition-colors">
            {product.name}
          </h3>

          {/* Gram size & SKU */}
          <div className="flex items-center gap-2 mt-1 text-xs text-[#263F32]/70">
            <span className="font-medium text-[#263F32]">{product.weightLabel}</span>
            <span aria-hidden="true">·</span>
            <span className="font-mono text-[11px] text-[#263F32]/60">{product.id}</span>
          </div>

          {/* Price (Tabular Numbers) */}
          <div className="mt-3 flex items-baseline justify-between">
            <span className="text-base sm:text-lg font-bold text-[#263F32] tabular-nums">
              {product.formattedPrice}
            </span>
            <span className="text-xs text-[#647A61] font-medium">
              ★ {product.rating.toFixed(1)}
            </span>
          </div>
        </div>

        {/* 3. CTA Action Buttons (Strict Fitts's Law: min-h-[48px]) */}
        <div className="mt-4 pt-3 border-t border-[#F5F1E8] flex gap-2">
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onViewProduct(product);
            }}
            disabled={!product.inStock}
            className={`w-full min-h-[48px] px-4 rounded-lg font-medium text-sm transition-all duration-200 flex items-center justify-center gap-2 cursor-pointer ${
              !product.inStock
                ? 'bg-neutral-100 text-neutral-400 border border-neutral-200 cursor-not-allowed opacity-80'
                : 'bg-[#263F32] text-[#F5F1E8] hover:bg-[#1b2f24] active:scale-[0.98]'
            }`}
          >
            {!product.inStock ? (
              <span>Habis / Out of Stock</span>
            ) : justAdded ? (
              <>
                <Check className="w-4 h-4 text-[#D9C9AE]" />
                <span className="text-[#D9C9AE]">Ditambahkan!</span>
              </>
            ) : (
              <span>View Product</span>
            )}
          </button>
        </div>
      </div>
    </div>
  );
};
