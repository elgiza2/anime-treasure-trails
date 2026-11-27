import { createFileRoute, Link } from "@tanstack/react-router";
import battle from "@/assets/home/battle.webp";
import heroes from "@/assets/home/heroes.webp";
import tasks from "@/assets/home/tasks.webp";
import raid from "@/assets/home/raid.webp";
import wallet from "@/assets/home/wallet.webp";
import store from "@/assets/home/store.webp";
import squads from "@/assets/home/squads.webp";
import duels from "@/assets/home/duels.webp";
import tournament from "@/assets/home/tournament.webp";
import nft from "@/assets/home/nft.webp";
import partners from "@/assets/home/partners.webp";
import profile from "@/assets/home/profile.webp";

export const Route = createFileRoute("/home")({
  head: () => ({ meta: [{ title: "منجم الأسوار — الرئيسية" }, { name: "description", content: "كل أقسام اللعبة في مكان واحد." }] }),
  component: Home,
});

const PAGES = [
  { to: "/battle", label: "الحرب", sub: "قاتل واكسب", img: battle , bg: "bg-chip-lime" },
  { to: "/tasks", label: "المهام", sub: "مكافآت يومية", img: tasks , bg: "bg-chip-purple" },
  { to: "/heroes", label: "الأبطال", sub: "طوّر فريقك", img: heroes , bg: "bg-chip-teal" },
  { to: "/raid", label: "العجلة", sub: "جرّب حظك", img: raid , bg: "bg-chip-orange" },
  { to: "/squads", label: "التحالفات", sub: "انضم لفريق", img: squads , bg: "bg-chip-pink" },
  { to: "/duels", label: "التحديات", sub: "واجه أصحابك", img: duels , bg: "bg-chip-beige" },
  { to: "/tournament", label: "البطولة", sub: "ترتيب الأسبوع", img: tournament , bg: "bg-chip-lime" },
  { to: "/store", label: "المتجر", sub: "باقات وعروض", img: store , bg: "bg-chip-purple" },
  { to: "/nft", label: "NFT", sub: "مقتنياتك", img: nft , bg: "bg-chip-teal" },
  { to: "/wallet", label: "المحفظة", sub: "رصيدك", img: wallet , bg: "bg-chip-orange" },
  { to: "/partners", label: "الشركاء", sub: "اربح من قناتك", img: partners , bg: "bg-chip-pink" },
  { to: "/profile", label: "الملف الشخصي", sub: "حسابك", img: profile , bg: "bg-chip-beige" },
] as const;

function Home() {
  return (
    <main dir="rtl" className="mx-auto grid max-w-md grid-cols-2 gap-2.5 px-3 pt-3 pb-6">
      {PAGES.map((p, i) => {
        const wide = i % 3 === 0;
        return (
          <Link key={p.to} to={p.to} className={`apple-press relative block overflow-hidden rounded-[1.75rem] text-primary-foreground ${p.bg} ${wide ? "col-span-2 h-36" : "h-48"}`}>
            <img src={p.img} alt="" loading={i < 3 ? "eager" : "lazy"} className={`absolute object-contain ${wide ? "top-3 bottom-3 left-3 h-[calc(100%-1.5rem)] w-[45%]" : "inset-x-3 top-[34%] bottom-2 h-[calc(66%-0.5rem)] w-[calc(100%-1.5rem)]"}`} />
            <span className={`absolute top-4 right-4 ${wide ? "left-1/2" : "left-4"}`}>
              <span className={`block font-display leading-none ${wide ? "text-4xl" : "text-2xl"}`}>{p.label}</span>
              <span className="mt-1 block text-xs font-semibold opacity-70">{p.sub}</span>
            </span>
          </Link>
        );
      })}
    </main>
  );
}
