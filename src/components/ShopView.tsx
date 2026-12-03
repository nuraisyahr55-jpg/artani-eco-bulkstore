import React, { useState, useMemo } from 'react';
import { Product, ProductCategory } from '../types';
import { ProductCard } from './ProductCard';
import { Search, X, SlidersHorizontal } from 'lucide-react';

interface ShopViewProps {
  products: Product[];
  selectedCategory: ProductCategory | 'all';
  onSelectCategory: (cat: ProductCategory | 'all') => void;
  onViewProduct: (product: Product) => void;
  onQuickAdd: (product: Product) => void;
  searchQuery: string;
  onSearchChange: (q: string) => void;
}

export const ShopView: React.FC<ShopViewProps> = ({
  products,
  selectedCategory,
  onSelectCategory,
  onViewProduct,
  onQuickAdd,
  searchQuery,
  onSearchChange,
}) => {
  const [sortBy, setSortBy] = useState<'featured' | 'price-asc' | 'price-desc' | 'name'>('featured');

  // Filter & sort logic
  const filteredProducts = useMemo(() => {
    return products.filter((p) => {
      // Category filter
      const matchesCategory =
        selectedCategory === 'all' || p.category === selectedCategory;

      // Search filter
      const query = searchQuery.toLowerCase().trim();
      const matchesSearch =
        !query ||
        p.name.toLowerCase().includes(query) ||
        p.id.toLowerCase().includes(query) ||
        p.categoryLabel.toLowerCase().includes(query) ||
        p.ingredients.some((i) => i.toLowerCase().includes(query));

      return matchesCategory && matchesSearch;
    }).sort((a, b) => {
      if (sortBy === 'price-asc') return a.price - b.price;
      if (sortBy === 'price-desc') return b.price - a.price;
      if (sortBy === 'name') return a.name.localeCompare(b.name);
      return 0; // default order
    });
  }, [products, selectedCategory, searchQuery, sortBy]);

  const categories: { id: ProductCategory | 'all'; label: string }[] = [
    { id: 'all', label: 'All Products (14 SKUs)' },
    { id: 'tisane', label: 'Tisane Bunga' },
    { id: 'tea', label: 'Tea & Blends' },
    { id: 'fruits', label: 'Dried Fruits' },
  ];

  return (
    <div className="bg-[#F5F1E8] min-h-screen py-10 sm:py-14">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header Breadcrumb & Title */}
        <div className="mb-8">
          <div className="flex items-center gap-2 text-xs text-[#263F32]/60 uppercase tracking-widest font-medium">
            <span>Catalog</span>
            <span aria-hidden="true">/</span>
            <span className="text-[#647A61]">Artani Bulkstore</span>
          </div>
          <h1 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-normal text-[#263F32] mt-2">
            The Botanical Pantry
          </h1>
          <p className="mt-2 text-sm sm:text-base text-[#263F32]/75 max-w-2xl font-light">
            Semua produk ditimbang murni tanpa gula atau pengawet sintetis. Dikirim langsung dari rumah seduh kami di Rappocini, Makassar.
          </p>
        </div>

        {/* Search, Filter Tabs & Sort Controls */}
        <div className="bg-white p-4 sm:p-6 rounded-xl border border-[#D9C9AE]/50 shadow-xs mb-10 space-y-4">
          
          {/* Top row: Search input & sort dropdown */}
          <div className="flex flex-col md:flex-row gap-4 items-stretch md:items-center justify-between">
            {/* Search Input (Min 48px height) */}
            <div className="relative flex-1">
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => onSearchChange(e.target.value)}
                placeholder="Cari SKU (TSN-ROS, FRT-CTR) atau nama bahan..."
                className="w-full min-h-[48px] pl-11 pr-10 bg-[#F5F1E8]/50 border border-[#D9C9AE] rounded-lg text-sm text-[#263F32] placeholder-[#263F32]/50 focus:outline-hidden focus:border-[#263F32]"
              />
              <Search className="w-5 h-5 text-[#263F32]/60 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => onSearchChange('')}
                  className="min-h-[48px] min-w-[48px] absolute right-0 top-0 flex items-center justify-center text-[#263F32]/60 hover:text-[#263F32]"
                  aria-label="Bersihkan pencarian"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>

            {/* Sort Selector (Min 48px height) */}
            <div className="flex items-center gap-2 shrink-0">
              <label htmlFor="shop-sort" className="text-xs font-medium text-[#263F32]/70 flex items-center gap-1.5 shrink-0">
                <SlidersHorizontal className="w-4 h-4 text-[#647A61]" />
                <span className="hidden sm:inline">Urutkan:</span>
              </label>
              <select
                id="shop-sort"
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as any)}
                className="min-h-[48px] px-4 bg-[#F5F1E8]/50 border border-[#D9C9AE] rounded-lg text-sm font-medium text-[#263F32] focus:outline-hidden focus:border-[#263F32] cursor-pointer"
              >
                <option value="featured">Paling Populer</option>
                <option value="price-asc">Harga: Rendah ke Tinggi</option>
                <option value="price-desc">Harga: Tinggi ke Rendah</option>
                <option value="name">Nama Produk (A-Z)</option>
              </select>
            </div>
          </div>

          {/* Bottom row: Category Filter Buttons (Strict Fitts's Law min-h-[48px]) */}
          <div className="flex flex-wrap items-center gap-2 pt-2 border-t border-[#F5F1E8]">
            {categories.map((cat) => {
              const isActive = selectedCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  onClick={() => onSelectCategory(cat.id)}
                  className={`min-h-[48px] px-5 rounded-lg text-sm font-medium transition-all cursor-pointer flex items-center justify-center ${
                    isActive
                      ? 'bg-[#263F32] text-[#F5F1E8] shadow-xs'
                      : 'bg-[#F5F1E8]/70 text-[#263F32] hover:bg-[#D9C9AE]/50 border border-[#D9C9AE]/40'
                  }`}
                >
                  {cat.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Results Count & Active Status */}
        <div className="flex items-center justify-between mb-6 text-xs text-[#263F32]/70">
          <div>
            Menampilkan <span className="font-semibold text-[#263F32] tabular-nums">{filteredProducts.length}</span> dari{' '}
            <span className="font-semibold text-[#263F32] tabular-nums">14 SKU</span> produk Artani
          </div>
          {searchQuery && (
            <div>
              Hasil untuk: <span className="font-semibold text-[#263F32]">"{searchQuery}"</span>
            </div>
          )}
        </div>

        {/* 14 SKUs Grid */}
        {filteredProducts.length === 0 ? (
          <div className="bg-white rounded-xl p-12 text-center border border-[#D9C9AE]/50 max-w-md mx-auto my-12">
            <p className="font-serif text-2xl text-[#263F32]">Produk tidak ditemukan</p>
            <p className="text-sm text-[#263F32]/70 mt-2">
              Tidak ada produk yang cocok dengan kata kunci "{searchQuery}". Silakan coba kata kunci lain atau reset filter.
            </p>
            <button
              onClick={() => {
                onSearchChange('');
                onSelectCategory('all');
              }}
              className="mt-6 min-h-[48px] px-6 bg-[#263F32] text-[#F5F1E8] rounded-lg text-sm font-medium hover:bg-[#1b2f24] transition-colors"
            >
              Reset Filter
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredProducts.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                onViewProduct={onViewProduct}
                onQuickAdd={onQuickAdd}
              />
            ))}
          </div>
        )}

      </div>
    </div>
  );
};
