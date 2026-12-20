import { Bot, Layers, TrendingUp } from "lucide-react";
import type { PillarIcon as PillarIconName } from "@/lib/site";

export default function PillarIcon({ icon, size = 20 }: { icon: PillarIconName; size?: number }) {
  if (icon === "growth") return <TrendingUp size={size} aria-hidden="true" />;
  if (icon === "systems") return <Layers size={size} aria-hidden="true" />;
  return <Bot size={size} aria-hidden="true" />;
}
