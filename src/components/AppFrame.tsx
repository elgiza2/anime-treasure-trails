import type { ReactNode } from 'react';
import { Link, useRouterState } from '@tanstack/react-router';
import { useQuery } from '@tanstack/react-query';
import { useServerFn } from '@tanstack/react-start';
import { ShoppingBag, UserRound } from 'lucide-react';
import animeCoin from '@/assets/coins/anime.webp';
import gramCoin from '@/assets/coins/gram.webp';
import { getGrowthState } from '@/lib/growth.functions';
import { useTelegramInitData } from '@/lib/telegram';
import { formatAmount } from '@/lib/coin';
import { useTranslationReady } from '@/i18n/DomTranslator';

export function AppFrame({ children }: { children: ReactNode }) {
  const translationReady=useTranslationReady();
  const path = useRouterState({ select: s => s.location.pathname });
  const initData = useTelegramInitData();
  const load = useServerFn(getGrowthState);
  const visible = path !== '/' && path !== '/101' && !path.startsWith('/api/');
  const player = useQuery({ queryKey: ['wall-growth',initData,''], queryFn: () => load({data:{initData}}), enabled: visible && !!initData, staleTime: 30_000 });
  const photo = tgPhoto(initData);
  if (!visible) return children;
  const group = ['/heroes','/squads','/duels'].includes(path);
  return <div className="clean-player">
    <header data-translation-pending={translationReady?undefined:''} className="app-toolbar sticky top-0 z-30 mx-auto max-w-md px-3 pb-2 pt-[calc(var(--tg-safe-top,0px)+0.5rem)]">
      <div className="grid grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-2">
        <Link to="/profile" aria-label="الملف الشخصي" className="apple-press flex size-11 items-center justify-center overflow-hidden rounded-2xl bg-chip-purple text-primary-foreground">{photo ? <img src={photo} alt="" className="size-full object-cover" /> : <UserRound className="size-5" strokeWidth={2.4} />}</Link>
        <div className="flex min-w-0 items-center justify-center gap-2 text-sm font-extrabold tabular-nums" dir="ltr">
          <span className="flex h-11 min-w-0 items-center gap-1.5 rounded-2xl bg-secondary pl-1.5 pr-3 text-foreground"><img src={animeCoin} alt="ANIME" className="size-8 shrink-0 rounded-full" /><span className="truncate">{player.data ? formatAmount(player.data.balance) : '—'}</span></span>
          <span className="flex h-11 min-w-0 items-center gap-1.5 rounded-2xl bg-secondary pl-1.5 pr-3 text-foreground"><img src={gramCoin} alt="GRAM" className="size-8 shrink-0 rounded-full" /><span className="truncate">{player.data ? formatAmount(player.data.gram) : '—'}</span></span>
        </div>
        <Link to="/store" aria-label="المتجر" className="apple-press flex size-11 items-center justify-center rounded-2xl bg-chip-pink text-primary-foreground"><ShoppingBag className="size-5" strokeWidth={2.4} /></Link>
      </div>
    </header>
    {group && <div className="mx-auto max-w-md px-4 pt-3"><nav className="glass grid grid-cols-3 gap-1 rounded-2xl p-1" aria-label="أقسام الفريق">{([{to:'/heroes',label:'الأبطال'},{to:'/squads',label:'التحالفات'},{to:'/duels',label:'التحديات'}] as const).map(t=><Link key={t.to} to={t.to} className={`apple-press rounded-xl py-2 text-center text-xs font-extrabold transition-all duration-300 ease-[cubic-bezier(0.22,1.28,0.36,1)] ${path===t.to ? 'btn-cta' : 'text-muted-foreground hover:text-foreground'}`}>{t.label}</Link>)}</nav></div>}
    {children}
  </div>;
}

// Telegram puts the player's profile picture link in the signed launch data.
function tgPhoto(initData: string): string | null {
  try { const u = JSON.parse(new URLSearchParams(initData).get('user') ?? 'null') as { photo_url?: string } | null; return u?.photo_url?.startsWith('https://') ? u.photo_url : null; } catch { return null; }
}
