import React, { useState, useEffect } from 'react';
import { Product, ProductCategory, ViewType, CartItem } from './types';
import { PRODUCTS_DATA } from './data/products';
import {
  addToCartItems,
  updateCartItemQuantity,
  removeCartItem,
  getTotalItemCount,
} from './utils/cart';
import { Navbar } from './components/Navbar';
import { HomeView } from './components/HomeView';
import { ShopView } from './components/ShopView';
import { ProductDetailView } from './components/ProductDetailView';
import { CartCheckoutView } from './components/CartCheckoutView';
import { AboutView } from './components/AboutView';
import { PromoView } from './components/PromoView';
import { Footer } from './components/Footer';
import { PolicyModal } from './components/PolicyModal';
import { FaqModal } from './components/FaqModal';

export default function App() {
  // Navigation View State
  const [currentView, setCurrentView] = useState<ViewType>('home');

  // Active product for detail view (Default: TSN-ROS-015 Pink Rosebud as requested)
  const defaultProduct =
    PRODUCTS_DATA.find((p) => p.id === 'TSN-ROS-015') || PRODUCTS_DATA[4];
  const [selectedProduct, setSelectedProduct] = useState<Product>(defaultProduct);

  // Shop filter state
  const [selectedCategory, setSelectedCategory] = useState<ProductCategory | 'all'>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');

  // Cart State (initialize with 1 default item so cart is ready to inspect, or load from localStorage)
  const [cartItems, setCartItems] = useState<CartItem[]>(() => {
    try {
      const saved = localStorage.getItem('artani_cart');
      if (saved) {
        const parsed: CartItem[] = JSON.parse(saved);
        return parsed.map((item) => {
          const freshProduct = PRODUCTS_DATA.find((p) => p.id === item.selectedSku || p.id === item.product.id);
          return freshProduct ? { ...item, product: freshProduct } : item;
        });
      }
    } catch (e) {
      // ignore
    }
    // Seed default item: TSN-ROS-015 (Pink Rosebud 15 g)
    return [
      {
        product: defaultProduct,
        quantity: 1,
        selectedWeightGrams: 15,
        selectedSku: 'TSN-ROS-015',
        unitPrice: 22000,
      },
    ];
  });

  // Save cart to localStorage
  useEffect(() => {
    try {
      localStorage.setItem('artani_cart', JSON.stringify(cartItems));
    } catch (e) {
      // ignore
    }
  }, [cartItems]);

  // Modals state
  const [isPolicyOpen, setIsPolicyOpen] = useState(false);
  const [isFaqOpen, setIsFaqOpen] = useState(false);

  // Filtered product subsets for home view
  const bestSellerProducts = PRODUCTS_DATA.filter((p) => p.isBestSeller).slice(0, 4);
  const signatureProducts = PRODUCTS_DATA.filter((p) => p.isSignature);

  // Handlers
  const handleNavigate = (view: ViewType) => {
    setCurrentView(view);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleNavigateToShop = (category?: ProductCategory) => {
    if (category) {
      setSelectedCategory(category);
    } else {
      setSelectedCategory('all');
    }
    setCurrentView('shop');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleViewProduct = (product: Product) => {
    setSelectedProduct(product);
    setCurrentView('product-detail');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleAddToCart = (
    product: Product,
    quantity: number = 1,
    selectedWeightGrams?: number,
    selectedSku?: string,
    unitPrice?: number
  ) => {
    setCartItems((prev) =>
      addToCartItems(prev, product, quantity, selectedWeightGrams, selectedSku, unitPrice)
    );
  };

  const handleQuickAdd = (product: Product) => {
    handleAddToCart(product, 1, product.weightGrams, product.id, product.price);
  };

  const handleUpdateQuantity = (sku: string, newQty: number) => {
    setCartItems((prev) => updateCartItemQuantity(prev, sku, newQty));
  };

  const handleRemoveCartItem = (sku: string) => {
    setCartItems((prev) => removeCartItem(prev, sku));
  };

  const handleClearCart = () => {
    setCartItems([]);
  };

  const handleSearchSubmit = (query: string) => {
    setSearchQuery(query);
    setCurrentView('shop');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const cartCount = getTotalItemCount(cartItems);

  return (
    <div className="min-h-screen flex flex-col bg-[#F5F1E8] text-[#263F32] selection:bg-[#D9C9AE] selection:text-[#263F32]">
      {/* Sticky Top Navbar */}
      <Navbar
        currentView={currentView}
        onNavigate={handleNavigate}
        cartCount={cartCount}
        onOpenCart={() => handleNavigate('cart')}
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        onSearchSubmit={handleSearchSubmit}
      />

      {/* Main Content Area based on active view */}
      <main className="flex-1">
        {currentView === 'home' && (
          <HomeView
            onNavigateToShop={handleNavigateToShop}
            onViewProduct={handleViewProduct}
            bestSellerProducts={bestSellerProducts}
            signatureProducts={signatureProducts}
            onQuickAdd={handleQuickAdd}
          />
        )}

        {currentView === 'shop' && (
          <ShopView
            products={PRODUCTS_DATA}
            selectedCategory={selectedCategory}
            onSelectCategory={setSelectedCategory}
            onViewProduct={handleViewProduct}
            onQuickAdd={handleQuickAdd}
            searchQuery={searchQuery}
            onSearchChange={setSearchQuery}
          />
        )}

        {currentView === 'product-detail' && (
          <ProductDetailView
            product={selectedProduct}
            allProducts={PRODUCTS_DATA}
            onBackToShop={() => handleNavigate('shop')}
            onAddToCart={handleAddToCart}
            onSelectRelatedProduct={(related) => setSelectedProduct(related)}
          />
        )}

        {currentView === 'cart' && (
          <CartCheckoutView
            cartItems={cartItems}
            onUpdateQuantity={handleUpdateQuantity}
            onRemoveItem={handleRemoveCartItem}
            onContinueShopping={() => handleNavigate('shop')}
            onClearCart={handleClearCart}
          />
        )}

        {currentView === 'about' && (
          <AboutView onExploreShop={() => handleNavigate('shop')} />
        )}

        {currentView === 'promo' && (
          <PromoView
            featuredProducts={signatureProducts}
            onBackToHome={() => handleNavigate('home')}
            onNavigateToShop={() => handleNavigateToShop()}
            onViewProduct={handleViewProduct}
          />
        )}
      </main>

      {/* Universal Footer */}
      <Footer
        onNavigate={handleNavigate}
        onOpenPrivacyPolicy={() => setIsPolicyOpen(true)}
        onOpenFaq={() => setIsFaqOpen(true)}
      />

      {/* Privacy Policy Modal */}
      <PolicyModal
        isOpen={isPolicyOpen}
        onClose={() => setIsPolicyOpen(false)}
      />

      {/* FAQ Modal */}
      <FaqModal
        isOpen={isFaqOpen}
        onClose={() => setIsFaqOpen(false)}
      />
    </div>
  );
}
