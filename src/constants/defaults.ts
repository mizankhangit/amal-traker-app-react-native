import type { AmalCategory, TrackingType } from '@/types/amal.types';

export interface DefaultAmalSeed {
  id: string;
  titleEn: string;
  titleBn: string;
  category: AmalCategory;
  trackingType: TrackingType;
  targetValue: number;
  unitEn: string | null;
  unitBn: string | null;
  sortOrder: number;
}

export interface DefaultTasbihSeed {
  id: string;
  titleAr: string;
  titleEn: string;
  titleBn: string;
  targetCount: number;
  sortOrder: number;
}

export const DEFAULT_AMALS: readonly DefaultAmalSeed[] = [
  {
    id: 'default_quran',
    titleEn: 'Quran Recitation',
    titleBn: 'কুরআন তিলাওয়াত',
    category: 'quran',
    trackingType: 'counter',
    targetValue: 4,
    unitEn: 'pages',
    unitBn: 'পৃষ্ঠা',
    sortOrder: 1,
  },
  {
    id: 'default_morning_zikr',
    titleEn: 'Morning Adhkar',
    titleBn: 'সকালের যিকির',
    category: 'zikr',
    trackingType: 'checkbox',
    targetValue: 1,
    unitEn: null,
    unitBn: null,
    sortOrder: 2,
  },
  {
    id: 'default_evening_zikr',
    titleEn: 'Evening Adhkar',
    titleBn: 'সন্ধ্যার যিকির',
    category: 'zikr',
    trackingType: 'checkbox',
    targetValue: 1,
    unitEn: null,
    unitBn: null,
    sortOrder: 3,
  },
  {
    id: 'default_durood',
    titleEn: 'Durood Sharif',
    titleBn: 'দুরুদ শরীফ',
    category: 'sunnah',
    trackingType: 'counter',
    targetValue: 100,
    unitEn: 'times',
    unitBn: 'বার',
    sortOrder: 4,
  },
  {
    id: 'default_istighfar',
    titleEn: 'Istighfar',
    titleBn: 'ইস্তিগফার',
    category: 'zikr',
    trackingType: 'counter',
    targetValue: 100,
    unitEn: 'times',
    unitBn: 'বার',
    sortOrder: 5,
  },
  {
    id: 'default_sadaqah',
    titleEn: 'Sadaqah (Charity)',
    titleBn: 'দান-সদকা',
    category: 'charity',
    trackingType: 'checkbox',
    targetValue: 1,
    unitEn: null,
    unitBn: null,
    sortOrder: 6,
  },
  {
    id: 'default_fasting',
    titleEn: 'Voluntary Fast',
    titleBn: 'নফল রোজা',
    category: 'fasting',
    trackingType: 'checkbox',
    targetValue: 1,
    unitEn: null,
    unitBn: null,
    sortOrder: 7,
  },
] as const;

export const DEFAULT_TASBIH_ITEMS: readonly DefaultTasbihSeed[] = [
  {
    id: 'tasbih_subhanallah',
    titleAr: 'سُبْحَانَ اللَّهِ',
    titleEn: 'SubhanAllah',
    titleBn: 'সুবহানাল্লাহ',
    targetCount: 33,
    sortOrder: 1,
  },
  {
    id: 'tasbih_alhamdulillah',
    titleAr: 'الْحَمْدُ لِلَّهِ',
    titleEn: 'Alhamdulillah',
    titleBn: 'আলহামদুলিল্লাহ',
    targetCount: 33,
    sortOrder: 2,
  },
  {
    id: 'tasbih_allahuakbar',
    titleAr: 'اللَّهُ أَكْبَرُ',
    titleEn: 'Allahu Akbar',
    titleBn: 'আল্লাহু আকবার',
    targetCount: 34,
    sortOrder: 3,
  },
  {
    id: 'tasbih_astaghfirullah',
    titleAr: 'أَسْتَغْفِرُ اللَّهَ',
    titleEn: 'Astaghfirullah',
    titleBn: 'আস্তাগফিরুল্লাহ',
    targetCount: 100,
    sortOrder: 4,
  },
  {
    id: 'tasbih_tahlil',
    titleAr: 'لَا إِلَٰهَ إِلَّا اللَّهُ',
    titleEn: 'La ilaha illallah',
    titleBn: 'লা ইলাহা ইল্লাল্লাহ',
    targetCount: 100,
    sortOrder: 5,
  },
] as const;
