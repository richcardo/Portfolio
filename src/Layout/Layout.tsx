import { useEffect } from "react";
import { Outlet, useLocation } from "react-router-dom";
import { MotionConfig } from "framer-motion";
import Navbar from "../Components/Navbar";
import Footer from "../Components/Footer";

export default function Layout() {
  const { pathname, hash } = useLocation();

  // Al cambio pagina riparte dall'alto (tranne quando si punta a un'ancora)
  useEffect(() => {
    if (!hash) window.scrollTo(0, 0);
  }, [pathname, hash]);

  return (
    <MotionConfig reducedMotion="user">
      <div className="flex min-h-screen flex-col bg-[#05070d] text-slate-300 antialiased">
        <Navbar />
        {/* overflow-x-clip (non hidden) per non rompere gli elementi sticky */}
        <main className="flex-grow overflow-x-clip">
          <Outlet />
        </main>
        <Footer />
      </div>
    </MotionConfig>
  );
}
