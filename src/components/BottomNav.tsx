import { useEffect } from "react";
import { Link, useNavigate, useRouterState } from "@tanstack/react-router";
import { House } from "lucide-react";
import { webApp } from "@/lib/telegram";

// No bottom bar: every page except home shows a "back to home" button and Telegram's own back button.
export function BottomNav() {
  const path = useRouterState({ select: (s) => s.location.pathname });
  const navigate = useNavigate();
  const isHome = path === "/home";
  useEffect(() => {
    const back = webApp()?.BackButton;
    if (!back) return;
    if (isHome) { back.hide(); return; }
    const go = () => { void navigate({ to: "/home" }); };
    back.show();
    back.onClick(go);
    return () => { back.offClick(go); };
  }, [isHome, navigate]);
  if (isHome) return null;
  return (
    <Link to="/home" aria-label="الرئيسية" className="apple-press fixed bottom-[calc(1rem+env(safe-area-inset-bottom))] left-1/2 z-40 flex -translate-x-1/2 items-center gap-2 rounded-full bg-primary px-5 py-3 text-sm font-bold text-primary-foreground">
      <House className="size-4" />
      الرئيسية
    </Link>
  );
}
