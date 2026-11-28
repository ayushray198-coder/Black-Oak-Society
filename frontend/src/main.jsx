import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import App from "./App.jsx";

import { AuthProvider } from "./context/AuthContext";
import { WishlistProvider } from "./context/WishlistContext";
import { CartProvider } from "./context/CartContext";
import { AddressProvider } from "./context/AddressContext";


import "./index.css";
import "./styles/global.css";
import { CheckoutProvider } from "./context/CheckoutContext.jsx";
import { Toaster } from "react-hot-toast";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <AuthProvider>
      <WishlistProvider>
        <CartProvider>
          <AddressProvider>
            <CheckoutProvider>
              <App />
              <Toaster
                position="top-center"
                toastOptions={{
                  duration: 3500,
                  style: {
                    background: "#121212",
                    color: "#f5f5f5",
                    border: "1px solid rgba(201, 161, 74, 0.35)",
                  },
                  success: {
                    iconTheme: { primary: "#c9a14a", secondary: "#090909" },
                  },
                  error: {
                    iconTheme: { primary: "#ef4444", secondary: "#090909" },
                  },
                }}
              />
            </CheckoutProvider>
          </AddressProvider>
        </CartProvider>
      </WishlistProvider>
    </AuthProvider>
  </StrictMode>
);
