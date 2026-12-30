
import "./globals.css";
import SiteHeader from "./components/SiteHeader";
import SiteFooter from "./components/SiteFooter";
import { CartProvider } from "./components/CartProvider";

export const metadata = {
  title: "HATOHA | Japanese Tea House",
  description: "Discover Japanese tea, sweets, and tea utensils at HATOHA.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <CartProvider>
          <SiteHeader />
          {children}
          <SiteFooter />
        </CartProvider>
      </body>
    </html>
  );
}
