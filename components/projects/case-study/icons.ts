import type { ComponentType } from 'react';
import {
  AppWindow,
  Armchair,
  BrainCircuit,
  Database,
  Gauge,
  GitBranch,
  ImageIcon,
  LayoutDashboard,
  Mail,
  Rocket,
  ScrollText,
  Server,
  Smartphone,
  Target,
  TrendingUp,
  Wrench,
  ShoppingCart,
  CreditCard,
  Zap,
} from 'lucide-react';

type IconComponent = ComponentType<{ className?: string; strokeWidth?: number }>;

/** `ProjectArchitectureLayer.icon` → icon. Falls back to a generic layers icon. */
export const ARCHITECTURE_ICONS: Record<string, IconComponent> = {
  frontend: AppWindow,
  backend: Server,
  database: Database,
  ai: BrainCircuit,
  deployment: Rocket,
};

/** `ProjectResult.icon` → icon. Falls back to a generic trending-up icon. */
export const RESULT_ICONS: Record<string, IconComponent> = {
  target: Target,
  gauge: Gauge,
  trending: TrendingUp,
  zap: Zap,
  devices: Smartphone,
  database: Database,
};

/** `ProjectGalleryItem.icon` → icon, used for the placeholder tile when no `image` is set. */
export const GALLERY_ICONS: Record<string, IconComponent> = {
  dashboard: LayoutDashboard,
  timeline: GitBranch,
  tools: Wrench,
  logs: ScrollText,
  mobile: Smartphone,
  mail: Mail,
  cart: ShoppingCart,
  checkout: CreditCard,
  seatmap: Armchair,
  database: Database,
};

export function getArchitectureIcon(key?: string): IconComponent {
  return (key && ARCHITECTURE_ICONS[key]) || AppWindow;
}

export function getResultIcon(key?: string): IconComponent {
  return (key && RESULT_ICONS[key]) || TrendingUp;
}

export function getGalleryIcon(key?: string): IconComponent {
  return (key && GALLERY_ICONS[key]) || ImageIcon;
}
