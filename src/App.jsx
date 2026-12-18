import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { MainLayout } from '@/components/layout/MainLayout';
import { ProtectedRoute } from '@/components/layout/ProtectedRoute';
import { AuthProvider } from '@/context/AuthContext';
import { ShopProvider } from '@/context/ShopContext';
import { AboutUsPage } from '@/pages/AboutUsPage';
import { CartPage } from '@/pages/CartPage';
import { CheckoutPage } from '@/pages/CheckoutPage';
import { ContactPage } from '@/pages/ContactPage';
import { HomePage } from '@/pages/HomePage';
import { MyAccountPage } from '@/pages/MyAccountPage';
import { NotFoundPage } from '@/pages/NotFoundPage';
import { PlaceholderRoutePage } from '@/pages/PlaceholderRoutePage';
import { ProductCataloguePage } from '@/pages/ProductCataloguePage';
import { ProductDetailPage } from '@/pages/ProductDetailPage';
import { ProductsPage } from '@/pages/ProductsPage';
import { WhyChooseUsPage } from '@/pages/WhyChooseUsPage';
import { WishlistPage } from '@/pages/WishlistPage';

export function App() {
  return (
    <AuthProvider>
      <ShopProvider>
        <BrowserRouter>
          <Routes>
            <Route element={<MainLayout />}>
              <Route index element={<HomePage />} />

              <Route path="about" element={<AboutUsPage />} />

              <Route path="products" element={<ProductsPage />} />
              <Route path="products/category/:categorySlug" element={<ProductCataloguePage />} />
              <Route path="products/:productId" element={<ProductDetailPage />} />

              <Route path="why-choose-us" element={<WhyChooseUsPage />} />

              <Route path="contact" element={<ContactPage />} />

              <Route
                path="kit-builder"
                element={
                  <PlaceholderRoutePage
                    eyebrow="Custom Curation"
                    title="Scribble Kit Builder"
                    description="Personalised stationery kit builder with live budget calculations and student bundle options."
                    tone="blush"
                  />
                }
              />

              <Route path="cart" element={<CartPage />} />
              <Route path="wishlist" element={<WishlistPage />} />

              {/* Routes structured behind ProtectedRoute for future Supabase auth enforcement */}
              <Route element={<ProtectedRoute enforceAuth={false} />}>
                <Route path="checkout" element={<CheckoutPage />} />

                <Route path="account" element={<MyAccountPage />} />

                <Route
                  path="account/orders"
                  element={
                    <PlaceholderRoutePage
                      eyebrow="Account"
                      title="Order History"
                      description="Past orders, Birthday Club discounts applied, and downloadable receipt links."
                      tone="sage"
                    />
                  }
                />

                <Route
                  path="account/orders/:orderId"
                  element={
                    <PlaceholderRoutePage
                      eyebrow="Order Receipt"
                      title="Order Details"
                      description="Line items, personalised gift notes, and downloadable order receipt for the selected order."
                      tone="blush"
                    />
                  }
                />
              </Route>

              <Route path="*" element={<NotFoundPage />} />
            </Route>
          </Routes>
        </BrowserRouter>
      </ShopProvider>
    </AuthProvider>
  );
}

export default App;
