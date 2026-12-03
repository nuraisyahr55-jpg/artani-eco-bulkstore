import React, { useState, useEffect } from 'react';
import { Product } from '../types';
import { ImageWithFallback } from './ImageWithFallback';
import { formatRupiah } from '../utils/cart';
import {
  ArrowLeft,
  Check,
  ChevronDown,
  ChevronUp,
  ShieldCheck,
  Truck,
  Leaf,
  Clock,
  Thermometer,
  Sparkles,
} from 'lucide-react';

interface ProductDetailViewProps {
  product: Product;
  allProducts: Product[];
  onBackToShop: () => void;
  onAddToCart: (
    product: Product,
    quantity: number,
    selectedWeightGrams: number,
    selectedSku: string,
    unitPrice: number
  ) => void;
  onSelectRelatedProduct?: (product: Product) => void;
}

export const ProductDetailView: React.FC<ProductDetailViewProps> = ({
  product,
  allProducts,
  onBackToShop,
  onAddToCart,
  onSelectRelatedProduct,
}) => {
  // If product has variants, initialize with current product
  const [selectedWeight, setSelectedWeight] = useState<number>(product.weightGrams);
  const [selectedSku, setSelectedSku] = useState<string>(product.id);
  const [selectedPrice, setSelectedPrice] = useState<number>(product.price);
  const [selectedInStock, setSelectedInStock] = useState<boolean>(product.inStock);

  useEffect(() => {
    setSelectedWeight(product.weightGrams);
    setSelectedSku(product.id);
    setSelectedPrice(product.price);
    setSelectedInStock(product.inStock);
  }, [product]);

  const [quantity, setQuantity] = useState<number>(1);
  const [isAccordionOpen, setIsAccordionOpen] = useState<boolean>(false);
  const [justAdded, setJustAdded] = useState<boolean>(false);

  // Available size variants for this SKU series (e.g. 15g & 30g)
  const availableVariants = product.variants || [
    {
      weightGrams: product.weightGrams,
      weightLabel: product.weightLabel,
      sku: product.id,
      price: product.price,
      inStock: product.inStock,
    },
  ];

  const handleVariantSelect = (variant: {
    weightGrams: number;
    weightLabel: string;
    sku: string;
    price: number;
    inStock: boolean;
  }) => {
    setSelectedWeight(variant.weightGrams);
    setSelectedSku(variant.sku);
    setSelectedPrice(variant.price);
    setSelectedInStock(variant.inStock);

    // If related product exists in master dataset, update active product
    const matchingProduct = allProducts.find((p) => p.id === variant.sku);
    if (matchingProduct && onSelectRelatedProduct && matchingProduct.id !== product.id) {
      onSelectRelatedProduct(matchingProduct);
    }
  };

  const handleAddToCartClick = () => {
    if (!selectedInStock) return;
    onAddToCart(product, quantity, selectedWeight, selectedSku, selectedPrice);
    setJustAdded(true);
    setTimeout(() => setJustAdded(false), 2000);
  };

  return (
    <div className="bg-[#F5F1E8] min-h-screen py-8 sm:py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Back Button Navigation (Min 48px height) */}
        <div className="mb-6">
          <button
            onClick={onBackToShop}
            className="min-h-[48px] px-4 -ml-4 inline-flex items-center gap-2 text-sm font-medium text-[#263F32] hover:text-[#647A61] transition-colors rounded-lg focus:outline-hidden cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Kembali ke Katalog Belanja</span>
          </button>
        </div>

        {/* Product Detail Layout: Left Photo | Right Product Specs */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 bg-white p-6 sm:p-10 rounded-2xl border border-[#D9C9AE]/50 shadow-xs">
          
          {/* Left Column: Large Clear Photo */}
          <div className="lg:col-span-6 space-y-4">
            <div className="aspect-square w-full rounded-xl overflow-hidden bg-[#ECE4D4]/40 border border-[#D9C9AE]/40 shadow-xs">
              <ImageWithFallback
                src={product.image}
                alt={product.name}
                className="w-full h-full object-cover"
                fallbackText={product.name}
              />
            </div>

            {/* Quality assurance badges */}
            <div className="grid grid-cols-3 gap-3 pt-2 text-center text-xs text-[#263F32]">
              <div className="p-3 bg-[#F5F1E8]/70 rounded-lg border border-[#D9C9AE]/40">
                <Leaf className="w-4 h-4 mx-auto mb-1 text-[#647A61]" />
                <span className="font-medium">100% Organik</span>
              </div>
              <div className="p-3 bg-[#F5F1E8]/70 rounded-lg border border-[#D9C9AE]/40">
                <Truck className="w-4 h-4 mx-auto mb-1 text-[#647A61]" />
                <span className="font-medium">Dikirim dr Makassar</span>
              </div>
              <div className="p-3 bg-[#F5F1E8]/70 rounded-lg border border-[#D9C9AE]/40">
                <ShieldCheck className="w-4 h-4 mx-auto mb-1 text-[#647A61]" />
                <span className="font-medium">Garansi Mutu</span>
              </div>
            </div>
          </div>

          {/* Right Column: Title, Rating, Price, Size Variants, CTA, Accordion */}
          <div className="lg:col-span-6 flex flex-col justify-between">
            <div>
              {/* Category & SKU */}
              <div className="flex items-center gap-2 text-xs uppercase tracking-widest text-[#647A61] font-medium">
                <span>{product.categoryLabel}</span>
                <span aria-hidden="true">·</span>
                <span className="font-mono text-[#263F32]/60">SKU: {selectedSku}</span>
              </div>

              {/* Title */}
              <h1 className="font-serif text-3xl sm:text-4xl font-normal text-[#263F32] mt-2">
                {product.name}
              </h1>

              {/* Rating */}
              <div className="flex items-center gap-3 mt-3">
                <div className="flex items-center text-amber-600 text-sm">
                  {'★'.repeat(5)}
                </div>
                <span className="text-sm font-semibold text-[#263F32] tabular-nums">
                  {product.rating.toFixed(1)}
                </span>
                <span className="text-xs text-[#263F32]/60">
                  ({product.reviewCount} ulasan pembeli)
                </span>
              </div>

              {/* Price */}
              <div className="mt-4 pt-4 border-t border-[#F5F1E8]">
                <div className="text-3xl font-bold text-[#263F32] tabular-nums">
                  {formatRupiah(selectedPrice)}
                </div>
                <p className="text-xs text-[#263F32]/60 mt-1">
                  Sudah termasuk kemasan ramah lingkungan food-grade ziplock atau pouch kain.
                </p>
              </div>

              {/* Size Variants Buttons (15g / 30g / 50g) - Strict Fitts's Law min-h-[48px] */}
              <div className="mt-6">
                <label className="block text-xs font-semibold uppercase tracking-wider text-[#263F32] mb-2.5">
                  Pilih Ukuran / Gramatur:
                </label>
                <div className="flex flex-wrap gap-3">
                  {availableVariants.map((variant) => {
                    const isSelected = selectedSku === variant.sku;
                    return (
                      <button
                        key={variant.sku}
                        type="button"
                        onClick={() => handleVariantSelect(variant)}
                        className={`min-h-[48px] px-5 py-2.5 rounded-lg text-sm font-medium transition-all duration-200 border cursor-pointer flex items-center gap-2 ${
                          isSelected
                            ? 'bg-[#263F32] text-[#F5F1E8] border-[#263F32] shadow-xs'
                            : 'bg-white text-[#263F32] border-[#D9C9AE] hover:bg-[#F5F1E8]'
                        } ${!variant.inStock ? 'opacity-60' : ''}`}
                      >
                        <span>{variant.weightLabel}</span>
                        <span className="text-xs opacity-80">({formatRupiah(variant.price)})</span>
                        {!variant.inStock && (
                          <span className="text-[10px] text-amber-300 font-bold ml-1">Habis</span>
                        )}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Quantity Selector (Min 48px targets) */}
              <div className="mt-6">
                <label className="block text-xs font-semibold uppercase tracking-wider text-[#263F32] mb-2">
                  Jumlah:
                </label>
                <div className="flex items-center gap-3">
                  <div className="flex items-center border border-[#D9C9AE] rounded-lg bg-white overflow-hidden">
                    <button
                      type="button"
                      onClick={() => setQuantity(Math.max(1, quantity - 1))}
                      className="min-h-[48px] min-w-[48px] flex items-center justify-center text-[#263F32] hover:bg-[#F5F1E8] active:scale-95 transition-all text-lg font-bold"
                      aria-label="Kurangi jumlah"
                    >
                      -
                    </button>
                    <span className="w-12 text-center font-medium text-sm text-[#263F32] tabular-nums">
                      {quantity}
                    </span>
                    <button
                      type="button"
                      onClick={() => setQuantity(quantity + 1)}
                      className="min-h-[48px] min-w-[48px] flex items-center justify-center text-[#263F32] hover:bg-[#F5F1E8] active:scale-95 transition-all text-lg font-bold"
                      aria-label="Tambah jumlah"
                    >
                      +
                    </button>
                  </div>
                  <span className="text-xs text-[#263F32]/70">
                    Total berat seduh: {selectedWeight * quantity} g
                  </span>
                </div>
              </div>

              {/* Shipping Estimate text (Near Add to Cart button as requested) */}
              <div className="mt-6 p-3.5 bg-[#F5F1E8]/80 border border-[#D9C9AE]/60 rounded-lg flex items-center gap-3">
                <Truck className="w-5 h-5 text-[#647A61] shrink-0" />
                <div className="text-xs text-[#263F32]">
                  <span className="font-semibold text-[#263F32]">
                    Estimasi Ongkir ke Makassar: Rp10.000
                  </span>
                  <p className="text-[11px] text-[#263F32]/70 mt-0.5">
                    Pengiriman lokal same-day / next-day instan ke seluruh wilayah kota Makassar.
                  </p>
                </div>
              </div>

              {/* Add to Cart CTA (Min 48px height with immediate feedback) */}
              <div className="mt-4">
                <button
                  type="button"
                  onClick={handleAddToCartClick}
                  disabled={!selectedInStock}
                  className={`w-full min-h-[48px] px-8 py-3.5 rounded-lg font-medium text-base transition-all duration-200 flex items-center justify-center gap-2 cursor-pointer shadow-sm ${
                    !selectedInStock
                      ? 'bg-neutral-200 text-neutral-400 cursor-not-allowed border border-neutral-300'
                      : justAdded
                      ? 'bg-[#647A61] text-[#F5F1E8] scale-[0.99]'
                      : 'bg-[#263F32] text-[#F5F1E8] hover:bg-[#1b2f24] active:scale-[0.98]'
                  }`}
                >
                  {!selectedInStock ? (
                    <span>Stok Habis / Out of Stock</span>
                  ) : justAdded ? (
                    <>
                      <Check className="w-5 h-5 text-[#D9C9AE]" />
                      <span className="font-semibold text-[#F5F1E8]">✓ Ditambahkan ke Keranjang</span>
                    </>
                  ) : (
                    <>
                      <span>Tambah ke Keranjang</span>
                      <span className="opacity-80">· {formatRupiah(selectedPrice * quantity)}</span>
                    </>
                  )}
                </button>
              </div>

              {/* Accordion: Kebijakan Retur / Garansi Kualitas (As required) */}
              <div className="mt-6 border border-[#D9C9AE]/60 rounded-xl overflow-hidden bg-[#F5F1E8]/40">
                <button
                  type="button"
                  onClick={() => setIsAccordionOpen(!isAccordionOpen)}
                  className="w-full min-h-[48px] px-5 py-3 flex items-center justify-between text-left text-sm font-medium text-[#263F32] hover:bg-[#F5F1E8] transition-colors cursor-pointer"
                  aria-expanded={isAccordionOpen}
                >
                  <div className="flex items-center gap-2">
                    <ShieldCheck className="w-4 h-4 text-[#647A61]" />
                    <span>Kebijakan Retur / Garansi Kualitas</span>
                  </div>
                  {isAccordionOpen ? (
                    <ChevronUp className="w-4 h-4 text-[#263F32]/70" />
                  ) : (
                    <ChevronDown className="w-4 h-4 text-[#263F32]/70" />
                  )}
                </button>

                {isAccordionOpen && (
                  <div className="px-5 pb-5 pt-1 text-xs text-[#263F32]/80 space-y-2 border-t border-[#D9C9AE]/40 leading-relaxed bg-white">
                    <p className="font-semibold text-[#263F32]">
                      100% Artani Botanical Quality Guarantee
                    </p>
                    <p>
                      • <strong>Garansi Kesegaran:</strong> Semua botani dikeringkan secara higienis dan bebas jamur atau serangga. Jika Anda menerima produk dalam keadaan rusak, lembab, atau tidak wajar, kami akan mengganti produk baru tanpa biaya tambahan.
                    </p>
                    <p>
                      • <strong>Syarat Klaim:</strong> Cukup sertakan video unboxing dan foto label SKU paket dalam waktu <strong>7 hari</strong> setelah paket diterima di alamat Anda di Makassar atau kota lainnya.
                    </p>
                    <p>
                      • <strong>Layanan Pelanggan Cepat:</strong> Hubungi WhatsApp tim kami di 0811512348 atau email ke hello@artanibulkstore.com untuk penggantian kilat.
                    </p>
                  </div>
                )}
              </div>

            </div>

            {/* Botanical Description & Brewing Ritual Guide */}
            <div className="mt-8 pt-6 border-t border-[#F5F1E8] space-y-4">
              <div>
                <h3 className="font-serif text-lg font-medium text-[#263F32]">
                  Deskripsi & Manfaat Seduhan
                </h3>
                <p className="text-sm text-[#263F32]/80 mt-1 leading-relaxed">
                  {product.description}
                </p>
              </div>

              {product.ingredientThumbnails && product.ingredientThumbnails.length > 0 && (
                <div className="pt-2">
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#647A61] mb-2.5">
                    Komposisi Bahan Baku Murni (Ingredient Transparency):
                  </p>
                  <div className="grid grid-cols-3 gap-3">
                    {product.ingredientThumbnails.map((ing) => (
                      <div
                        key={ing.name}
                        className="flex items-center gap-2.5 p-2 rounded-lg bg-[#F5F1E8]/70 border border-[#D9C9AE]/50"
                      >
                        <div className="w-11 h-11 rounded-md overflow-hidden shrink-0 border border-[#D9C9AE]/60">
                          <ImageWithFallback
                            src={ing.image}
                            alt={ing.name}
                            className="w-full h-full object-cover"
                          />
                        </div>
                        <div className="min-w-0">
                          <p className="text-xs font-semibold text-[#263F32] truncate">
                            {ing.name}
                          </p>
                          <p className="text-[10px] text-[#263F32]/65 truncate">
                            {ing.role}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Brewing Guide */}
              <div className="p-4 bg-[#F5F1E8]/70 rounded-xl border border-[#D9C9AE]/40">
                <h4 className="text-xs uppercase tracking-wider font-semibold text-[#647A61] mb-2 flex items-center gap-1.5">
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>Petunjuk Ritual Seduh (Brewing Guide)</span>
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs text-[#263F32]">
                  <div className="flex items-center gap-2">
                    <Thermometer className="w-4 h-4 text-[#647A61]" />
                    <span>Suhu Air: <strong>85°C – 90°C</strong></span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Clock className="w-4 h-4 text-[#647A61]" />
                    <span>Waktu Seduh: <strong>3 – 5 Menit</strong></span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Leaf className="w-4 h-4 text-[#647A61]" />
                    <span>Takaran: <strong>2-3 g / 200 ml air</strong></span>
                  </div>
                </div>
              </div>

              {/* Tasting notes */}
              {product.tastingNotes && product.tastingNotes.length > 0 && (
                <div className="text-xs text-[#263F32]/80 flex flex-wrap items-center gap-2">
                  <span className="font-semibold text-[#647A61]">Karakter Rasa:</span>
                  {product.tastingNotes.map((note, idx) => (
                    <React.Fragment key={note}>
                      <span>{note}</span>
                      {idx < product.tastingNotes.length - 1 && <span aria-hidden="true">·</span>}
                    </React.Fragment>
                  ))}
                </div>
              )}
            </div>

          </div>

        </div>

      </div>
    </div>
  );
};
