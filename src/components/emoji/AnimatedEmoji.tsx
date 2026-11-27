import { BadgeCheck, Blocks, Diamond, Gem, Globe, Orbit, Pickaxe, Rocket, Shield, Sparkles, Sun, UserRound, Wallet, Zap, type LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";
import type { EmojiName } from "./emoji-registry";

// Clean static icons (no animation). Color comes from text-* classes.
const ICONS: Record<EmojiName, LucideIcon> = {
  blocks: Blocks, crystal: Diamond, gem: Gem, globe: Globe, orbit: Orbit, ore: Pickaxe, rays: Sun,
  rocket: Rocket, scout: UserRound, shields: Shield, spark: Zap, sparkle: Sparkles, ton: Diamond,
  verified: BadgeCheck, wallet: Wallet,
};

export function AnimatedEmoji({ name, className }: { name: EmojiName; className?: string; loop?: boolean; keepColors?: boolean }) {
  const Icon = ICONS[name];
  return <Icon aria-hidden strokeWidth={2.2} className={cn("inline-block shrink-0", className)} />;
}
