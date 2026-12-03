import React, { useState } from 'react';
import { X, HelpCircle, ChevronDown, ChevronUp } from 'lucide-react';

interface FaqModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const FaqModal: React.FC<FaqModalProps> = ({ isOpen, onClose }) => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  if (!isOpen) return null;

  const faqs = [
    {
      q: 'Berapa biaya ongkos kirim ke wilayah kota Makassar?',
      a: 'Ongkos kirim untuk seluruh area kota Makassar adalah tetap (flat rate) sebesar Rp10.000. Pengiriman dilakukan menggunakan kurir lokal same-day atau next-day.',
    },
    {
      q: 'Bagaimana konsep eco bulkstore di Artani?',
      a: 'Kami menjual botani kering, tisane bunga, dan dried fruits berdasarkan gramatur (15g, 25g, 30g, 50g) untuk mengurangi limbah sisa konsumsi. Untuk pembelian online, produk dikemas dalam pouch kertas ramah lingkungan atau toples kaca food-grade bersegel.',
    },
    {
      q: 'Apakah bunga telang, lavender, dan rosebud Artani mengandung kafein?',
      a: 'Tisane bunga murni (bunga telang, lavender, rosebud, marigold) serta irisan buah kering Artani secara alami 100% bebas kafein (caffeine-free). Sementara Jasmine Green Tea dan Loose Black Tea memiliki kafein alami dari daun Camellia sinensis.',
    },
    {
      q: 'Apakah bisa datang langsung refill wadah sendiri di Makassar?',
      a: 'Tentu saja! Anda bisa mengunjungi toko fisik kami di Jl. Rappocini Raya No. 88, Makassar. Bawa toples kaca atau pouch Anda sendiri untuk mendapatkan diskon refill per gram.',
    },
    {
      q: 'Metode pembayaran apa saja yang diterima?',
      a: 'Kami menerima QRIS (semua e-wallet dan mobile banking), Dompet Digital (GoPay, OVO, ShopeePay), dan Transfer Bank langsung (BCA dan Mandiri).',
    },
  ];

  return (
    <div className="fixed inset-0 z-50 bg-[#263F32]/80 backdrop-blur-xs flex items-center justify-center p-4 overflow-y-auto">
      <div className="bg-white rounded-2xl max-w-2xl w-full p-6 sm:p-8 border border-[#D9C9AE] shadow-xl space-y-5 my-8 animate-fadeIn">
        
        {/* Header */}
        <div className="flex items-center justify-between pb-3 border-b border-[#F5F1E8]">
          <div className="flex items-center gap-2.5">
            <HelpCircle className="w-6 h-6 text-[#647A61]" />
            <h2 className="font-serif text-2xl text-[#263F32]">Pertanyaan Umum (FAQ)</h2>
          </div>
          <button
            onClick={onClose}
            className="min-h-[48px] min-w-[48px] flex items-center justify-center text-[#263F32]/60 hover:text-[#263F32] rounded-full hover:bg-[#F5F1E8] transition-colors"
            aria-label="Tutup FAQ"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        <div className="space-y-3 max-h-[60vh] overflow-y-auto pr-2">
          {faqs.map((faq, index) => {
            const isOpen = openIndex === index;
            return (
              <div
                key={index}
                className="border border-[#D9C9AE]/50 rounded-xl overflow-hidden bg-[#F5F1E8]/30"
              >
                <button
                  type="button"
                  onClick={() => setOpenIndex(isOpen ? null : index)}
                  className="w-full min-h-[48px] px-4 py-3 text-left font-medium text-sm text-[#263F32] flex items-center justify-between gap-3 hover:bg-[#F5F1E8]/70 transition-colors"
                  aria-expanded={isOpen}
                >
                  <span>{faq.q}</span>
                  {isOpen ? (
                    <ChevronUp className="w-4 h-4 text-[#647A61] shrink-0" />
                  ) : (
                    <ChevronDown className="w-4 h-4 text-[#647A61] shrink-0" />
                  )}
                </button>
                {isOpen && (
                  <div className="px-4 pb-4 pt-1 text-xs text-[#263F32]/80 leading-relaxed bg-white border-t border-[#D9C9AE]/30">
                    {faq.a}
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Footer */}
        <div className="pt-4 border-t border-[#F5F1E8] flex justify-end">
          <button
            onClick={onClose}
            className="min-h-[48px] px-6 bg-[#263F32] text-[#F5F1E8] rounded-lg text-sm font-medium hover:bg-[#1b2f24] transition-colors cursor-pointer"
          >
            Tutup
          </button>
        </div>

      </div>
    </div>
  );
};
