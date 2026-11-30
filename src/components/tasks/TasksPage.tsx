import { useEffect, useMemo, useState } from 'react';
import { queryOptions, useQuery, useQueryClient, useSuspenseQuery } from '@tanstack/react-query';
import { useServerFn } from '@tanstack/react-start';
import { toast } from 'sonner';
import { Button } from '@/components/ui/button';
import { BottomNav } from '@/components/BottomNav';
import { GrowthPanel } from '@/components/growth/GrowthPanel';
import tasksArt from "@/assets/home/tasks.webp";
import { PageArt } from "@/components/PageArt";
import { AdTaskCard } from './AdTaskCard';
import { AddUserTaskDialog } from './AddUserTaskDialog';
import { TaskCard } from './TaskCard';
import { useNow } from './use-now';
import { getMyBoard, listTasks, claimTask, startTask, saveWallet } from '@/lib/tasks.functions';
import { claimAdReward } from '@/lib/shop.functions';
import { claimErrorMessage, taskState, type TaskCategory, type TaskDTO } from '@/lib/tasks-model';
import { useTelegramInitData, shareLink, openExternal } from '@/lib/telegram';
import { referralLink } from '@/lib/coin';
import { showDualAd } from '@/lib/dual-ad';
import { useTranslationReady } from '@/i18n/DomTranslator';
import { getTonConnect } from '@/lib/ton-connect';

export const tasksQuery = queryOptions({ queryKey: ['wall-tasks'], queryFn: () => listTasks() });
export type CategoryFilter = 'all' | TaskCategory;
export function TasksPage({ category }: { category: CategoryFilter }) {
  const translationReady=useTranslationReady();
  const initData=useTelegramInitData(); const now=useNow(1000); const qc=useQueryClient();
  const [busyTask,setBusyTask]=useState<string|null>(null);
  const [busyAd,setBusyAd]=useState(false); const [watched,setWatched]=useState(0);
  const {data:tasks}=useSuspenseQuery(tasksQuery);
  const load=useServerFn(getMyBoard); const start=useServerFn(startTask); const claim=useServerFn(claimTask); const ad=useServerFn(claimAdReward); const save=useServerFn(saveWallet);
  const board=useQuery({queryKey:['wall-board',initData],queryFn:()=>load({data:{initData}}),enabled:!!initData});
  const player=board.data?.player??null;
  useEffect(() => {
    if (!initData) return;
    let alive = true;
    let lastAddress: string | null = null;
    let unsubscribe: (() => void) | undefined;
    const syncWallet = (address: string | null) => {
      if (!address) { lastAddress = null; return; }
      if (address === lastAddress) return;
      lastAddress = address;
      void save({ data: { initData, address } })
        .then(() => qc.invalidateQueries({ queryKey: ['wall-board', initData] }))
        .catch(() => { lastAddress = null; toast.error('تعذّر حفظ عنوان المحفظة'); });
    };
    void getTonConnect().then((ui) => {
      if (!alive) return;
      syncWallet(ui.account?.address ?? null);
      unsubscribe = ui.onStatusChange((wallet) => syncWallet(wallet?.account.address ?? null));
    }).catch(() => {
      if (alive) toast.error('تعذّر تحميل ربط المحفظة');
    });
    return () => { alive = false; unsubscribe?.(); };
  }, [initData, qc, save]);
  const progress=useMemo(()=>new Map((board.data?.progress??[]).map(p=>[p.taskId,p])),[board.data?.progress]);
  const rows=tasks.filter(t=>category==='all'||t.category===category);
  async function act(task:TaskDTO) {
    if(!initData){toast('افتح اللعبة من تيليجرام عشان تستلم المكافآت');return;}
    const state=taskState(task,progress.get(task.id),player,now);
    setBusyTask(task.id);
    try {
      if(state.type==='ready'||state.type==='verify'){const r=await claim({data:{initData,taskId:task.id}});toast.success(`+${r.reward} ANIME`);}
      else if(task.kind==='referral'||task.kind==='share'){if(player)shareLink(referralLink(player.tgId),'العب معايا في منجم الأسوار!');if(task.kind==='share')await start({data:{initData,taskId:task.id}});}
      else if(task.kind==='wallet'){const ui=await getTonConnect();if(!ui.account)await ui.openModal();}
      else {if(task.url)openExternal(task.url);await start({data:{initData,taskId:task.id}});}
      await qc.invalidateQueries({queryKey:['wall-board']});
    }catch(e){toast.error(claimErrorMessage(e));}finally{setBusyTask(null);}
  }
  async function watch(){
    if(!initData){toast('افتح اللعبة من تيليجرام عشان تستلم المكافآت');return;}
    if(busyAd)return;setBusyAd(true);
    try{const provider=await showDualAd();const r=await ad({data:{initData,provider}});setWatched(n=>n+1);toast.success(`+${r.amount} ANIME · +10 نقاط`);await qc.invalidateQueries();}
    catch(e){toast.error(e instanceof Error&&e.message.includes('ad_skipped')?'الإعلان ما اكتملش':'مفيش إعلان متاح، جرّب الشبكة التانية');}
    finally{setBusyAd(false);}
  }
  return <main data-translation-pending={translationReady?undefined:''} className="relative mx-auto min-h-dvh max-w-md overflow-x-hidden bg-background pb-28">
    <div className="pointer-events-none absolute inset-x-0 top-0 h-72 overflow-hidden" aria-hidden="true">
      <PageArt img={tasksArt} tone="bg-chip-purple/25" />
      <div className="hero-fade absolute inset-0" />
    </div>
    <div className="relative px-4 pt-6">
      <header className="mb-5 text-center">
        <h1 className="font-display text-3xl font-extrabold text-gold drop-shadow-sm">المهام والمكافآت</h1>
        <p className="mt-1 text-xs font-semibold text-muted-foreground">بلا حدود · 15 ANIME + 10 نقاط لكل إعلان</p>
      </header>
      <div className="space-y-6">
        <section aria-label="الإعلانات"><AdTaskCard busy={busyAd} watched={watched} onWatch={()=>void watch()}/></section>
        <section aria-label="أضف مهمتك"><AddUserTaskDialog initData={initData}/></section>
        <section aria-labelledby="tasks-heading">
          <h2 id="tasks-heading" className="mb-3 flex items-center justify-between px-1 font-display text-base font-extrabold"><span>مهام الحامية</span><span className="text-xs font-semibold text-muted-foreground tabular-nums">{rows.length}</span></h2>
          <div className="space-y-3">{rows.map((task,i)=><TaskCard key={task.id} task={task} state={taskState(task,progress.get(task.id),player,now)} now={now} index={i} busy={busyTask===task.id} onAction={()=>void act(task)}/>)}</div>
        </section>
        <section aria-label="المكافأة اليومية"><GrowthPanel mode="daily"/></section>
        <section aria-label="الأصدقاء"><GrowthPanel mode="referrals"/></section>
      </div>
    </div>
    <BottomNav/>
  </main>;
}
