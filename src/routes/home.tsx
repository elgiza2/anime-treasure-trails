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
  { to: "/battle", label: "الحرب", sub: "قاتل واكسب", img: battle, big: true },
  { to: "/tasks", label: "المهام", sub: "مكافآت يومية", img: tasks },
  { to: "/heroes", label: "الأبطال", sub: "طوّر فريقك", img: heroes },
  { to: "/raid", label: "العجلة", sub: "جرّب حظك", img: raid },
  { to: "/squads", label: "التحالفات", sub: "انضم لفريق", img: squads },
  { to: "/duels", label: "التحديات", sub: "واجه أصحابك", img: duels },
  { to: "/tournament", label: "البطولة", sub: "ترتيب الأسبوع", img: tournament },
  { to: "/store", label: "المتجر", sub: "باقات وعروض", img: store },
  { to: "/nft", label: "NFT", sub: "مقتنياتك", img: nft },
  { to: "/wallet", label: "المحفظة", sub: "رصيدك", img: wallet },
  { to: "/partners", label: "الشركاء", sub: "اربح من قناتك", img: partners },
  { to: "/profile", label: "الملف الشخصي", sub: "حسابك", img: profile },
] as const;

function Home() {
  return (
    <main dir="rtl" className="mx-auto max-w-md px-4 pt-4 pb-28">
      <h1 className="mb-3 text-lg font-extrabold text-foreground">اختار وجهتك</h1>
      <div className="grid grid-cols-2 gap-3">
        {PAGES.map((p) => (
          <Link key={p.to} to={p.to} className={`apple-press relative block overflow-hidden rounded-2xl ${"big" in p ? "col-span-2 aspect-[2/1]" : "aspect-square"}`}>
            <img src={p.img} alt="" loading="lazy" className="absolute inset-0 size-full object-cover" />
            <span className="absolute inset-0 bg-linear-to-t from-background/90 via-background/20 to-transparent" />
            <span className="absolute inset-x-3 bottom-3 text-foreground">
              <span className="block text-lg font-extrabold leading-tight">{p.label}</span>
              <span className="block text-xs text-foreground/75">{p.sub}</span>
            </span>
          </Link>
        ))}
      </div>
      <BottomNav />
    </main>
  );
}
