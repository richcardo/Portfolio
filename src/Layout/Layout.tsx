import { useEffect, useRef } from "react";
import { Outlet, useLocation } from "react-router-dom";
import { MotionConfig } from "framer-motion";
import Navbar from "../Components/Navbar";
import Footer from "../Components/Footer";
import CookieBanner from "../Components/CookieBanner";
import { SITE_URL, findPageSeo } from "../data/seo";
import { recordContactLinkClicks, startMeasurement } from "../measurement";

export default function Layout() {
  const { pathname, hash } = useLocation();

  // Al cambio pagina riparte dall'alto (tranne quando si punta a un'ancora). Non lo fa al primo caricamento:
  // l'utente può aver già iniziato a scorrere prima che partisse il JavaScript, o aver ricaricato a metà pagina.
  const address = pathname + hash;
  const previousAddress = useRef(address);
  useEffect(() => {
    if (previousAddress.current === address) return;
    previousAddress.current = address;
    if (!hash) window.scrollTo(0, 0);
  }, [address, hash]);

  // Il browser non ricarica l'HTML quando si cambia pagina: titolo, descrizione e canonical vanno aggiornati qui
  useEffect(() => {
    const page = findPageSeo(pathname);
    document.title = page.title;
    document.querySelector('meta[name="description"]')?.setAttribute("content", page.description);
    document.querySelector('link[rel="canonical"]')?.setAttribute("href", SITE_URL + page.path);
  }, [pathname]);

  useEffect(() => {
    startMeasurement();
    return recordContactLinkClicks();
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <div className="flex min-h-screen flex-col bg-[#05070d] text-slate-300 antialiased">
        <Navbar />
        {/* overflow-x-clip (non hidden) per non rompere gli elementi sticky */}
        <main className="flex-grow overflow-x-clip">
          <Outlet />
        </main>
        <Footer />
        <CookieBanner />
      </div>
    </MotionConfig>
  );
}
