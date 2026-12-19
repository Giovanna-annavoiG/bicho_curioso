import type { HabitatSlug } from '../types/fact'

interface HabitatTheme {
  bg: string
  surface: string
  accent: string
  text: string
  badge: string
}

export const HABITAT_THEMES: Record<HabitatSlug, HabitatTheme> = {
  oceano: {
    bg: 'bg-[#035B7B]',
    surface: 'bg-[#024861]',
    accent: 'bg-[#FFDD15] text-[#035B7B]',
    text: 'text-[#F5FAFB]',
    badge: 'bg-[#167B7B] text-[#F5FAFB]',
  },
  floresta: {
    bg: 'bg-[#165A4A]',
    surface: 'bg-[#0F4236]',
    accent: 'bg-[#B0D80B] text-[#0F4236]',
    text: 'text-[#F5FAFB]',
    badge: 'bg-[#227C67] text-[#F5FAFB]',
  },
  savana: {
    bg: 'bg-[#8C4A1C]',
    surface: 'bg-[#6E3813]',
    accent: 'bg-[#FFDD15] text-[#4A250B]',
    text: 'text-[#FFFBF5]',
    badge: 'bg-[#B06127] text-[#FFFBF5]',
  },
  ceus: {
    bg: 'bg-[#1D4E89]',
    surface: 'bg-[#153B69]',
    accent: 'bg-[#FFDD15] text-[#153B69]',
    text: 'text-[#F5FAFB]',
    badge: 'bg-[#2B6CB0] text-[#F5FAFB]',
  },
}
