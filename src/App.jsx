import { lazy } from "react";
import { BrowserRouter, Routes, Route } from "react-router";
import { AuthProvider } from "./context/AuthProvider.jsx";
import CartProvider from "./context/CartProvider.jsx";
import FavouritesProvider from "./context/FavouritesProvider.jsx";
import Layout from "./components/Layout.jsx";
import ProtectedRoute from "./components/ProtectedRoute.jsx";
import RoleRoute from "./components/RoleRoute.jsx";
import HomePage from "./pages/HomePage.jsx";
import VendorPage from "./pages/VendorPage.jsx";
import LoginPage from "./pages/LoginPage.jsx";
import RegisterPage from "./pages/RegisterPage.jsx";
import CartPage from "./pages/CartPage.jsx";
import OrdersPage from "./pages/OrdersPage.jsx";
import FavouritesPage from "./pages/FavouritesPage.jsx";
import BecomeVendorPage from "./pages/BecomeVendorPage.jsx";
import NotFoundPage from "./pages/NotFoundPage.jsx";

// split into their own files and downloaded the first time they are opened.
// Students never download vendor or admin code.
const DashboardPage = lazy(() => import("./pages/DashboardPage.jsx"));
const AdminPage = lazy(() => import("./pages/AdminPage.jsx"));
const SeedPage = lazy(() => import("./pages/SeedPage.jsx"));

function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <CartProvider>
          <FavouritesProvider>
            <Routes>
              <Route element={<Layout />}>
                <Route index element={<HomePage />} />
                <Route path="vendor/:id" element={<VendorPage />} />
                <Route path="login" element={<LoginPage />} />
                <Route path="register" element={<RegisterPage />} />
                <Route element={<ProtectedRoute />}>
                  <Route path="cart" element={<CartPage />} />
                  <Route path="orders" element={<OrdersPage />} />
                  <Route path="favourites" element={<FavouritesPage />} />
                  <Route path="become-vendor" element={<BecomeVendorPage />} />
                </Route>
                <Route element={<RoleRoute roles={["vendor"]} />}>
                  <Route path="dashboard" element={<DashboardPage />} />
                </Route>
                <Route element={<RoleRoute roles={["admin"]} />}>
                  <Route path="admin" element={<AdminPage />} />
                </Route>
                {import.meta.env.DEV && (
                  <Route element={<RoleRoute roles={["admin"]} />}>
                    <Route path="seed" element={<SeedPage />} />
                  </Route>
                )}
                <Route path="*" element={<NotFoundPage />} />
              </Route>
            </Routes>
          </FavouritesProvider>
        </CartProvider>
      </AuthProvider>
    </BrowserRouter>
  );
}

export default App;
