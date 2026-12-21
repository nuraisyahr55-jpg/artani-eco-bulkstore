import React from 'react';
import { ViewType } from '../types';
import { MapPin, Phone, Mail, Heart, Sparkles } from 'lucide-react';

interface FooterProps {
  onNavigate: (view: ViewType) => void;
  onOpenPrivacyPolicy: () => void;
  onOpenFaq: () => void;
}

export const Footer: React.FC<FooterProps> = ({
  onNavigate,
  onOpenPrivacyPolicy,
  onOpenFaq,
}) => {
  return (
    <footer className="bg-[#263F32] text-[#F5F1E8] border-t border-[#345343] pt-16 pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Main 3-Column Footer Grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-[#345343]">
          
          {/* Left: Brand Statement (5 cols) */}
          <div className="md:col-span-5 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-full bg-[#D9C9AE]/20 border border-[#D9C9AE]/40 flex items-center justify-center text-[#D9C9AE] font-serif text-base font-bold">
                A
              </div>
              <span className="font-serif text-xl tracking-wider font-semibold text-[#F5F1E8]">
                ARTANI Eco Bulkstore
              </span>
            </div>
            
            <p className="text-xs sm:text-sm text-[#F5F1E8]/80 leading-relaxed font-light max-w-sm">
              Artani Eco Bulkstore adalah pelopor toko curah ramah lingkungan di Makassar yang berdedikasi menyediakan tisane bunga murni, teh daun utuh, dan irisan buah kering alami tanpa kemasan plastik sekali pakai.
            </p>

            <div className="pt-2 text-xs text-[#D9C9AE]/90 flex items-center gap-2">
              <Sparkles className="w-3.5 h-3.5" />
              <span>A little ritual, a greener living.</span>
            </div>
          </div>

          {/* Center: Navigation Links (3 cols) */}
          <div className="md:col-span-3 space-y-4">
            <h4 className="font-serif text-base font-medium text-[#D9C9AE] tracking-wide">
              Navigasi Cepat
            </h4>
            <ul className="space-y-2 text-xs sm:text-sm text-[#F5F1E8]/80">
              <li>
                <button
                  onClick={() => onNavigate('home')}
                  className="min-h-[48px] py-1 text-left hover:text-[#D9C9AE] transition-colors cursor-pointer flex items-center"
                >
                  Beranda (Home)
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate('shop')}
                  className="min-h-[48px] py-1 text-left hover:text-[#D9C9AE] transition-colors cursor-pointer flex items-center"
                >
                  Katalog Belanja (14 SKU)
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate('about')}
                  className="min-h-[48px] py-1 text-left hover:text-[#D9C9AE] transition-colors cursor-pointer flex items-center"
                >
                  Tentang Artani Makassar
                </button>
              </li>
              <li>
                <button
                  onClick={onOpenFaq}
                  className="min-h-[48px] py-1 text-left hover:text-[#D9C9AE] transition-colors cursor-pointer flex items-center"
                >
                  Pertanyaan Umum (FAQ)
                </button>
              </li>
            </ul>
          </div>

          {/* Right: Contact info (4 cols) */}
          <div className="md:col-span-4 space-y-4">
            <h4 className="font-serif text-base font-medium text-[#D9C9AE] tracking-wide">
              Kontak & Gerai Makassar
            </h4>
            
            <div className="space-y-3 text-xs sm:text-sm text-[#F5F1E8]/80">
              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#D9C9AE] shrink-0 mt-0.5" />
                <span>Jl. Rappocini Raya No. 88, Makassar, South Sulawesi</span>
              </div>
              <div className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-[#D9C9AE] shrink-0" />
                <span>Tel: 0811512348</span>
              </div>
              <div className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-[#D9C9AE] shrink-0" />
                <span>Email: hello@artanibulkstore.com</span>
              </div>
            </div>

            <div className="pt-2 text-xs text-[#F5F1E8]/60">
              <span>Buka Setiap Hari: 09:00 – 21:00 WITA</span>
            </div>
          </div>

        </div>

        {/* Bottom row: Links for "Privacy Policy" and "FAQ" */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between text-xs text-[#F5F1E8]/70 gap-4">
          <p>© {new Date().getFullYear()} ARTANI Eco Bulkstore. Seluruh hak cipta dilindungi.</p>

          <div className="flex items-center space-x-6">
            <button
              onClick={() => onNavigate('promo')}
              className="min-h-[48px] px-2 hover:text-[#D9C9AE] transition-colors cursor-pointer underline underline-offset-4 flex items-center"
            >
              Promo
            </button>
            <span aria-hidden="true" className="text-[#345343]">|</span>
            <button
              onClick={onOpenPrivacyPolicy}
              className="min-h-[48px] px-2 hover:text-[#D9C9AE] transition-colors cursor-pointer underline underline-offset-4 flex items-center"
            >
              Privacy Policy
            </button>
            <span aria-hidden="true" className="text-[#345343]">|</span>
            <button
              onClick={onOpenFaq}
              className="min-h-[48px] px-2 hover:text-[#D9C9AE] transition-colors cursor-pointer underline underline-offset-4 flex items-center"
            >
              FAQ
            </button>
          </div>
        </div>

      </div>
    </footer>
  );
};
