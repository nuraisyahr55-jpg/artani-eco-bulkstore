import React from 'react';
import { ImageWithFallback } from './ImageWithFallback';
import {
  HERO_IMAGE,
  CATEGORY_TISANE_IMAGE,
  CATEGORY_TEA_IMAGE,
} from '../data/products';
import { MapPin, Phone, Mail, Leaf, Recycle, HeartHandshake, CheckCircle } from 'lucide-react';

interface AboutViewProps {
  onExploreShop: () => void;
}

export const AboutView: React.FC<AboutViewProps> = ({ onExploreShop }) => {
  return (
    <div className="bg-[#F5F1E8] min-h-screen py-12 sm:py-16">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        
        {/* Hero About */}
        <div className="text-center space-y-4 max-w-3xl mx-auto">
          <span className="text-xs uppercase tracking-widest text-[#647A61] font-semibold">
            About Artani
          </span>
          <h1 className="font-serif text-3xl sm:text-5xl font-normal text-[#263F32] leading-tight">
            Mindful Sips, Zero-Waste Living in Makassar
          </h1>
          <p className="text-[#263F32]/80 text-base sm:text-lg font-light leading-relaxed">
            Berawal dari kecintaan terhadap keanekaragaman botani Nusantara dan kepedulian terhadap tumpukan sampah kemasan, Artani didirikan di Makassar sebagai pelopor toko curah (eco bulkstore) untuk teh bunga dan herba murni.
          </p>
        </div>

        {/* Feature Image Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="rounded-2xl overflow-hidden aspect-4/3 border border-[#D9C9AE]/60 shadow-xs">
            <ImageWithFallback
              src={CATEGORY_TISANE_IMAGE}
              alt="Artani Botanical Flowers"
              className="w-full h-full object-cover"
            />
          </div>
          <div className="rounded-2xl overflow-hidden aspect-4/3 border border-[#D9C9AE]/60 shadow-xs">
            <ImageWithFallback
              src={HERO_IMAGE}
              alt="Artani Bulkstore Studio"
              className="w-full h-full object-cover"
            />
          </div>
        </div>

        {/* Our Three Pillars */}
        <div className="bg-white p-8 sm:p-12 rounded-2xl border border-[#D9C9AE]/50 shadow-xs space-y-8">
          <h2 className="font-serif text-2xl sm:text-3xl font-medium text-[#263F32] text-center">
            Tiga Janji Utama Artani
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="space-y-3">
              <div className="w-12 h-12 rounded-full bg-[#647A61]/20 text-[#263F32] flex items-center justify-center">
                <Leaf className="w-6 h-6 text-[#263F32]" />
              </div>
              <h3 className="font-serif text-lg font-medium text-[#263F32]">
                1. 100% Botani Alami
              </h3>
              <p className="text-xs text-[#263F32]/75 leading-relaxed">
                Tanpa perisa buatan, pewarna kimia, gula tambahan, atau pengawet sintetis. Seluruh warna dan wangi berasal dari minyak atsiri kelopak bunga asli.
              </p>
            </div>

            <div className="space-y-3">
              <div className="w-12 h-12 rounded-full bg-[#647A61]/20 text-[#263F32] flex items-center justify-center">
                <Recycle className="w-6 h-6 text-[#263F32]" />
              </div>
              <h3 className="font-serif text-lg font-medium text-[#263F32]">
                2. Refill & Zero Single-Use
              </h3>
              <p className="text-xs text-[#263F32]/75 leading-relaxed">
                Mendorong kebiasaan membawa wadah kaca sendiri atau menggunakan kemasan pouch kertas biodegradable yang mudah terurai di tanah.
              </p>
            </div>

            <div className="space-y-3">
              <div className="w-12 h-12 rounded-full bg-[#647A61]/20 text-[#263F32] flex items-center justify-center">
                <HeartHandshake className="w-6 h-6 text-[#263F32]" />
              </div>
              <h3 className="font-serif text-lg font-medium text-[#263F32]">
                3. Petani Lokal Berdaya
              </h3>
              <p className="text-xs text-[#263F32]/75 leading-relaxed">
                Bermitra erat dengan pekebun telang, serai, dan melati di Sulawesi Selatan dan berbagai penjuru Indonesia dengan skema perdagangan adil (fair trade).
              </p>
            </div>
          </div>
        </div>

        {/* Physical Store in Makassar */}
        <div className="p-8 sm:p-10 rounded-2xl bg-[#263F32] text-[#F5F1E8] space-y-6">
          <div className="max-w-2xl">
            <span className="text-xs uppercase tracking-widest text-[#D9C9AE] font-semibold">
              Kunjungi Toko Fisik Kami
            </span>
            <h2 className="font-serif text-2xl sm:text-3xl font-medium mt-1">
              Refill Langsung di Makassar
            </h2>
            <p className="text-sm text-[#F5F1E8]/80 mt-2 leading-relaxed font-light">
              Rasakan aroma langsung di sniffing bar kami, timbang gramatur sesuai kebutuhan Anda, dan nikmati seduhan tisane hangat di sudut tenang toko kami.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-4 border-t border-[#345343] text-xs">
            <div className="flex items-start gap-2.5">
              <MapPin className="w-5 h-5 text-[#D9C9AE] shrink-0" />
              <div>
                <p className="font-semibold text-[#F5F1E8]">Lokasi Gerai:</p>
                <p className="text-[#F5F1E8]/80">Jl. Rappocini Raya No. 88, Makassar, Sulawesi Selatan</p>
              </div>
            </div>
            <div className="flex items-start gap-2.5">
              <Phone className="w-5 h-5 text-[#D9C9AE] shrink-0" />
              <div>
                <p className="font-semibold text-[#F5F1E8]">WhatsApp & Telp:</p>
                <p className="text-[#F5F1E8]/80">0811512348</p>
              </div>
            </div>
            <div className="flex items-start gap-2.5">
              <Mail className="w-5 h-5 text-[#D9C9AE] shrink-0" />
              <div>
                <p className="font-semibold text-[#F5F1E8]">Surel:</p>
                <p className="text-[#F5F1E8]/80">hello@artanibulkstore.com</p>
              </div>
            </div>
          </div>

          <div className="pt-2">
            <button
              onClick={onExploreShop}
              className="min-h-[48px] px-8 bg-[#D9C9AE] hover:bg-[#ebdcc0] text-[#263F32] font-semibold text-sm rounded-lg transition-colors cursor-pointer"
            >
              Kunjungi Toko Online
            </button>
          </div>
        </div>

      </div>
    </div>
  );
};
