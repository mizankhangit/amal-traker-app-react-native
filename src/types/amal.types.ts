import { z } from 'zod';

import { isValidLocalDateKey } from '@/lib/date';

export const FARD_PRAYERS = [
  'fajr',
  'dhuhr',
  'asr',
  'maghrib',
  'isha',
] as const;

export const OPTIONAL_PRAYERS = [
  'tahajjud',
  'ishraq',
  'chasht',
  'awwabin',
  'witr',
] as const;

export const ALL_PRAYERS = [...FARD_PRAYERS, ...OPTIONAL_PRAYERS] as const;

export const SALAH_STATUSES = [
  'jamat',
  'performed',
  'qaza',
  'missed',
] as const;

export const AMAL_CATEGORIES = [
  'quran',
  'zikr',
  'charity',
  'fasting',
  'sunnah',
  'custom',
] as const;

export const TRACKING_TYPES = ['checkbox', 'counter'] as const;

export const localDateKeySchema = z
  .string()
  .refine(isValidLocalDateKey, 'Expected valid local YYYY-MM-DD date');

export const salahPrayerSchema = z.enum(ALL_PRAYERS);
export const salahStatusSchema = z.enum(SALAH_STATUSES);
export const amalCategorySchema = z.enum(AMAL_CATEGORIES);
export const trackingTypeSchema = z.enum(TRACKING_TYPES);

export const salahLogSchema = z.object({
  date: localDateKeySchema,
  prayer: salahPrayerSchema,
  status: salahStatusSchema,
  updatedAt: z.string().min(1),
});

export const amalSchema = z.object({
  id: z.string().min(1).max(120),
  titleEn: z.string().trim().min(1).max(120),
  titleBn: z.string().trim().min(1).max(120),
  category: amalCategorySchema,
  trackingType: trackingTypeSchema,
  targetValue: z.number().int().min(1).max(100000),
  unitEn: z.string().trim().max(40).nullable(),
  unitBn: z.string().trim().max(40).nullable(),
  isDefault: z.boolean(),
  isArchived: z.boolean(),
  sortOrder: z.number().int().min(0),
  createdAt: z.string().min(1),
});

export const amalInputSchema = z.object({
  titleEn: z.string().trim().min(1).max(120),
  titleBn: z.string().trim().min(1).max(120),
  category: amalCategorySchema,
  trackingType: trackingTypeSchema,
  targetValue: z.number().int().min(1).max(100000),
  unitEn: z.string().trim().max(40).nullable().optional(),
  unitBn: z.string().trim().max(40).nullable().optional(),
});

export const amalLogSchema = z.object({
  date: localDateKeySchema,
  amalId: z.string().min(1).max(120),
  value: z.number().int().min(0).max(1000000),
  isCompleted: z.boolean(),
  updatedAt: z.string().min(1),
});

export const tasbihItemSchema = z.object({
  id: z.string().min(1).max(120),
  titleAr: z.string().trim().max(200).nullable(),
  titleEn: z.string().trim().min(1).max(120),
  titleBn: z.string().trim().min(1).max(120),
  targetCount: z.number().int().min(1).max(100000),
  isDefault: z.boolean(),
  isArchived: z.boolean(),
  sortOrder: z.number().int().min(0),
  createdAt: z.string().min(1),
});

export const tasbihInputSchema = z.object({
  titleAr: z.string().trim().max(200).nullable().optional(),
  titleEn: z.string().trim().min(1).max(120),
  titleBn: z.string().trim().min(1).max(120),
  targetCount: z.number().int().min(1).max(100000),
});

export const tasbihLogSchema = z.object({
  date: localDateKeySchema,
  tasbihId: z.string().min(1).max(120),
  count: z.number().int().min(0).max(10000000),
  completedRounds: z.number().int().min(0).max(100000),
  updatedAt: z.string().min(1),
});

export type SalahPrayer = z.infer<typeof salahPrayerSchema>;
export type SalahStatus = z.infer<typeof salahStatusSchema>;
export type SalahLog = z.infer<typeof salahLogSchema>;
export type AmalCategory = z.infer<typeof amalCategorySchema>;
export type TrackingType = z.infer<typeof trackingTypeSchema>;
export type Amal = z.infer<typeof amalSchema>;
export type AmalInput = z.infer<typeof amalInputSchema>;
export type AmalLog = z.infer<typeof amalLogSchema>;
export type TasbihItem = z.infer<typeof tasbihItemSchema>;
export type TasbihInput = z.infer<typeof tasbihInputSchema>;
export type TasbihLog = z.infer<typeof tasbihLogSchema>;
