import { createFileRoute, Link } from "@tanstack/react-router";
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
  { to: "/battle", label: "الحرب", sub: "قاتل واكسب", img: battle },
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
    <main dir="rtl" className="mx-auto flex max-w-md flex-col gap-3 px-3 pt-3 pb-6">
      {PAGES.map((p, i) => (
        <Link key={p.to} to={p.to} className={`apple-press relative block overflow-hidden rounded-[2rem] ${i === 0 ? "aspect-[4/5]" : "aspect-[16/10]"}`}>
          <img src={p.img} alt="" loading={i < 2 ? "eager" : "lazy"} className="absolute inset-0 size-full object-cover" />
          <span className="absolute inset-0 bg-linear-to-t from-background via-background/30 to-transparent" />
          <span className="absolute inset-x-5 bottom-5">
            <span className={`block font-display leading-none text-foreground drop-shadow-lg ${i === 0 ? "text-6xl" : "text-4xl"}`}>{p.label}</span>
            <span className="mt-2 block text-sm font-semibold text-foreground/80">{p.sub}</span>
          </span>
        </Link>
      ))}
    </main>
  );
}
