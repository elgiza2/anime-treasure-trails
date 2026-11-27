import { cn } from "@/lib/utils";
import type { EmojiName } from "./emoji-registry";
import blocks from "@/assets/emoji-icons/blocks.webp";
import crystal from "@/assets/emoji-icons/crystal.webp";
import gem from "@/assets/emoji-icons/gem.webp";
import globe from "@/assets/emoji-icons/globe.webp";
import orbit from "@/assets/emoji-icons/orbit.webp";
import ore from "@/assets/emoji-icons/ore.webp";
import rays from "@/assets/emoji-icons/rays.webp";
import rocket from "@/assets/emoji-icons/rocket.webp";
import scout from "@/assets/emoji-icons/scout.webp";
import shields from "@/assets/emoji-icons/shields.webp";
import spark from "@/assets/emoji-icons/spark.webp";
import sparkle from "@/assets/emoji-icons/sparkle.webp";
import ton from "@/assets/emoji-icons/ton.webp";
import verified from "@/assets/emoji-icons/verified.webp";
import wallet from "@/assets/emoji-icons/wallet.webp";

// Icons from Telegram's "The Open Emoji" pack (t.me/addemoji/creatoper), drawn as a mask so they take the text color.
const ICONS: Record<EmojiName, string> = { blocks, crystal, gem, globe, orbit, ore, rays, rocket, scout, shields, spark, sparkle, ton, verified, wallet };

export function AnimatedEmoji({ name, className }: { name: EmojiName; className?: string; loop?: boolean; keepColors?: boolean }) {
  const url = `url(${ICONS[name]})`;
  return <span aria-hidden className={cn("inline-block size-5 shrink-0 bg-current", className)} style={{ maskImage: url, WebkitMaskImage: url, maskSize: "contain", maskRepeat: "no-repeat", maskPosition: "center" }} />;
}
