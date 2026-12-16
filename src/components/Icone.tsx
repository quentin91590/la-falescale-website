// Icônes dessinées (Lucide) utilisées à la place des émojis, appelées par leur nom depuis les textes (i18n).
import {
  Waves, Fish, Bike, Footprints, Trophy, Feather, Dices, Flame, Kayak, Map as MapIcon,
} from 'lucide-react';
import type { LucideIcon } from 'lucide-react';

const ICONES: Record<string, LucideIcon> = {
  baignade: Waves,
  snorkeling: Fish,
  velo: Bike,
  randonnee: Footprints,
  tennis: Trophy,
  badminton: Feather,
  jeux: Dices,
  barbecue: Flame,
  kayak: Kayak,
  paddle: Waves,
};

export default function Icone({ nom, className, strokeWidth }: { nom: string; className?: string; strokeWidth?: number }) {
  const Composant = ICONES[nom] ?? MapIcon;
  return <Composant aria-hidden="true" className={className} strokeWidth={strokeWidth} />;
}
