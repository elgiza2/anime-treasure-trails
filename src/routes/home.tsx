import { createFileRoute, Link } from "@tanstack/react-router";
import { BottomNav } from "@/components/BottomNav";
import battle from "@/assets/story/saga-war.jpg";
import heroes from "@/assets/heroes/hero-4-commander.jpg";
import tasks from "@/assets/tasks/garrison-hall.jpg";
import raid from "@/assets/story/saga-ride.jpg";
import wallet from "@/assets/nft/nft-golden-core.jpg";
import store from "@/assets/story/chapter-vault.jpg";
import squads from "@/assets/story/saga-camp.jpg";
import duels from "@/assets/heroes/hero-3-blade.jpg";
import tournament from "@/assets/story/saga-capital.jpg";
import nft from "@/assets/nft/nft-wings.jpg";
import partners from "@/assets/story/saga-village.jpg";
import profile from "@/assets/profile/garrison-terrace.jpg";

export const Route = createFileRoute("/home")({
  head: () => ({ meta: [{ title: "منجم الأسوار — الرئيسية" }, { name: "description", content: "كل أقسام اللعبة في مكان واحد." }] }),
  component: Home,
});

const PAGES = [
  { to: "/battle", label: "الحرب", sub: "قاتل واكسب", img: battle, chip: "bg-chip-lime" },
  { to: "/tasks", label: "المهام", sub: "مكافآت يومية", img: tasks, chip: "bg-chip-purple" },
  { to: "/heroes", label: "الأبطال", sub: "طوّر فريقك", img: heroes, chip: "bg-chip-teal" },
  { to: "/raid", label: "العجلة", sub: "جرّب حظك", img: raid, chip: "bg-chip-beige" },
  { to: "/squads", label: "التحالفات", sub: "انضم لفريق", img: squads, chip: "bg-chip-orange" },
  { to: "/duels", label: "التحديات", sub: "واجه أصحابك", img: duels, chip: "bg-chip-pink" },
  { to: "/tournament", label: "البطولة", sub: "ترتيب الأسبوع", img: tournament, chip: "bg-chip-lime" },
  { to: "/store", label: "المتجر", sub: "باقات وعروض", img: store, chip: "bg-chip-purple" },
  { to: "/nft", label: "NFT", sub: "مقتنياتك", img: nft, chip: "bg-chip-teal" },
  { to: "/wallet", label: "المحفظة", sub: "رصيدك", img: wallet, chip: "bg-chip-beige" },
  { to: "/partners", label: "الشركاء", sub: "اربح من قناتك", img: partners, chip: "bg-chip-orange" },
  { to: "/profile", label: "الملف الشخصي", sub: "حسابك", img: profile, chip: "bg-chip-pink" },
] as const;

function Home() {
  const [first, ...rest] = PAGES;
  return (
    <main dir="rtl" className="mx-auto max-w-md px-4 pt-6 pb-28">
      <p className="text-xs font-bold tracking-[0.2em] text-muted-foreground">أفكار لك</p>
      <h1 className="mt-1 mb-5 text-4xl leading-tight text-foreground">اختار وجهتك</h1>
      <Link to={first.to} className="apple-press mb-3 flex items-center gap-4 overflow-hidden rounded-[2rem] bg-primary p-5 text-primary-foreground">
        <span className="min-w-0 flex-1">
          <span className="block font-display text-3xl leading-tight">{first.label}</span>
          <span className="mt-1 block text-sm font-semibold opacity-75">{first.sub}</span>
          <span className="mt-4 inline-block rounded-full bg-background px-5 py-2 text-sm font-bold text-foreground">ابدأ الآن</span>
        </span>
        <img src={first.img} alt="" className="size-24 shrink-0 rounded-3xl object-cover" />
      </Link>
      <div className="grid grid-cols-2 gap-3">
        {rest.map((p) => (
          <Link key={p.to} to={p.to} className={`apple-press flex flex-col justify-between gap-6 rounded-[1.75rem] p-4 text-primary-foreground ${p.chip}`}>
            <img src={p.img} alt="" loading="lazy" className="size-12 rounded-2xl object-cover" />
            <span className="min-w-0">
              <span className="block truncate font-display text-xl leading-tight">{p.label}</span>
              <span className="block truncate text-xs font-semibold opacity-70">{p.sub}</span>
            </span>
          </Link>
        ))}
      </div>
      <BottomNav />
    </main>
  );
}
