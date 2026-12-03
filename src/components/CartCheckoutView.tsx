import React, { useState } from 'react';
import { CartItem } from '../types';
import {
  formatRupiah,
  calculateSubtotal,
  calculateShipping,
  calculateTotal,
  SHIPPING_COST_MAKASSAR,
} from '../utils/cart';
import { QRIS_BARCODE_IMAGE } from '../data/products';
import { ImageWithFallback } from './ImageWithFallback';
import {
  Trash2,
  ArrowLeft,
  ShieldCheck,
  CheckCircle2,
  QrCode,
  Smartphone,
  Building2,
  Copy,
  Check,
  Truck,
  Sparkles,
  AlertTriangle,
} from 'lucide-react';

interface CartCheckoutViewProps {
  cartItems: CartItem[];
  onUpdateQuantity: (sku: string, newQty: number) => void;
  onRemoveItem: (sku: string) => void;
  onContinueShopping: () => void;
  onClearCart: () => void;
}

export const CartCheckoutView: React.FC<CartCheckoutViewProps> = ({
  cartItems,
  onUpdateQuantity,
  onRemoveItem,
  onContinueShopping,
  onClearCart,
}) => {
  // Guest checkout form state
  const [guestName, setGuestName] = useState('');
  const [guestPhone, setGuestPhone] = useState('');
  const [guestDistrict, setGuestDistrict] = useState('Rappocini');
  const [guestAddress, setGuestAddress] = useState('');
  const [deliveryNotes, setDeliveryNotes] = useState('');
  const [formError, setFormError] = useState<string | null>(null);

  // Payment method
  const [paymentMethod, setPaymentMethod] = useState<'qris' | 'ewallet' | 'bank_transfer'>('qris');

  // Cart deletion confirmation modal & toast state
  const [itemPendingDeletion, setItemPendingDeletion] = useState<CartItem | null>(null);
  const [deletionToast, setDeletionToast] = useState<string | null>(null);

  // Order submission state
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [confirmedOrder, setConfirmedOrder] = useState<any | null>(null);
  const [copiedBank, setCopiedBank] = useState(false);

  const subtotal = calculateSubtotal(cartItems);
  const shipping = calculateShipping(cartItems);
  const total = calculateTotal(cartItems);

  const makassarDistricts = [
    'Rappocini',
    'Panakkukang',
    'Ujung Pandang',
    'Tamalanrea',
    'Biringkanaya',
    'Mariso',
    'Mamajang',
    'Makassar',
    'Wajo',
    'Bontoala',
    'Tallo',
    'Manggala',
    'Tamalate',
    'Kepulauan Sangkarrang',
  ];

  const handleRequestRemove = (item: CartItem) => {
    setItemPendingDeletion(item);
  };

  const handleConfirmRemove = () => {
    if (!itemPendingDeletion) return;
    const removedName = itemPendingDeletion.product.name;
    onRemoveItem(itemPendingDeletion.selectedSku);
    setItemPendingDeletion(null);
    setDeletionToast(`${removedName} dihapus dari keranjang.`);
    setTimeout(() => {
      setDeletionToast(null);
    }, 3000);
  };

  const handleQuantityChange = (item: CartItem, newQty: number) => {
    if (newQty <= 0) {
      setItemPendingDeletion(item);
      return;
    }
    onUpdateQuantity(item.selectedSku, newQty);
  };

  const handleOrderSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!guestName.trim() || !guestAddress.trim()) {
      setFormError('Mohon lengkapi Nama Lengkap dan Alamat Pengiriman di Makassar.');
      return;
    }
    setFormError(null);

    setIsSubmitting(true);
    setTimeout(() => {
      const orderId = `ART-MKS-${Math.floor(100000 + Math.random() * 900000)}`;
      setConfirmedOrder({
        id: orderId,
        date: new Date().toLocaleDateString('id-ID', {
          year: 'numeric',
          month: 'long',
          day: 'numeric',
          hour: '2-digit',
          minute: '2-digit',
        }),
        name: guestName,
        phone: guestPhone || '0811-XXXX-XXXX',
        address: `${guestAddress}, Kec. ${guestDistrict}, Kota Makassar`,
        notes: deliveryNotes,
        paymentMethod,
        items: [...cartItems],
        subtotal,
        shipping,
        total,
      });
      setIsSubmitting(false);
      onClearCart();
    }, 500);
  };

  const copyBankNumber = (acc: string) => {
    navigator.clipboard?.writeText(acc);
    setCopiedBank(true);
    setTimeout(() => setCopiedBank(false), 2000);
  };

  return (
    <div className="bg-[#F5F1E8] min-h-screen py-8 sm:py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Toast Notification for Cart Deletion */}
        {deletionToast && (
          <div
            role="status"
            className="fixed bottom-6 right-6 z-50 bg-[#263F32] text-[#F5F1E8] px-5 py-3.5 rounded-xl shadow-lg border border-[#D9C9AE]/40 flex items-center gap-3 text-sm animate-fadeIn"
          >
            <Check className="w-4 h-4 text-[#D9C9AE]" />
            <span>{deletionToast}</span>
          </div>
        )}

        {/* Cart Deletion Confirmation Modal ("Hapus produk ini dari keranjang?") */}
        {itemPendingDeletion && (
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="delete-confirm-title"
            className="fixed inset-0 z-50 bg-[#263F32]/75 backdrop-blur-xs flex items-center justify-center p-4"
          >
            <div className="bg-white rounded-2xl max-w-md w-full p-6 sm:p-7 border border-[#D9C9AE] shadow-xl space-y-5 animate-fadeIn">
              <div className="flex items-start gap-3.5">
                <div className="w-11 h-11 rounded-full bg-amber-100 text-amber-800 flex items-center justify-center shrink-0">
                  <AlertTriangle className="w-5 h-5" />
                </div>
                <div>
                  <h2
                    id="delete-confirm-title"
                    className="font-serif text-xl font-medium text-[#263F32]"
                  >
                    Hapus produk ini dari keranjang?
                  </h2>
                  <p className="text-xs text-[#263F32]/70 mt-1">
                    Produk yang dihapus dapat Anda tambahkan kembali kapan saja dari katalog Artani.
                  </p>
                </div>
              </div>

              {/* Item Preview */}
              <div className="p-3.5 bg-[#F5F1E8]/70 rounded-xl border border-[#D9C9AE]/50 flex items-center gap-3.5">
                <div className="w-14 h-14 rounded-lg overflow-hidden shrink-0 border border-[#D9C9AE]/40">
                  <ImageWithFallback
                    src={itemPendingDeletion.product.image}
                    alt={itemPendingDeletion.product.name}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="min-w-0 flex-1">
                  <p className="text-[11px] font-mono text-[#647A61]">
                    {itemPendingDeletion.selectedSku}
                  </p>
                  <p className="font-serif text-sm font-medium text-[#263F32] truncate">
                    {itemPendingDeletion.product.name} ({itemPendingDeletion.selectedWeightGrams} g)
                  </p>
                  <p className="text-xs font-bold text-[#263F32] tabular-nums mt-0.5">
                    {itemPendingDeletion.quantity}x · {formatRupiah(itemPendingDeletion.unitPrice * itemPendingDeletion.quantity)}
                  </p>
                </div>
              </div>

              {/* Action Buttons (Strict Fitts's Law min-h-[48px]) */}
              <div className="flex items-center justify-end gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setItemPendingDeletion(null)}
                  className="min-h-[48px] px-5 rounded-lg border border-[#D9C9AE] bg-white text-[#263F32] text-sm font-medium hover:bg-[#F5F1E8] transition-colors cursor-pointer"
                >
                  Batal
                </button>
                <button
                  type="button"
                  onClick={handleConfirmRemove}
                  className="min-h-[48px] px-5 rounded-lg bg-red-700 hover:bg-red-800 text-white text-sm font-medium transition-colors cursor-pointer"
                >
                  Ya, Hapus
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Navigation Breadcrumb */}
        <div className="mb-6 flex items-center justify-between">
          <button
            onClick={onContinueShopping}
            className="min-h-[48px] px-4 -ml-4 inline-flex items-center gap-2 text-sm font-medium text-[#263F32] hover:text-[#647A61] transition-colors rounded-lg cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Lanjut Belanja</span>
          </button>
        </div>

        {/* Confirmation Modal if Order Completed */}
        {confirmedOrder && (
          <div className="fixed inset-0 z-50 bg-[#263F32]/80 backdrop-blur-xs flex items-center justify-center p-4 overflow-y-auto">
            <div className="bg-white rounded-2xl max-w-lg w-full p-6 sm:p-8 border border-[#D9C9AE] shadow-xl space-y-6 my-8 animate-fadeIn">
              <div className="text-center space-y-2">
                <div className="w-16 h-16 rounded-full bg-[#647A61]/20 text-[#263F32] flex items-center justify-center mx-auto">
                  <CheckCircle2 className="w-10 h-10 text-[#263F32]" />
                </div>
                <h2 className="font-serif text-2xl sm:text-3xl text-[#263F32]">
                  Pembayaran & Pesanan Dikonfirmasi!
                </h2>
                <p className="text-xs text-[#263F32]/70 font-mono">
                  No. Pesanan: <strong className="text-[#263F32]">{confirmedOrder.id}</strong>
                </p>
              </div>

              {/* Order summary breakdown */}
              <div className="p-4 bg-[#F5F1E8]/70 rounded-xl border border-[#D9C9AE]/50 text-xs text-[#263F32] space-y-2.5">
                <div className="flex justify-between">
                  <span className="text-[#263F32]/70">Penerima:</span>
                  <span className="font-semibold">{confirmedOrder.name}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#263F32]/70">Tujuan Pengiriman:</span>
                  <span className="font-medium text-right max-w-[220px]">{confirmedOrder.address}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#263F32]/70">Metode Pembayaran:</span>
                  <span className="font-semibold uppercase">{confirmedOrder.paymentMethod}</span>
                </div>
                <div className="pt-2 border-t border-[#D9C9AE]/40 flex justify-between font-bold text-sm text-[#263F32]">
                  <span>Total Dibayar (Termasuk Ongkir Makassar):</span>
                  <span className="tabular-nums">{formatRupiah(confirmedOrder.total)}</span>
                </div>
              </div>

              <div className="p-3 bg-[#647A61]/15 rounded-lg text-xs text-[#263F32] flex items-center gap-2">
                <Truck className="w-5 h-5 text-[#647A61] shrink-0" />
                <span>
                  Kurir lokal Makassar akan mengantarkan pesanan Anda dalam 1x24 jam.
                </span>
              </div>

              <button
                type="button"
                onClick={() => {
                  setConfirmedOrder(null);
                  onContinueShopping();
                }}
                className="w-full min-h-[48px] bg-[#263F32] hover:bg-[#1b2f24] text-[#F5F1E8] font-medium rounded-lg text-sm transition-colors cursor-pointer"
              >
                Kembali ke Beranda
              </button>
            </div>
          </div>
        )}

        {/* Empty Cart State */}
        {cartItems.length === 0 && !confirmedOrder ? (
          <div className="bg-white rounded-2xl p-12 text-center border border-[#D9C9AE]/50 max-w-lg mx-auto shadow-xs">
            <div className="w-16 h-16 rounded-full bg-[#F5F1E8] text-[#263F32] flex items-center justify-center mx-auto mb-4">
              <Sparkles className="w-8 h-8 text-[#647A61]" />
            </div>
            <h2 className="font-serif text-2xl sm:text-3xl text-[#263F32]">
              Keranjang Seduhan Kosong
            </h2>
            <p className="text-sm text-[#263F32]/70 mt-2 max-w-sm mx-auto">
              Anda belum memilih seduhan atau dried fruits. Temukan botani murni untuk ritual harian Anda.
            </p>
            <button
              onClick={onContinueShopping}
              className="mt-6 min-h-[48px] px-8 bg-[#263F32] text-[#F5F1E8] font-medium rounded-lg hover:bg-[#1b2f24] transition-colors cursor-pointer"
            >
              Mulai Belanja
            </button>
          </div>
        ) : (
          /* Main 2-Column Cart & Checkout Grid */
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            
            {/* Left Column (7 cols): Itemized Cart List */}
            <div className="lg:col-span-7 space-y-6">
              <div className="bg-white p-6 sm:p-8 rounded-2xl border border-[#D9C9AE]/50 shadow-xs">
                <div className="flex items-center justify-between pb-4 border-b border-[#F5F1E8]">
                  <h1 className="font-serif text-2xl font-normal text-[#263F32]">
                    Keranjang Belanja
                  </h1>
                  <span className="text-xs font-semibold uppercase tracking-wider text-[#647A61]">
                    {cartItems.length} Item Terpilih
                  </span>
                </div>

                {/* Item List */}
                <div className="divide-y divide-[#F5F1E8]">
                  {cartItems.map((item) => (
                    <div
                      key={item.selectedSku}
                      className="py-5 flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between"
                    >
                      {/* Image + Info */}
                      <div className="flex items-center gap-4">
                        <div className="w-20 h-20 rounded-lg overflow-hidden bg-[#ECE4D4]/40 shrink-0 border border-[#D9C9AE]/30">
                          <ImageWithFallback
                            src={item.product.image}
                            alt={item.product.name}
                            className="w-full h-full object-cover"
                          />
                        </div>
                        <div>
                          <span className="text-[11px] font-mono text-[#647A61]">
                            {item.selectedSku}
                          </span>
                          <h3 className="font-serif text-base font-medium text-[#263F32]">
                            {item.product.name}
                          </h3>
                          <p className="text-xs text-[#263F32]/70 mt-0.5">
                            Ukuran: <strong className="text-[#263F32]">{item.selectedWeightGrams} g</strong> · Satuan: {formatRupiah(item.unitPrice)}
                          </p>
                          <p className="text-sm font-bold text-[#263F32] mt-1 tabular-nums">
                            {formatRupiah(item.unitPrice * item.quantity)}
                          </p>
                        </div>
                      </div>

                      {/* Stepper + Remove (Strict Fitts's Law 48px touch targets) */}
                      <div className="flex items-center gap-3 self-end sm:self-center">
                        <div className="flex items-center border border-[#D9C9AE] rounded-lg bg-white overflow-hidden">
                          <button
                            type="button"
                            onClick={() =>
                              handleQuantityChange(item, item.quantity - 1)
                            }
                            className="min-h-[48px] min-w-[48px] flex items-center justify-center text-[#263F32] hover:bg-[#F5F1E8] active:scale-95 text-lg font-bold cursor-pointer"
                            aria-label={`Kurangi ${item.product.name}`}
                          >
                            -
                          </button>
                          <span className="w-10 text-center text-sm font-medium text-[#263F32] tabular-nums">
                            {item.quantity}
                          </span>
                          <button
                            type="button"
                            onClick={() =>
                              handleQuantityChange(item, item.quantity + 1)
                            }
                            className="min-h-[48px] min-w-[48px] flex items-center justify-center text-[#263F32] hover:bg-[#F5F1E8] active:scale-95 text-lg font-bold cursor-pointer"
                            aria-label={`Tambah ${item.product.name}`}
                          >
                            +
                          </button>
                        </div>

                        {/* Remove item button (min 48px x 48px) triggers confirmation dialog */}
                        <button
                          type="button"
                          onClick={() => handleRequestRemove(item)}
                          className="min-h-[48px] min-w-[48px] flex items-center justify-center rounded-lg text-[#263F32]/60 hover:text-red-700 hover:bg-red-50 transition-colors cursor-pointer"
                          aria-label={`Hapus ${item.product.name} dari keranjang`}
                          title="Hapus Item"
                        >
                          <Trash2 className="w-5 h-5" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Transparent Shipping Info Card */}
              <div className="bg-white p-5 rounded-xl border border-[#D9C9AE]/50 flex items-start gap-3.5 shadow-xs">
                <Truck className="w-5 h-5 text-[#647A61] shrink-0 mt-0.5" />
                <div className="text-xs text-[#263F32]">
                  <p className="font-semibold text-sm">
                    Biaya Ongkir Tetap Makassar: Rp10.000
                  </p>
                  <p className="text-[#263F32]/75 mt-0.5 leading-relaxed">
                    Pengiriman lokal flat rate ke seluruh penjuru kota Makassar (Rappocini, Panakkukang, dsb.) menggunakan kurir armada ramah lingkungan Artani.
                  </p>
                </div>
              </div>
            </div>

            {/* Right Column (5 cols): Guest Checkout & Payment Form */}
            <div className="lg:col-span-5 space-y-6">
              
              {/* Order Summary & Pricing Breakdown (Gestalt & Transparent Pricing) */}
              <div className="bg-white p-6 sm:p-8 rounded-2xl border border-[#D9C9AE]/50 shadow-xs space-y-4">
                <h2 className="font-serif text-xl font-medium text-[#263F32]">
                  Ringkasan Pembayaran
                </h2>

                <div className="space-y-3 text-sm pt-2 border-t border-[#F5F1E8]">
                  <div className="flex justify-between text-[#263F32]/80">
                    <span>Subtotal Produk:</span>
                    <span className="font-semibold text-[#263F32] tabular-nums">
                      {formatRupiah(subtotal)}
                    </span>
                  </div>

                  {/* Explicit Shipping Line Item */}
                  <div className="flex justify-between text-[#263F32]/80">
                    <span className="flex items-center gap-1.5">
                      <span>Ongkir Makassar:</span>
                      <span className="text-[11px] text-[#647A61] font-medium">
                        (Flat Rate)
                      </span>
                    </span>
                    <span className="font-semibold text-[#263F32] tabular-nums">
                      {formatRupiah(SHIPPING_COST_MAKASSAR)}
                    </span>
                  </div>

                  {/* Total Akhir */}
                  <div className="pt-3 border-t border-[#D9C9AE]/50 flex justify-between items-baseline">
                    <span className="font-serif text-lg font-medium text-[#263F32]">
                      Total Akhir:
                    </span>
                    <span className="text-2xl font-bold text-[#263F32] tabular-nums">
                      {formatRupiah(total)}
                    </span>
                  </div>
                </div>
              </div>

              {/* Guest Checkout Form (Low Cognitive Load, No Password Required) */}
              <form
                onSubmit={handleOrderSubmit}
                className="bg-white p-6 sm:p-8 rounded-2xl border border-[#D9C9AE]/50 shadow-xs space-y-5"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <h2 className="font-serif text-xl font-medium text-[#263F32]">
                      Checkout as Guest
                    </h2>
                    <span className="text-[11px] text-[#647A61] font-medium">
                      Tanpa Perlu Password
                    </span>
                  </div>
                  <p className="text-xs text-[#263F32]/70 mt-1">
                    Cukup masukkan nama dan alamat pengiriman di Makassar.
                  </p>
                </div>

                {formError && (
                  <div className="p-3 rounded-lg bg-red-50 border border-red-200 text-xs text-red-700 font-medium">
                    {formError}
                  </div>
                )}

                <div className="space-y-3.5">
                  {/* Full Name (Min 48px input) */}
                  <div>
                    <label htmlFor="guest-name" className="block text-xs font-semibold uppercase tracking-wider text-[#263F32] mb-1">
                      Nama Lengkap *
                    </label>
                    <input
                      id="guest-name"
                      type="text"
                      required
                      value={guestName}
                      onChange={(e) => {
                        setGuestName(e.target.value);
                        if (formError) setFormError(null);
                      }}
                      placeholder="Contoh: Nur Aisyah"
                      className="w-full min-h-[48px] px-4 bg-[#F5F1E8]/50 border border-[#D9C9AE] rounded-lg text-sm text-[#263F32] placeholder-[#263F32]/40 focus:outline-hidden focus:border-[#263F32]"
                    />
                  </div>

                  {/* Phone / WhatsApp (Min 48px input) */}
                  <div>
                    <label htmlFor="guest-phone" className="block text-xs font-semibold uppercase tracking-wider text-[#263F32] mb-1">
                      No. WhatsApp / Telepon
                    </label>
                    <input
                      id="guest-phone"
                      type="tel"
                      value={guestPhone}
                      onChange={(e) => setGuestPhone(e.target.value)}
                      placeholder="Contoh: 0812-3456-7890"
                      className="w-full min-h-[48px] px-4 bg-[#F5F1E8]/50 border border-[#D9C9AE] rounded-lg text-sm text-[#263F32] placeholder-[#263F32]/40 focus:outline-hidden focus:border-[#263F32]"
                    />
                  </div>

                  {/* District / Kecamatan in Makassar */}
                  <div>
                    <label htmlFor="guest-district" className="block text-xs font-semibold uppercase tracking-wider text-[#263F32] mb-1">
                      Kecamatan di Makassar *
                    </label>
                    <select
                      id="guest-district"
                      value={guestDistrict}
                      onChange={(e) => setGuestDistrict(e.target.value)}
                      className="w-full min-h-[48px] px-4 bg-[#F5F1E8]/50 border border-[#D9C9AE] rounded-lg text-sm font-medium text-[#263F32] focus:outline-hidden focus:border-[#263F32] cursor-pointer"
                    >
                      {makassarDistricts.map((dist) => (
                        <option key={dist} value={dist}>
                          Kecamatan {dist}
                        </option>
                      ))}
                    </select>
                  </div>

                  {/* Full Address (Min 48px height) */}
                  <div>
                    <label htmlFor="guest-address" className="block text-xs font-semibold uppercase tracking-wider text-[#263F32] mb-1">
                      Alamat Lengkap Pengiriman *
                    </label>
                    <textarea
                      id="guest-address"
                      required
                      rows={2}
                      value={guestAddress}
                      onChange={(e) => {
                        setGuestAddress(e.target.value);
                        if (formError) setFormError(null);
                      }}
                      placeholder="Nama jalan, nomor rumah / patokan, RT/RW..."
                      className="w-full p-3 bg-[#F5F1E8]/50 border border-[#D9C9AE] rounded-lg text-sm text-[#263F32] placeholder-[#263F32]/40 focus:outline-hidden focus:border-[#263F32]"
                    />
                  </div>

                  {/* Delivery Notes */}
                  <div>
                    <label htmlFor="guest-notes" className="block text-xs font-semibold uppercase tracking-wider text-[#263F32] mb-1">
                      Catatan untuk Penjual / Kurir (Opsional)
                    </label>
                    <input
                      id="guest-notes"
                      type="text"
                      value={deliveryNotes}
                      onChange={(e) => setDeliveryNotes(e.target.value)}
                      placeholder="Contoh: Titipkan di pos satpam / kemasan toples"
                      className="w-full min-h-[48px] px-4 bg-[#F5F1E8]/50 border border-[#D9C9AE] rounded-lg text-sm text-[#263F32] placeholder-[#263F32]/40 focus:outline-hidden focus:border-[#263F32]"
                    />
                  </div>
                </div>

                {/* Payment Method Selection (Buttons: QRIS, Dompet Digital, Transfer Bank) */}
                <div className="pt-3 border-t border-[#F5F1E8]">
                  <label className="block text-xs font-semibold uppercase tracking-wider text-[#263F32] mb-2.5">
                    Metode Pembayaran:
                  </label>
                  <div className="grid grid-cols-1 gap-2.5">
                    {/* Method 1: QRIS */}
                    <button
                      type="button"
                      onClick={() => setPaymentMethod('qris')}
                      className={`min-h-[48px] px-4 rounded-xl border text-sm font-medium flex items-center justify-between transition-all cursor-pointer ${
                        paymentMethod === 'qris'
                          ? 'bg-[#263F32] text-[#F5F1E8] border-[#263F32] shadow-xs'
                          : 'bg-white text-[#263F32] border-[#D9C9AE] hover:bg-[#F5F1E8]'
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <QrCode className="w-5 h-5" />
                        <span>QRIS</span>
                      </div>
                      <span className="text-xs opacity-75">Instant Scan All Bank/E-Wallet</span>
                    </button>

                    {/* Method 2: Dompet Digital (GoPay/OVO) */}
                    <button
                      type="button"
                      onClick={() => setPaymentMethod('ewallet')}
                      className={`min-h-[48px] px-4 rounded-xl border text-sm font-medium flex items-center justify-between transition-all cursor-pointer ${
                        paymentMethod === 'ewallet'
                          ? 'bg-[#263F32] text-[#F5F1E8] border-[#263F32] shadow-xs'
                          : 'bg-white text-[#263F32] border-[#D9C9AE] hover:bg-[#F5F1E8]'
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <Smartphone className="w-5 h-5" />
                        <span>Dompet Digital (GoPay/OVO)</span>
                      </div>
                      <span className="text-xs opacity-75">Otomatis</span>
                    </button>

                    {/* Method 3: Transfer Bank */}
                    <button
                      type="button"
                      onClick={() => setPaymentMethod('bank_transfer')}
                      className={`min-h-[48px] px-4 rounded-xl border text-sm font-medium flex items-center justify-between transition-all cursor-pointer ${
                        paymentMethod === 'bank_transfer'
                          ? 'bg-[#263F32] text-[#F5F1E8] border-[#263F32] shadow-xs'
                          : 'bg-white text-[#263F32] border-[#D9C9AE] hover:bg-[#F5F1E8]'
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <Building2 className="w-5 h-5" />
                        <span>Transfer Bank</span>
                      </div>
                      <span className="text-xs opacity-75">BCA / Mandiri</span>
                    </button>
                  </div>
                </div>

                {/* Active Payment Step Panel: Realistic QRIS Barcode or Bank Info */}
                {paymentMethod === 'qris' && (
                  <div className="p-4 sm:p-5 bg-[#F5F1E8]/60 border border-[#D9C9AE] rounded-xl text-center space-y-3">
                    <div className="flex items-center justify-between text-xs text-[#263F32]">
                      <span className="font-semibold uppercase tracking-wider text-[#647A61]">
                        Standar QRIS Nasional
                      </span>
                      <span className="font-mono text-[11px] text-[#263F32]/70">
                        NMID: ID102345678910
                      </span>
                    </div>

                    <div className="max-w-[260px] aspect-square mx-auto rounded-xl overflow-hidden border-2 border-[#263F32]/20 shadow-sm bg-white">
                      <ImageWithFallback
                        src={QRIS_BARCODE_IMAGE}
                        alt="QRIS Barcode Artani Eco Bulkstore"
                        className="w-full h-full object-cover"
                      />
                    </div>

                    <p className="text-xs text-[#263F32]/80">
                      Pindai barcode QRIS di atas senilai <strong className="text-[#263F32] tabular-nums">{formatRupiah(total)}</strong> melalui aplikasi m-Banking atau E-Wallet Anda, lalu klik tombol di bawah.
                    </p>
                  </div>
                )}

                {paymentMethod === 'ewallet' && (
                  <div className="p-4 bg-[#F5F1E8]/60 border border-[#D9C9AE] rounded-xl text-xs text-[#263F32] space-y-1.5">
                    <p className="font-semibold text-[#263F32]">Pembayaran GoPay / OVO Instan</p>
                    <p className="text-[#263F32]/75">
                      Notifikasi tagihan sebesar <strong className="tabular-nums">{formatRupiah(total)}</strong> akan dikirimkan ke nomor GoPay/OVO yang terdaftar.
                    </p>
                  </div>
                )}

                {paymentMethod === 'bank_transfer' && (
                  <div className="p-4 bg-[#F5F1E8]/60 border border-[#D9C9AE] rounded-xl space-y-2.5 text-xs">
                    <p className="font-semibold text-[#263F32]">Rekening Resmi Artani Eco Bulkstore:</p>
                    <div className="p-3 bg-white rounded-lg border border-[#D9C9AE]/50 flex items-center justify-between">
                      <div>
                        <p className="font-bold text-sm text-[#263F32] tabular-nums">BCA: 789-012-3456</p>
                        <p className="text-[11px] text-[#263F32]/70">a.n Artani Eco Bulkstore Makassar</p>
                      </div>
                      <button
                        type="button"
                        onClick={() => copyBankNumber('7890123456')}
                        className="min-h-[48px] px-3.5 bg-[#F5F1E8] border border-[#D9C9AE] rounded-lg text-[#263F32] font-medium flex items-center gap-1.5 hover:bg-[#D9C9AE]/40 cursor-pointer"
                      >
                        {copiedBank ? <Check className="w-4 h-4 text-emerald-700" /> : <Copy className="w-4 h-4" />}
                        <span>{copiedBank ? 'Tersalin' : 'Salin'}</span>
                      </button>
                    </div>
                  </div>
                )}

                {/* Prominent "Konfirmasi Pembayaran" Button directly below QRIS / Payment details (Min 48px height) */}
                <div className="pt-1">
                  <button
                    type="submit"
                    disabled={isSubmitting || cartItems.length === 0}
                    className="w-full min-h-[48px] px-8 py-3.5 bg-[#263F32] hover:bg-[#1b2f24] active:scale-[0.98] text-[#F5F1E8] font-semibold text-base rounded-lg transition-all shadow-md flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
                  >
                    {isSubmitting ? (
                      <span>Memverifikasi Pembayaran...</span>
                    ) : (
                      <>
                        <ShieldCheck className="w-5 h-5 text-[#D9C9AE]" />
                        <span>Konfirmasi Pembayaran ({formatRupiah(total)})</span>
                      </>
                    )}
                  </button>
                </div>

                <div className="flex items-center justify-center gap-2 text-[11px] text-[#263F32]/60 pt-1">
                  <span>🔒 Transaksi Aman</span>
                  <span aria-hidden="true">·</span>
                  <span>100% Bebas Biaya Tersembunyi</span>
                </div>
              </form>

            </div>

          </div>
        )}

      </div>
    </div>
  );
};
