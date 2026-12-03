import React from 'react';
import { X, ShieldCheck } from 'lucide-react';

interface PolicyModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const PolicyModal: React.FC<PolicyModalProps> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 bg-[#263F32]/80 backdrop-blur-xs flex items-center justify-center p-4 overflow-y-auto">
      <div className="bg-white rounded-2xl max-w-2xl w-full p-6 sm:p-8 border border-[#D9C9AE] shadow-xl space-y-5 my-8 animate-fadeIn">
        
        {/* Header */}
        <div className="flex items-center justify-between pb-3 border-b border-[#F5F1E8]">
          <div className="flex items-center gap-2.5">
            <ShieldCheck className="w-6 h-6 text-[#647A61]" />
            <h2 className="font-serif text-2xl text-[#263F32]">Kebijakan Privasi (Privacy Policy)</h2>
          </div>
          <button
            onClick={onClose}
            className="min-h-[48px] min-w-[48px] flex items-center justify-center text-[#263F32]/60 hover:text-[#263F32] rounded-full hover:bg-[#F5F1E8] transition-colors"
            aria-label="Tutup kebijakan privasi"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        <div className="space-y-4 text-xs sm:text-sm text-[#263F32]/80 leading-relaxed max-h-[60vh] overflow-y-auto pr-2">
          <div>
            <h3 className="font-semibold text-[#263F32] mb-1">1. Pengumpulan Data Pembeli Tamu (Guest)</h3>
            <p>
              Artani Eco Bulkstore hanya mengumpulkan informasi yang esensial untuk memproses pengiriman pesanan Anda ke wilayah Makassar dan sekitarnya: Nama Lengkap, Nomor Telepon/WhatsApp, dan Alamat Pengiriman. Kami tidak meminta kata sandi akun karena mendukung sistem checkout tamu yang cepat.
            </p>
          </div>

          <div>
            <h3 className="font-semibold text-[#263F32] mb-1">2. Perlindungan & Kerahasiaan Data</h3>
            <p>
              Data kontak dan alamat Anda tidak akan pernah dijual, disewakan, atau dibagikan kepada pihak ketiga untuk kepentingan iklan. Data hanya digunakan oleh kurir lokal Makassar kami untuk mengantarkan pesanan Anda secara tepat waktu.
            </p>
          </div>

          <div>
            <h3 className="font-semibold text-[#263F32] mb-1">3. Keamanan Transaksi</h3>
            <p>
              Pembayaran melalui QRIS, Dompet Digital (GoPay/OVO), dan Transfer Bank diproses melalui jalur pembayaran terenkripsi standar Bank Indonesia.
            </p>
          </div>

          <div>
            <h3 className="font-semibold text-[#263F32] mb-1">4. Hak Pengguna</h3>
            <p>
              Anda berhak meminta penghapusan riwayat pengiriman Anda dari sistem pembukuan kami kapan saja dengan menghubungi kami di hello@artanibulkstore.com atau WhatsApp 0811512348.
            </p>
          </div>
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
