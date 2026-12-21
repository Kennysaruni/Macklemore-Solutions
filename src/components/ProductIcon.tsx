import {
  ShieldCheck,
  Users,
  Layers,
  FileLock2,
  Workflow,
  BarChart3,
  MessageSquare,
  TrendingUp,
  Truck,
  HardHat,
  Lock,
  Globe,
} from "lucide-react";
import type { ProductIconName } from "../data/products";

export function ProductIcon({
  name,
  className = "w-5 h-5",
}: {
  name: ProductIconName;
  className?: string;
}) {
  switch (name) {
    case "shield-check":
      return <ShieldCheck className={className} />;
    case "users":
      return <Users className={className} />;
    case "layers":
      return <Layers className={className} />;
    case "file-lock":
      return <FileLock2 className={className} />;
    case "workflow":
      return <Workflow className={className} />;
    case "bar-chart":
      return <BarChart3 className={className} />;
    case "message-square":
      return <MessageSquare className={className} />;
    case "trending-up":
      return <TrendingUp className={className} />;
    case "truck":
      return <Truck className={className} />;
    case "hard-hat":
      return <HardHat className={className} />;
    case "lock":
      return <Lock className={className} />;
    case "globe":
      return <Globe className={className} />;
  }
}
