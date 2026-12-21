import { create } from 'zustand';

import {
  archiveAmal as archiveAmalRow,
  archiveTasbihItem as archiveTasbihRow,
  createAmal as createAmalRow,
  createTasbihItem as createTasbihRow,
  deleteSalahLog,
  getAmalLogsByDate,
  getSalahLogsByDate,
  getTasbihLogsByDate,
  initDatabase,
  listActiveAmals,
  listActiveTasbihItems,
  resetDatabaseData,
  updateAmal as updateAmalRow,
  upsertAmalLog,
  upsertSalahLog,
  upsertTasbihLog,
} from '@/db';
import { getTodayDateKey } from '@/lib/date';
import type {
  Amal,
  AmalInput,
  AmalLog,
  SalahLog,
  SalahPrayer,
  SalahStatus,
  TasbihInput,
  TasbihItem,
  TasbihLog,
} from '@/types/amal.types';

interface AppDataState {
  isDbReady: boolean;
  isLoading: boolean;
  dbError: boolean;
  selectedDate: string;
  amals: Amal[];
  tasbihItems: TasbihItem[];
  salahLogs: SalahLog[];
  amalLogs: AmalLog[];
  tasbihLogs: TasbihLog[];
  bootstrap: () => Promise<void>;
  loadDayData: (date: string) => Promise<void>;
  setSelectedDate: (date: string) => Promise<void>;
  setSalahStatus: (prayer: SalahPrayer, status: SalahStatus) => Promise<void>;
  clearSalahStatus: (prayer: SalahPrayer) => Promise<void>;
  addAmal: (input: AmalInput) => Promise<Amal>;
  editAmal: (id: string, input: AmalInput) => Promise<void>;
  archiveAmal: (id: string) => Promise<void>;
  setAmalValue: (amalId: string, value: number, targetValue: number) => Promise<void>;
  addTasbihItem: (input: TasbihInput) => Promise<TasbihItem>;
  archiveTasbihItem: (id: string) => Promise<void>;
  saveTasbihProgress: (
    tasbihId: string,
    count: number,
    completedRounds: number
  ) => Promise<void>;
  resetAllData: () => Promise<void>;
}

export const useAppDataStore = create<AppDataState>((set, get) => ({
  isDbReady: false,
  isLoading: false,
  dbError: false,
  selectedDate: getTodayDateKey(),
  amals: [],
  tasbihItems: [],
  salahLogs: [],
  amalLogs: [],
  tasbihLogs: [],

  bootstrap: async () => {
    set({ isLoading: true, dbError: false });
    try {
      await initDatabase();
      const date = get().selectedDate;
      const [amals, tasbihItems, salahLogs, amalLogs, tasbihLogs] =
        await Promise.all([
          listActiveAmals(),
          listActiveTasbihItems(),
          getSalahLogsByDate(date),
          getAmalLogsByDate(date),
          getTasbihLogsByDate(date),
        ]);

      set({
        isDbReady: true,
        isLoading: false,
        dbError: false,
        amals,
        tasbihItems,
        salahLogs,
        amalLogs,
        tasbihLogs,
      });
    } catch {
      set({ isDbReady: false, isLoading: false, dbError: true });
    }
  },

  loadDayData: async (date) => {
    set({ isLoading: true });
    try {
      const [salahLogs, amalLogs, tasbihLogs] = await Promise.all([
        getSalahLogsByDate(date),
        getAmalLogsByDate(date),
        getTasbihLogsByDate(date),
      ]);
      set({
        selectedDate: date,
        salahLogs,
        amalLogs,
        tasbihLogs,
        isLoading: false,
      });
    } catch {
      set({ isLoading: false, dbError: true });
    }
  },

  setSelectedDate: async (date) => {
    await get().loadDayData(date);
  },

  setSalahStatus: async (prayer, status) => {
    const date = get().selectedDate;
    const saved = await upsertSalahLog(date, prayer, status);
    const others = get().salahLogs.filter((item) => item.prayer !== prayer);
    set({ salahLogs: [...others, saved] });
  },

  clearSalahStatus: async (prayer) => {
    const date = get().selectedDate;
    await deleteSalahLog(date, prayer);
    set({
      salahLogs: get().salahLogs.filter((item) => item.prayer !== prayer),
    });
  },

  addAmal: async (input) => {
    const created = await createAmalRow(input);
    set({ amals: [...get().amals, created] });
    return created;
  },

  editAmal: async (id, input) => {
    await updateAmalRow(id, input);
    const amals = await listActiveAmals();
    set({ amals });
  },

  archiveAmal: async (id) => {
    await archiveAmalRow(id);
    set({
      amals: get().amals.filter((item) => item.id !== id),
    });
  },

  setAmalValue: async (amalId, value, targetValue) => {
    const date = get().selectedDate;
    const saved = await upsertAmalLog(date, amalId, value, targetValue);
    const others = get().amalLogs.filter((item) => item.amalId !== amalId);
    set({ amalLogs: [...others, saved] });
  },

  addTasbihItem: async (input) => {
    const created = await createTasbihRow(input);
    set({ tasbihItems: [...get().tasbihItems, created] });
    return created;
  },

  archiveTasbihItem: async (id) => {
    await archiveTasbihRow(id);
    set({
      tasbihItems: get().tasbihItems.filter((item) => item.id !== id),
    });
  },

  saveTasbihProgress: async (tasbihId, count, completedRounds) => {
    const date = get().selectedDate;
    const saved = await upsertTasbihLog(date, tasbihId, count, completedRounds);
    const others = get().tasbihLogs.filter(
      (item) => item.tasbihId !== tasbihId
    );
    set({ tasbihLogs: [...others, saved] });
  },

  resetAllData: async () => {
    await resetDatabaseData();
    const today = getTodayDateKey();
    const [amals, tasbihItems] = await Promise.all([
      listActiveAmals(),
      listActiveTasbihItems(),
    ]);
    set({
      selectedDate: today,
      amals,
      tasbihItems,
      salahLogs: [],
      amalLogs: [],
      tasbihLogs: [],
      dbError: false,
    });
  },
}));
