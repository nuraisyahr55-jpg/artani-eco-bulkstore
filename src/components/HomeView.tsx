import React from 'react';
import { Product, ProductCategory } from '../types';
import {
  HERO_IMAGE,
  CATEGORY_TISANE_IMAGE,
  CATEGORY_TEA_IMAGE,
  CATEGORY_FRUITS_IMAGE,
  EDITORIAL_BLEND_IMAGE,
  PINK_ROSEBUDS_IMAGE,
  LEMONGRASS_STALKS_IMAGE,
  LAVENDER_BUDS_IMAGE,
  MARIGOLD_CHAMOMILE_IMAGE,
} from '../data/products';
import { ProductCard } from './ProductCard';
import { ImageWithFallback } from './ImageWithFallback';
import { ArrowRight, Sparkles, Scale, Heart, Leaf } from 'lucide-react';

interface HomeViewProps {
  onNavigateToShop: (category?: ProductCategory) => void;
  onViewProduct: (product: Product) => void;
  bestSellerProducts: Product[];
  signatureProducts: Product[];
  onQuickAdd: (product: Product) => void;
}

export const HomeView: React.FC<HomeViewProps> = ({
  onNavigateToShop,
  onViewProduct,
  bestSellerProducts,
  signatureProducts,
  onQuickAdd,
}) => {
  return (
    <div className="bg-[#F5F1E8] text-[#263F32]">
      
      {/* 1. Hero Section: Full-width background image with thin dark overlay */}
      <section className="relative min-h-[640px] lg:min-h-[720px] flex items-center justify-center overflow-hidden">
        {/* Background Image */}
        <div className="absolute inset-0">
          <ImageWithFallback
            src={HERO_IMAGE}
            alt="Artani Botanical Ritual Hero"
            className="w-full h-full object-cover object-center"
          />
          {/* Thin dark overlay for high contrast and readability */}
          <div className="absolute inset-0 bg-[#263F32]/65 mix-blend-multiply" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#263F32]/85 via-[#263F32]/40 to-[#263F32]/50" />
        </div>

        {/* Hero Content */}
        <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-[#F5F1E8] py-24">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-[#F5F1E8]/15 backdrop-blur-xs text-[#D9C9AE] text-xs uppercase tracking-widest font-medium rounded-full mb-6">
            <Sparkles className="w-3.5 h-3.5 text-[#D9C9AE]" />
            <span>Eco Bulkstore & Tisane Artisan Makassar</span>
          </div>

          <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-normal tracking-tight text-[#F5F1E8] leading-[1.15] text-balance">
            A little ritual, a greener living.
          </h1>

          <p className="mt-6 text-base sm:text-lg lg:text-xl text-[#F5F1E8]/90 max-w-2xl mx-auto font-sans font-light leading-relaxed">
            Discover thoughtfully curated teas, botanical infusions, and dried fruits for your everyday rituals.
          </p>

          <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
            <button
              onClick={() => onNavigateToShop()}
              className="w-full sm:w-auto min-h-[48px] px-8 py-3.5 bg-[#D9C9AE] hover:bg-[#ebdcc0] active:scale-98 text-[#263F32] font-medium text-base rounded-lg transition-all duration-200 shadow-sm flex items-center justify-center gap-2 cursor-pointer"
            >
              <span>Explore Collection</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </section>

      {/* 2. Category Section: "Find your ritual" (3-column grid) */}
      <section className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-xl mx-auto mb-14">
          <span className="text-xs font-semibold uppercase tracking-widest text-[#647A61]">
            Curated Categories
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl font-normal text-[#263F32] mt-2">
            Find your ritual
          </h2>
          <p className="mt-3 text-sm sm:text-base text-[#263F32]/75">
            Pilihlah seduhan botani alami yang selaras dengan ritme dan suasana hati Anda.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Category 1: Tisane */}
          <div
            onClick={() => onNavigateToShop('tisane')}
            className="group cursor-pointer bg-white rounded-xl overflow-hidden border border-[#D9C9AE]/40 shadow-xs hover:shadow-lg transition-all duration-300"
          >
            <div className="aspect-square w-full overflow-hidden bg-[#ECE4D4]/50">
              <ImageWithFallback
                src={CATEGORY_TISANE_IMAGE}
                alt="Tisane Bunga"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
            </div>
            <div className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="font-serif text-2xl font-medium text-[#263F32] group-hover:text-[#647A61] transition-colors">
                    Tisane
                  </h3>
                  <p className="text-xs text-[#263F32]/70 mt-1">
                    Bunga telang, lavender, rosebud, marigold bebas kafein.
                  </p>
                </div>
                <div className="min-h-[48px] min-w-[48px] rounded-full bg-[#F5F1E8] group-hover:bg-[#263F32] group-hover:text-[#F5F1E8] text-[#263F32] flex items-center justify-center transition-colors">
                  <ArrowRight className="w-5 h-5" />
                </div>
              </div>
            </div>
          </div>

          {/* Category 2: Tea & Blends */}
          <div
            onClick={() => onNavigateToShop('tea')}
            className="group cursor-pointer bg-white rounded-xl overflow-hidden border border-[#D9C9AE]/40 shadow-xs hover:shadow-lg transition-all duration-300"
          >
            <div className="aspect-square w-full overflow-hidden bg-[#ECE4D4]/50">
              <ImageWithFallback
                src={CATEGORY_TEA_IMAGE}
                alt="Tea & Blends"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
            </div>
            <div className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="font-serif text-2xl font-medium text-[#263F32] group-hover:text-[#647A61] transition-colors">
                    Tea & Blends
                  </h3>
                  <p className="text-xs text-[#263F32]/70 mt-1">
                    Jasmine green tea, loose black tea & signature recipes.
                  </p>
                </div>
                <div className="min-h-[48px] min-w-[48px] rounded-full bg-[#F5F1E8] group-hover:bg-[#263F32] group-hover:text-[#F5F1E8] text-[#263F32] flex items-center justify-center transition-colors">
                  <ArrowRight className="w-5 h-5" />
                </div>
              </div>
            </div>
          </div>

          {/* Category 3: Dried Fruits */}
          <div
            onClick={() => onNavigateToShop('fruits')}
            className="group cursor-pointer bg-white rounded-xl overflow-hidden border border-[#D9C9AE]/40 shadow-xs hover:shadow-lg transition-all duration-300"
          >
            <div className="aspect-square w-full overflow-hidden bg-[#ECE4D4]/50">
              <ImageWithFallback
                src={CATEGORY_FRUITS_IMAGE}
                alt="Dried Fruits"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
            </div>
            <div className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="font-serif text-2xl font-medium text-[#263F32] group-hover:text-[#647A61] transition-colors">
                    Dried Fruits
                  </h3>
                  <p className="text-xs text-[#263F32]/70 mt-1">
                    Dehydrated citrus & lemon slices murni tanpa gula.
                  </p>
                </div>
                <div className="min-h-[48px] min-w-[48px] rounded-full bg-[#F5F1E8] group-hover:bg-[#263F32] group-hover:text-[#F5F1E8] text-[#263F32] flex items-center justify-center transition-colors">
                  <ArrowRight className="w-5 h-5" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Best Sellers Section: "Most loved by our community" (4-column grid) */}
      <section className="py-20 bg-[#ECE4D4]/40 border-y border-[#D9C9AE]/40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-12">
            <div>
              <span className="text-xs font-semibold uppercase tracking-widest text-[#647A61]">
                Community Favorites
              </span>
              <h2 className="font-serif text-3xl sm:text-4xl font-normal text-[#263F32] mt-2">
                Most loved by our community
              </h2>
            </div>
            <button
              onClick={() => onNavigateToShop()}
              className="mt-4 sm:mt-0 min-h-[48px] inline-flex items-center gap-2 text-sm font-semibold text-[#263F32] hover:text-[#647A61] transition-colors cursor-pointer"
            >
              <span>Lihat Semua Produk</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {bestSellerProducts.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                onViewProduct={onViewProduct}
                onQuickAdd={onQuickAdd}
              />
            ))}
          </div>
        </div>
      </section>

      {/* 4. Editorial Section: Asymmetric layout showcasing Signature Blends */}
      <section className="py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left Text Column */}
          <div className="lg:col-span-6 space-y-6">
            <span className="text-xs font-semibold uppercase tracking-widest text-[#647A61]">
              Artisanal Formulation
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-normal text-[#263F32] leading-tight">
              Signature Blends Crafted for Mindful Evenings
            </h2>
            <p className="text-[#263F32]/80 leading-relaxed text-base">
              Setiap racikan signature kami diracik dengan takaran presisi untuk memberikan kehangatan holistik. Dari perpaduan bunga menenangkan hingga segarnya irisan citrus kering alami.
            </p>

            <div className="space-y-6 pt-2">
              {/* Blend 1: Calming Night */}
              <div
                onClick={() => {
                  const p = signatureProducts.find((item) => item.id === 'TEA-CLM-030');
                  if (p) onViewProduct(p);
                }}
                className="p-5 bg-white rounded-xl border border-[#D9C9AE]/50 hover:border-[#647A61] transition-all cursor-pointer shadow-xs"
              >
                <div className="flex items-center justify-between">
                  <h3 className="font-serif text-xl font-medium text-[#263F32]">
                    Calming Night
                  </h3>
                  <span className="font-medium text-sm text-[#647A61] tabular-nums">Rp38.000</span>
                </div>
                <p className="text-xs text-[#263F32]/70 mt-1">
                  Ritual malam hari penenang pikiran dengan chamomile utuh, kuntum lavender, dan kelopak mawar.
                </p>

                {/* Distinct Raw Botanical Ingredient Photo Thumbnails */}
                <div className="mt-4 pt-3 border-t border-[#F5F1E8]">
                  <p className="text-[11px] font-semibold uppercase tracking-wider text-[#647A61] mb-2.5">
                    Komposisi Bahan Baku Murni (Ingredient Transparency):
                  </p>
                  <div className="grid grid-cols-3 gap-3">
                    <div className="flex items-center gap-2.5 p-2 rounded-lg bg-[#F5F1E8]/60 border border-[#D9C9AE]/40">
                      <div className="w-11 h-11 rounded-md overflow-hidden shrink-0 border border-[#D9C9AE]/60">
                        <ImageWithFallback
                          src={MARIGOLD_CHAMOMILE_IMAGE}
                          alt="Raw Chamomile Flowers"
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <div className="min-w-0">
                        <p className="text-xs font-semibold text-[#263F32] truncate">Chamomile</p>
                        <p className="text-[10px] text-[#263F32]/65 truncate">Whole Blossom</p>
                      </div>
                    </div>

                    <div className="flex items-center gap-2.5 p-2 rounded-lg bg-[#F5F1E8]/60 border border-[#D9C9AE]/40">
                      <div className="w-11 h-11 rounded-md overflow-hidden shrink-0 border border-[#D9C9AE]/60">
                        <ImageWithFallback
                          src={LAVENDER_BUDS_IMAGE}
                          alt="Raw Lavender Buds"
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <div className="min-w-0">
                        <p className="text-xs font-semibold text-[#263F32] truncate">Lavender</p>
                        <p className="text-[10px] text-[#263F32]/65 truncate">Dried Buds</p>
                      </div>
                    </div>

                    <div className="flex items-center gap-2.5 p-2 rounded-lg bg-[#F5F1E8]/60 border border-[#D9C9AE]/40">
                      <div className="w-11 h-11 rounded-md overflow-hidden shrink-0 border border-[#D9C9AE]/60">
                        <ImageWithFallback
                          src={PINK_ROSEBUDS_IMAGE}
                          alt="Raw Pink Rosebuds"
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <div className="min-w-0">
                        <p className="text-xs font-semibold text-[#263F32] truncate">Rose</p>
                        <p className="text-[10px] text-[#263F32]/65 truncate">Pink Rosebud</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Blend 2: Citrus Glow */}
              <div
                onClick={() => {
                  const p = signatureProducts.find((item) => item.id === 'TEA-GLW-030');
                  if (p) onViewProduct(p);
                }}
                className="p-5 bg-white rounded-xl border border-[#D9C9AE]/50 hover:border-[#647A61] transition-all cursor-pointer shadow-xs"
              >
                <div className="flex items-center justify-between">
                  <h3 className="font-serif text-xl font-medium text-[#263F32]">
                    Citrus Glow
                  </h3>
                  <span className="font-medium text-sm text-[#647A61] tabular-nums">Rp35.000</span>
                </div>
                <p className="text-xs text-[#263F32]/70 mt-1">
                  Revitalisasi energi pagi dengan irisan citrus kering, batang serai wangi, dan kelopak marigold.
                </p>

                {/* Distinct Raw Botanical Ingredient Photo Thumbnails */}
                <div className="mt-4 pt-3 border-t border-[#F5F1E8]">
                  <p className="text-[11px] font-semibold uppercase tracking-wider text-[#647A61] mb-2.5">
                    Komposisi Bahan Baku Murni (Ingredient Transparency):
                  </p>
                  <div className="grid grid-cols-3 gap-3">
                    <div className="flex items-center gap-2.5 p-2 rounded-lg bg-[#F5F1E8]/60 border border-[#D9C9AE]/40">
                      <div className="w-11 h-11 rounded-md overflow-hidden shrink-0 border border-[#D9C9AE]/60">
                        <ImageWithFallback
                          src={CATEGORY_FRUITS_IMAGE}
                          alt="Raw Dried Citrus Slices"
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <div className="min-w-0">
                        <p className="text-xs font-semibold text-[#263F32] truncate">Dried Citrus</p>
                        <p className="text-[10px] text-[#263F32]/65 truncate">Blood Orange</p>
                      </div>
                    </div>

                    <div className="flex items-center gap-2.5 p-2 rounded-lg bg-[#F5F1E8]/60 border border-[#D9C9AE]/40">
                      <div className="w-11 h-11 rounded-md overflow-hidden shrink-0 border border-[#D9C9AE]/60">
                        <ImageWithFallback
                          src={LEMONGRASS_STALKS_IMAGE}
                          alt="Raw Dried Lemongrass Stalks"
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <div className="min-w-0">
                        <p className="text-xs font-semibold text-[#263F32] truncate">Lemongrass</p>
                        <p className="text-[10px] text-[#263F32]/65 truncate">Cut Stalks</p>
                      </div>
                    </div>

                    <div className="flex items-center gap-2.5 p-2 rounded-lg bg-[#F5F1E8]/60 border border-[#D9C9AE]/40">
                      <div className="w-11 h-11 rounded-md overflow-hidden shrink-0 border border-[#D9C9AE]/60">
                        <ImageWithFallback
                          src={MARIGOLD_CHAMOMILE_IMAGE}
                          alt="Raw Marigold Petals"
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <div className="min-w-0">
                        <p className="text-xs font-semibold text-[#263F32] truncate">Marigold</p>
                        <p className="text-[10px] text-[#263F32]/65 truncate">Golden Petals</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="pt-2">
              <button
                onClick={() => onNavigateToShop('tea')}
                className="min-h-[48px] px-6 py-3 bg-[#263F32] hover:bg-[#1b2f24] active:scale-98 text-[#F5F1E8] text-sm font-medium rounded-lg transition-all flex items-center gap-2 cursor-pointer"
              >
                <span>Jelajahi Signature Blends</span>
                <ArrowRight className="w-4 h-4 text-[#D9C9AE]" />
              </button>
            </div>
          </div>

          {/* Right Image Column */}
          <div className="lg:col-span-6">
            <div className="relative rounded-2xl overflow-hidden shadow-lg border border-[#D9C9AE]/60 aspect-4/3">
              <ImageWithFallback
                src={EDITORIAL_BLEND_IMAGE}
                alt="Signature Blends Ritual"
                className="w-full h-full object-cover"
              />
              <div className="absolute bottom-4 left-4 right-4 p-4 bg-[#263F32]/90 backdrop-blur-md rounded-lg text-[#F5F1E8]">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-xs uppercase tracking-wider text-[#D9C9AE]">
                      Makassar Eco Batch
                    </p>
                    <p className="font-serif text-base font-medium">
                      Freshly dehydrated & packed in glass or linen
                    </p>
                  </div>
                  <span className="text-xs font-light text-[#D9C9AE]">100% Organik</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. Philosophy Section: "Thoughtful Choices, Better Living." */}
      <section className="py-20 bg-white border-t border-[#D9C9AE]/40">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <span className="text-xs font-semibold uppercase tracking-widest text-[#647A61]">
            Our Ethos
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl font-normal text-[#263F32] mt-2 mb-12">
            Thoughtful Choices, Better Living.
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 text-left">
            {/* Pill 1 / Feature 1 */}
            <div className="p-8 rounded-xl bg-[#F5F1E8]/60 border border-[#D9C9AE]/50 flex items-start gap-5">
              <div className="min-h-[48px] min-w-[48px] rounded-full bg-[#263F32] text-[#D9C9AE] flex items-center justify-center shrink-0">
                <Heart className="w-5 h-5" />
              </div>
              <div>
                <h3 className="font-serif text-xl font-medium text-[#263F32]">
                  Curated with care
                </h3>
                <p className="text-sm text-[#263F32]/80 mt-2 leading-relaxed">
                  Kami bermitra langsung dengan petani bunga dan kebun herba lokal untuk memastikan setiap kuncup mawar, kelopak marigold, dan daun teh dipanen saat puncak kematangan alaminya.
                </p>
              </div>
            </div>

            {/* Pill 2 / Feature 2 */}
            <div className="p-8 rounded-xl bg-[#F5F1E8]/60 border border-[#D9C9AE]/50 flex items-start gap-5">
              <div className="min-h-[48px] min-w-[48px] rounded-full bg-[#263F32] text-[#D9C9AE] flex items-center justify-center shrink-0">
                <Scale className="w-5 h-5" />
              </div>
              <div>
                <h3 className="font-serif text-xl font-medium text-[#263F32]">
                  Bought in bulk
                </h3>
                <p className="text-sm text-[#263F32]/80 mt-2 leading-relaxed">
                  Beli sesuai kebutuhan gramatur tanpa kemasan plastik sekali pakai. Refill stoples kaca Anda di gerai Makassar kami atau pilih pouch biodegradable ramah lingkungan.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 6. Bottom CTA Banner: "Make Every Sip More Meaningful." -> "Explore Artani Collection" */}
      <section className="py-20 bg-[#263F32] text-[#F5F1E8] text-center relative overflow-hidden">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <Leaf className="w-8 h-8 text-[#D9C9AE] mx-auto mb-4 opacity-90" />
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-normal leading-tight">
            Make Every Sip More Meaningful.
          </h2>
          <p className="mt-4 text-base text-[#F5F1E8]/80 max-w-xl mx-auto font-light">
            Mulai ritual harian Anda dengan kebaikan tanaman murni yang dikemas dengan penuh kesadaran lingkungan.
          </p>
          <div className="mt-8 flex justify-center">
            <button
              onClick={() => onNavigateToShop()}
              className="min-h-[48px] px-8 py-3.5 bg-[#D9C9AE] hover:bg-[#ebdcc0] active:scale-98 text-[#263F32] font-semibold text-base rounded-lg transition-all shadow-md flex items-center gap-2 cursor-pointer"
            >
              <span>Explore Artani Collection</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </section>

    </div>
  );
};
