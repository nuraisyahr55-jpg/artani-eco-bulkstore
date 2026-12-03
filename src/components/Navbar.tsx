import React, { useState } from 'react';
import { ViewType } from '../types';
import { Search, ShoppingBag, X, Menu } from 'lucide-react';

interface NavbarProps {
  currentView: ViewType;
  onNavigate: (view: ViewType) => void;
  cartCount: number;
  onOpenCart: () => void;
  searchQuery: string;
  onSearchChange: (query: string) => void;
  onSearchSubmit: (query: string) => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  currentView,
  onNavigate,
  cartCount,
  onOpenCart,
  searchQuery,
  onSearchChange,
  onSearchSubmit,
}) => {
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleNavClick = (view: ViewType) => {
    onNavigate(view);
    setMobileMenuOpen(false);
    setIsSearchOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSearchFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      onSearchSubmit(searchQuery);
      setIsSearchOpen(false);
    }
  };

  return (
    <header className="sticky top-0 z-40 bg-[#263F32] text-[#F5F1E8] shadow-md transition-all">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          
          {/* Left: Brand Wordmark (Fitts's Law touch target) */}
          <div className="flex items-center">
            <button
              onClick={() => handleNavClick('home')}
              className="flex items-center gap-3 text-left group min-h-[48px] min-w-[48px] py-2 focus:outline-hidden focus-visible:ring-2 focus-visible:ring-[#D9C9AE]"
              aria-label="ARTANI Eco Bulkstore Home"
            >
              <div className="w-9 h-9 rounded-full bg-[#D9C9AE]/20 border border-[#D9C9AE]/40 flex items-center justify-center text-[#D9C9AE] font-serif text-lg font-bold group-hover:bg-[#D9C9AE]/30 transition-colors">
                A
              </div>
              <div className="flex flex-col">
                <span className="font-serif text-lg sm:text-xl tracking-wider font-semibold text-[#F5F1E8] group-hover:text-[#D9C9AE] transition-colors leading-tight">
                  ARTANI
                </span>
                <span className="text-[10px] tracking-widest uppercase text-[#D9C9AE]/80 font-sans">
                  Eco Bulkstore
                </span>
              </div>
            </button>
          </div>

          {/* Center: Desktop Navigation Links */}
          <nav className="hidden md:flex items-center space-x-8" aria-label="Main Navigation">
            <button
              onClick={() => handleNavClick('home')}
              className={`min-h-[48px] px-3 inline-flex items-center text-sm font-medium transition-colors cursor-pointer ${
                currentView === 'home'
                  ? 'text-[#D9C9AE] border-b-2 border-[#D9C9AE]'
                  : 'text-[#F5F1E8]/80 hover:text-[#D9C9AE]'
              }`}
            >
              Home
            </button>
            <button
              onClick={() => handleNavClick('shop')}
              className={`min-h-[48px] px-3 inline-flex items-center text-sm font-medium transition-colors cursor-pointer ${
                currentView === 'shop' || currentView === 'product-detail'
                  ? 'text-[#D9C9AE] border-b-2 border-[#D9C9AE]'
                  : 'text-[#F5F1E8]/80 hover:text-[#D9C9AE]'
              }`}
            >
              Shop
            </button>
            <button
              onClick={() => handleNavClick('about')}
              className={`min-h-[48px] px-3 inline-flex items-center text-sm font-medium transition-colors cursor-pointer ${
                currentView === 'about'
                  ? 'text-[#D9C9AE] border-b-2 border-[#D9C9AE]'
                  : 'text-[#F5F1E8]/80 hover:text-[#D9C9AE]'
              }`}
            >
              About
            </button>
          </nav>

          {/* Right: Search & Cart Icon Buttons (Min 48px x 48px) */}
          <div className="flex items-center space-x-2">
            {/* Search Trigger */}
            <button
              onClick={() => setIsSearchOpen(!isSearchOpen)}
              className="min-h-[48px] min-w-[48px] flex items-center justify-center rounded-full text-[#F5F1E8] hover:text-[#D9C9AE] hover:bg-[#20362b] active:scale-95 transition-all focus:outline-hidden focus-visible:ring-2 focus-visible:ring-[#D9C9AE]"
              aria-label="Cari produk bulkstore"
              title="Search"
            >
              {isSearchOpen ? <X className="w-5 h-5" /> : <Search className="w-5 h-5" />}
            </button>

            {/* Cart Icon with Item Counter Badge */}
            <button
              onClick={onOpenCart}
              className="relative min-h-[48px] min-w-[48px] flex items-center justify-center rounded-full text-[#F5F1E8] hover:text-[#D9C9AE] hover:bg-[#20362b] active:scale-95 transition-all focus:outline-hidden focus-visible:ring-2 focus-visible:ring-[#D9C9AE]"
              aria-label={`Keranjang belanja: ${cartCount} item`}
              title="Shopping Cart"
            >
              <ShoppingBag className="w-5 h-5" />
              {cartCount > 0 && (
                <span className="absolute top-2 right-2 bg-[#D9C9AE] text-[#263F32] text-xs font-bold w-5 h-5 rounded-full flex items-center justify-center shadow-xs">
                  {cartCount}
                </span>
              )}
            </button>

            {/* Mobile Menu Toggle Button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden min-h-[48px] min-w-[48px] flex items-center justify-center rounded-full text-[#F5F1E8] hover:text-[#D9C9AE] hover:bg-[#20362b] active:scale-95 transition-all focus:outline-hidden focus-visible:ring-2 focus-visible:ring-[#D9C9AE]"
              aria-label={mobileMenuOpen ? 'Tutup navigasi' : 'Buka navigasi'}
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Search Bar Slideout / Dropdown */}
        {isSearchOpen && (
          <div className="py-4 border-t border-[#345343] animate-fadeIn">
            <form onSubmit={handleSearchFormSubmit} className="flex items-center gap-3">
              <div className="relative flex-1">
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => onSearchChange(e.target.value)}
                  placeholder="Cari tisane telang, lavender, rosebud, green tea, citrus..."
                  className="w-full min-h-[48px] pl-12 pr-4 bg-[#1f3328] border border-[#3c5e4d] rounded-lg text-sm text-[#F5F1E8] placeholder-[#F5F1E8]/50 focus:outline-hidden focus:border-[#D9C9AE]"
                  autoFocus
                />
                <Search className="w-5 h-5 text-[#D9C9AE] absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none" />
              </div>
              <button
                type="submit"
                className="min-h-[48px] px-6 bg-[#647A61] hover:bg-[#536850] active:scale-95 text-[#F5F1E8] text-sm font-medium rounded-lg transition-all flex items-center justify-center shrink-0 cursor-pointer"
              >
                Cari
              </button>
            </form>
          </div>
        )}

        {/* Mobile Navigation Drawer */}
        {mobileMenuOpen && (
          <div className="md:hidden py-4 border-t border-[#345343] space-y-2">
            <button
              onClick={() => handleNavClick('home')}
              className={`w-full text-left min-h-[48px] px-4 flex items-center rounded-lg text-base font-medium transition-colors ${
                currentView === 'home'
                  ? 'bg-[#31503f] text-[#D9C9AE]'
                  : 'text-[#F5F1E8] hover:bg-[#2a4537]'
              }`}
            >
              Home
            </button>
            <button
              onClick={() => handleNavClick('shop')}
              className={`w-full text-left min-h-[48px] px-4 flex items-center rounded-lg text-base font-medium transition-colors ${
                currentView === 'shop' || currentView === 'product-detail'
                  ? 'bg-[#31503f] text-[#D9C9AE]'
                  : 'text-[#F5F1E8] hover:bg-[#2a4537]'
              }`}
            >
              Shop
            </button>
            <button
              onClick={() => handleNavClick('about')}
              className={`w-full text-left min-h-[48px] px-4 flex items-center rounded-lg text-base font-medium transition-colors ${
                currentView === 'about'
                  ? 'bg-[#31503f] text-[#D9C9AE]'
                  : 'text-[#F5F1E8] hover:bg-[#2a4537]'
              }`}
            >
              About
            </button>
          </div>
        )}
      </div>
    </header>
  );
};
