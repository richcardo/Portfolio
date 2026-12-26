import { useEffect, useLayoutEffect, useRef } from "react";
import { Outlet, useLocation } from "react-router-dom";
import { MotionConfig } from "framer-motion";
import Navbar from "../Components/Navbar";
import Footer from "../Components/Footer";
import CookieBanner from "../Components/CookieBanner";
import { SITE_URL, findPageSeo } from "../data/seo";
import { usePrefersReducedMotion } from "../hooks/hydration";
import { languageOfPath } from "../i18n/language";
import { findPagePath } from "../i18n/paths";
import { recordContactLinkClicks, startMeasurement } from "../measurement";

export default function Layout() {
  const { pathname, hash } = useLocation();
  const language = languageOfPath(pathname);

  // Al cambio pagina riparte dall'alto, tranne quando si punta a un'ancora o si apre la stessa pagina nell'altra lingua:
  // in quel caso chi legge resta dov'era. Non lo fa al primo caricamento:
  // l'utente può aver già iniziato a scorrere prima che partisse il JavaScript, o aver ricaricato a metà pagina.
  const previousAddress = useRef({ pathname, hash });
  useEffect(() => {
    const previous = previousAddress.current;
    if (previous.pathname === pathname && previous.hash === hash) return;
    previousAddress.current = { pathname, hash };
    const page = findPagePath(pathname);
    const isSamePageTranslated =
      languageOfPath(pathname) !== languageOfPath(previous.pathname) &&
      page !== undefined &&
      page === findPagePath(previous.pathname);
    if (!hash && !isSamePageTranslated) window.scrollTo(0, 0);
  }, [pathname, hash]);

  // Quando cambia la lingua i nuovi testi appaiono in dissolvenza, invece di sostituire i vecchi di colpo
  const mainRef = useRef<HTMLElement>(null);
  const previousLanguage = useRef(language);
  const reduceMotion = usePrefersReducedMotion();
  useLayoutEffect(() => {
    if (previousLanguage.current === language) return;
    previousLanguage.current = language;
    if (!reduceMotion)
      mainRef.current?.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 450, easing: "ease-out" });
  }, [language, reduceMotion]);

  // Il browser non ricarica l'HTML quando si cambia pagina: lingua, titolo, descrizione e canonical vanno aggiornati qui
  useEffect(() => {
    const seo = findPageSeo(pathname);
    document.documentElement.lang = seo.language;
    document.title = seo.title;
    document.querySelector('meta[name="description"]')?.setAttribute("content", seo.description);
    document.querySelector('link[rel="canonical"]')?.setAttribute("href", SITE_URL + seo.path);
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
        <main ref={mainRef} className="flex-grow overflow-x-clip">
          <Outlet />
        </main>
        <Footer />
        <CookieBanner />
      </div>
    </MotionConfig>
  );
}
