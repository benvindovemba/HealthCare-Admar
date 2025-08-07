// lib/getIconForSpecialty.ts

import { HomeModernIcon } from '@heroicons/react/24/outline'
import {
  Stethoscope,
  Brain,
  Dumbbell,
  HeartPulse,
  Salad,
  Smile,
  User,
  LucideIcon
} from 'lucide-react'

export function getIconForSpecialty(specialty: string): LucideIcon {
  const map: Record<string, LucideIcon> = {
    Geriatria: HomeModernIcon,
    'Medicina Preventiva': HeartPulse,
    Fisioterapia: Dumbbell,
    Psicologia: Brain,
    Nutrição: Salad,
    Cuidador: Smile,
  }

  return map[specialty] || Stethoscope
}
