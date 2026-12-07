import { Outlet, ScrollRestoration } from "react-router-dom";
import Header from "@/components/ui/Header";
import Footer from "@/components/ui/Footer";
import { LanguageProvider } from "@/components/ui/LanguageProvider";

export default function RootLayout() {
  return (
    <LanguageProvider>
      <ScrollRestoration />
      <Header />
      <div className="flex-1">
        <Outlet />
      </div>
      <Footer />
    </LanguageProvider>
  );
}
