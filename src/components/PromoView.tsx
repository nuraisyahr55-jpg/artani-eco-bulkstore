import React, { useState } from 'react';
import { Product } from '../types';
import { EDITORIAL_BLEND_IMAGE } from '../data/products';
import { ImageWithFallback } from './ImageWithFallback';
import {
  ArrowLeft,
  BadgeCheck,
  Bookmark,
  Heart,
  MapPin,
  ShoppingBag,
  Sparkles,
  Tag,
} from 'lucide-react';

interface PromoViewProps {
  featuredProducts: Product[];
  onBackToHome: () => void;
  onNavigateToShop: () => void;
  onViewProduct: (product: Product) => void;
}

export const PromoView: React.FC<PromoViewProps> = ({
  featuredProducts,
  onBackToHome,
  onNavigateToShop,
  onViewProduct,
}) => {
  const [isLiked, setIsLiked] = useState(false);
  const [likeCount, setLikeCount] = useState(128);
  const [isSaved, setIsSaved] = useState(false);

  const primaryProduct =
    featuredProducts.find((p) => p.id === 'TEA-CLM-030') || featuredProducts[0];

  const handleToggleLike = () => {
    setIsLiked((prev) => {
      setLikeCount((count) => (prev ? count - 1 : count + 1));
      return !prev;
    });
  };

  const handleToggleSave = () => {
    setIsSaved((prev) => !prev);
  };

  return (
    <section className="py-10 sm:py-16 bg-[#F5F1E8]">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Back to Home Button */}
        <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
          <button
            type="button"
            onClick={onBackToHome}
            className="min-h-[48px] px-4 py-2 rounded-full border border-[#D9C9AE] bg-white text-[#263F32] text-sm font-medium inline-flex items-center gap-2 hover:bg-[#ECE4D4]/60 active:scale-[0.98] transition-all cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Kembali ke Beranda</span>
          </button>

          <span className="text-xs uppercase tracking-[0.2em] text-[#647A61] font-medium">
            Postingan Promosi
          </span>
        </div>

        {/* Page Intro */}
        <div className="text-center max-w-xl mx-auto mb-8 space-y-2">
          <h1 className="font-serif text-3xl sm:text-4xl text-[#263F32] font-semibold tracking-tight">
            Postingan Promosi
          </h1>
          <p className="text-sm text-[#263F32]/75 leading-relaxed">
            Penawaran resmi terbaru langsung dari kanal <span className="font-medium text-[#263F32]">@artani.id</span> untuk melengkapi ritual seduh harian Anda.
          </p>
        </div>

        {/* Social Media Style Promotion Card */}
        <article className="bg-white rounded-2xl border border-[#E6DFD2] shadow-sm overflow-hidden max-w-2xl mx-auto">
          {/* Card Header: Official Store Account Handle */}
          <header className="px-4 sm:px-6 py-4 flex items-center justify-between border-b border-[#F0EAE0]">
            <div className="flex items-center gap-3 min-w-0">
              <div className="w-11 h-11 rounded-full bg-[#263F32] border-2 border-[#D9C9AE] flex items-center justify-center text-[#F5F1E8] font-serif text-lg font-bold shrink-0">
                A
              </div>
              <div className="min-w-0">
                <div className="flex items-center gap-1.5">
                  <span className="font-semibold text-sm sm:text-base text-[#263F32] truncate">
                    @artani.id
                  </span>
                  <BadgeCheck
                    className="w-4 h-4 text-[#647A61] shrink-0"
                    aria-label="Akun resmi Artani Eco Bulkstore"
                  />
                </div>
                <p className="text-xs text-[#263F32]/65 flex items-center gap-1 truncate">
                  <MapPin className="w-3 h-3 shrink-0" />
                  <span>Artani Eco Bulkstore • Makassar</span>
                </p>
              </div>
            </div>

            <span className="shrink-0 text-[11px] font-medium uppercase tracking-wider text-[#263F32] bg-[#F5F1E8] border border-[#D9C9AE] px-3 py-1.5 rounded-full">
              Minggu ini saja
            </span>
          </header>

          {/* Visual Promotion Banner */}
          <div className="relative aspect-[4/3] sm:aspect-[16/11] w-full overflow-hidden bg-[#263F32]">
            <ImageWithFallback
              src={EDITORIAL_BLEND_IMAGE}
              alt="Banner promo Signature Blends Artani Eco Bulkstore"
              className="w-full h-full object-cover"
            />
            {/* Editorial Dark Pine Gradient Overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-[#263F32]/92 via-[#263F32]/58 to-[#263F32]/30" />

            {/* Decorative Subtle Frame */}
            <div className="absolute inset-3 sm:inset-5 border border-[#D9C9AE]/45 rounded-xl pointer-events-none" />

            {/* Banner Text Content */}
            <div className="absolute inset-0 p-6 sm:p-10 flex flex-col justify-between text-[#F5F1E8]">
              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 text-[11px] sm:text-xs font-medium uppercase tracking-[0.2em] text-[#D9C9AE]">
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>Penawaran Khusus</span>
                </span>
                <span className="text-[11px] sm:text-xs text-[#F5F1E8]/85 border border-[#D9C9AE]/50 px-2.5 py-1 rounded-full bg-[#263F32]/50 backdrop-blur-xs">
                  @artani.id
                </span>
              </div>

              <div className="space-y-2 sm:space-y-3 max-w-lg">
                <div className="inline-flex items-center gap-2 bg-[#D9C9AE] text-[#263F32] px-3 py-1 rounded-md text-xs sm:text-sm font-bold tracking-wide">
                  <Tag className="w-3.5 h-3.5" />
                  <span>DISKON 15%</span>
                </div>

                <h2 className="font-serif text-3xl sm:text-5xl font-semibold leading-tight tracking-tight text-white">
                  Signature Blends
                </h2>

                <p className="text-sm sm:text-base text-[#F5F1E8]/95 font-medium">
                  Calming Night &amp; Citrus Glow Signature Blend (30 g)
                </p>

                <p className="text-xs sm:text-sm text-[#D9C9AE] tracking-wide pt-1">
                  Berlaku minggu ini saja • Stok batch segar Makassar
                </p>
              </div>
            </div>
          </div>

          {/* Interactive Social Actions Bar */}
          <div className="px-4 sm:px-6 pt-3 pb-1 flex items-center justify-between">
            <div className="flex items-center gap-1">
              <button
                type="button"
                onClick={handleToggleLike}
                aria-label={isLiked ? 'Batalkan suka postingan' : 'Sukai postingan'}
                aria-pressed={isLiked}
                className="min-h-[48px] min-w-[48px] px-2 inline-flex items-center gap-2 text-sm text-[#263F32] hover:text-[#647A61] active:scale-95 transition-all cursor-pointer"
              >
                <Heart
                  className={`w-5 h-5 transition-colors ${
                    isLiked ? 'fill-[#263F32] text-[#263F32]' : ''
                  }`}
                />
                <span className="tabular-nums font-medium">{likeCount}</span>
              </button>
            </div>

            <button
              type="button"
              onClick={handleToggleSave}
              aria-label={isSaved ? 'Hapus dari tersimpan' : 'Simpan postingan promo'}
              aria-pressed={isSaved}
              className="min-h-[48px] min-w-[48px] inline-flex items-center justify-center text-[#263F32] hover:text-[#647A61] active:scale-95 transition-all cursor-pointer"
            >
              <Bookmark
                className={`w-5 h-5 transition-colors ${
                  isSaved ? 'fill-[#263F32] text-[#263F32]' : ''
                }`}
              />
            </button>
          </div>

          {/* Caption, Terms, Featured Products & CTA */}
          <div className="px-4 sm:px-6 pb-6 sm:pb-8 space-y-5">
            <div className="space-y-2.5 text-sm text-[#263F32]/90 leading-relaxed">
              <p>
                <span className="font-semibold text-[#263F32] mr-1.5">@artani.id</span>
                Saatnya mengisi ulang ritual malam dan pagi Anda dengan potongan khusus{' '}
                <strong className="text-[#263F32]">15%</strong> untuk dua racikan unggulan kami:{' '}
                <strong className="text-[#263F32]">Calming Night Signature Blend</strong> (chamomile, lavender, pink rosebud) dan{' '}
                <strong className="text-[#263F32]">Citrus Glow Signature Blend</strong> (jeruk kering, serai, marigold).
              </p>

              <p className="text-xs sm:text-[13px] text-[#263F32]/70 bg-[#F5F1E8] border border-[#E6DFD2] rounded-xl px-4 py-3 leading-relaxed">
                <strong className="text-[#263F32]">Syarat singkat:</strong> Penawaran berlaku minggu ini saja selama persediaan batch panen masih tersedia. Tanpa minimal belanja tersembunyi, dengan tarif ongkir Makassar transparan Rp10.000 saat checkout.
              </p>

              <p className="text-xs text-[#647A61] font-medium">
                #ArtaniEcoBulkstore #ArtaniMakassar #SignatureBlends #RitualSeduh
              </p>
            </div>

            {/* Featured Product Mini Links */}
            {featuredProducts.length > 0 && (
              <div className="space-y-2.5 pt-1">
                <p className="text-xs font-medium uppercase tracking-wider text-[#647A61]">
                  Produk dalam Promo Ini
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {featuredProducts.map((product) => (
                    <button
                      key={product.id}
                      type="button"
                      onClick={() => onViewProduct(product)}
                      className="min-h-[64px] p-2.5 rounded-xl border border-[#E6DFD2] bg-[#FAF8F4] hover:border-[#647A61] hover:bg-white active:scale-[0.99] transition-all flex items-center gap-3 text-left cursor-pointer"
                    >
                      <ImageWithFallback
                        src={product.image}
                        alt={product.name}
                        className="w-12 h-12 rounded-lg shrink-0"
                      />
                      <div className="min-w-0 flex-1">
                        <p className="text-sm font-serif font-semibold text-[#263F32] truncate">
                          {product.name}
                        </p>
                        <p className="text-xs text-[#263F32]/70 tabular-nums">
                          {product.weightLabel} • {product.formattedPrice}
                        </p>
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Primary & Secondary CTA Buttons (Min 48px height) */}
            <div className="pt-2 flex flex-col sm:flex-row gap-3">
              <button
                type="button"
                onClick={onNavigateToShop}
                className="min-h-[48px] flex-1 px-6 py-3 rounded-xl bg-[#263F32] text-[#F5F1E8] text-sm font-medium inline-flex items-center justify-center gap-2 hover:bg-[#345343] active:scale-[0.98] transition-all cursor-pointer"
              >
                <ShoppingBag className="w-4 h-4" />
                <span>Belanja Sekarang</span>
              </button>

              {primaryProduct && (
                <button
                  type="button"
                  onClick={() => onViewProduct(primaryProduct)}
                  className="min-h-[48px] sm:flex-none px-6 py-3 rounded-xl border border-[#263F32] bg-white text-[#263F32] text-sm font-medium inline-flex items-center justify-center gap-2 hover:bg-[#F5F1E8] active:scale-[0.98] transition-all cursor-pointer"
                >
                  <span>Lihat Produk</span>
                </button>
              )}
            </div>
          </div>
        </article>
      </div>
    </section>
  );
};
