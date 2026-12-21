export interface CityPreset {
  id: string;
  nameEn: string;
  nameBn: string;
  countryEn: string;
  countryBn: string;
  latitude: number;
  longitude: number;
}

export const CITY_PRESETS: readonly CityPreset[] = [
  {
    id: 'dhaka',
    nameEn: 'Dhaka',
    nameBn: 'ঢাকা',
    countryEn: 'Bangladesh',
    countryBn: 'বাংলাদেশ',
    latitude: 23.8103,
    longitude: 90.4125,
  },
  {
    id: 'chattogram',
    nameEn: 'Chattogram',
    nameBn: 'চট্টগ্রাম',
    countryEn: 'Bangladesh',
    countryBn: 'বাংলাদেশ',
    latitude: 22.3569,
    longitude: 91.7832,
  },
  {
    id: 'sylhet',
    nameEn: 'Sylhet',
    nameBn: 'সিলেট',
    countryEn: 'Bangladesh',
    countryBn: 'বাংলাদেশ',
    latitude: 24.8949,
    longitude: 91.8687,
  },
  {
    id: 'rajshahi',
    nameEn: 'Rajshahi',
    nameBn: 'রাজশাহী',
    countryEn: 'Bangladesh',
    countryBn: 'বাংলাদেশ',
    latitude: 24.3745,
    longitude: 88.6042,
  },
  {
    id: 'khulna',
    nameEn: 'Khulna',
    nameBn: 'খুলনা',
    countryEn: 'Bangladesh',
    countryBn: 'বাংলাদেশ',
    latitude: 22.8456,
    longitude: 89.5403,
  },
  {
    id: 'barishal',
    nameEn: 'Barishal',
    nameBn: 'বরিশাল',
    countryEn: 'Bangladesh',
    countryBn: 'বাংলাদেশ',
    latitude: 22.701,
    longitude: 90.3535,
  },
  {
    id: 'rangpur',
    nameEn: 'Rangpur',
    nameBn: 'রংপুর',
    countryEn: 'Bangladesh',
    countryBn: 'বাংলাদেশ',
    latitude: 25.7439,
    longitude: 89.2752,
  },
  {
    id: 'mymensingh',
    nameEn: 'Mymensingh',
    nameBn: 'ময়মনসিংহ',
    countryEn: 'Bangladesh',
    countryBn: 'বাংলাদেশ',
    latitude: 24.7471,
    longitude: 90.4203,
  },
  {
    id: 'makkah',
    nameEn: 'Makkah',
    nameBn: 'মক্কা',
    countryEn: 'Saudi Arabia',
    countryBn: 'সৌদি আরব',
    latitude: 21.4225,
    longitude: 39.8262,
  },
  {
    id: 'madinah',
    nameEn: 'Madinah',
    nameBn: 'মদিনা',
    countryEn: 'Saudi Arabia',
    countryBn: 'সৌদি আরব',
    latitude: 24.4672,
    longitude: 39.6112,
  },
  {
    id: 'kolkata',
    nameEn: 'Kolkata',
    nameBn: 'কলকাতা',
    countryEn: 'India',
    countryBn: 'ভারত',
    latitude: 22.5726,
    longitude: 88.3639,
  },
  {
    id: 'london',
    nameEn: 'London',
    nameBn: 'লন্ডন',
    countryEn: 'United Kingdom',
    countryBn: 'যুক্তরাজ্য',
    latitude: 51.5072,
    longitude: -0.1276,
  },
  {
    id: 'kuala_lumpur',
    nameEn: 'Kuala Lumpur',
    nameBn: 'কুয়ালালামপুর',
    countryEn: 'Malaysia',
    countryBn: 'মালয়েশিয়া',
    latitude: 3.139,
    longitude: 101.6869,
  },
] as const;

export function getCityById(cityId: string): CityPreset {
  return CITY_PRESETS.find((city) => city.id === cityId) ?? CITY_PRESETS[0];
}
