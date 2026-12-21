import { create } from 'zustand';

import {
  archiveAmal as archiveAmalRow,
  archiveTasbihItem as archiveTasbihRow,
  createAmal as createAmalRow,
  createTasbihItem as createTasbihRow,
  deleteSalahLog,
  exportDatabaseTables,
  getAmalLogsByDate,
  getAmalLogsInRange,
  getSalahLogsByDate,
  getSalahLogsInRange,
  getTasbihLogsByDate,
  getTasbihLogsInRange,
  initDatabase,
  listActiveAmals,
  listActiveTasbihItems,
  resetDatabaseData,
  restoreDatabaseTables,
  updateAmal as updateAmalRow,
  upsertAmalLog,
  upsertSalahLog,
  upsertTasbihLog,
  type DatabaseBackupPayload,
} from '@/db';
import { getTodayDateKey } from '@/lib/date';
import type { BackupData } from '@/types/backup.types';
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

export interface StatsRangeData {
  salahLogs: SalahLog[];
  amalLogs: AmalLog[];
  tasbihLogs: TasbihLog[];
}

interface AppDataState {
  isDbReady: boolean;
  isLoading: boolean;
  dbError: boolean;
  selectedDate: string;
  statsVersion: number;
  amals: Amal[];
  tasbihItems: TasbihItem[];
  salahLogs: SalahLog[];
  amalLogs: AmalLog[];
  tasbihLogs: TasbihLog[];
  bootstrap: () => Promise<void>;
  loadDayData: (date: string) => Promise<void>;
  loadStatsRange: (startDate: string, endDate: string) => Promise<StatsRangeData>;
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
  exportBackupData: () => Promise<DatabaseBackupPayload>;
  restoreBackupData: (data: BackupData) => Promise<void>;
  resetAllData: () => Promise<void>;
}

export const useAppDataStore = create<AppDataState>((set, get) => ({
  isDbReady: false,
  isLoading: false,
  dbError: false,
  selectedDate: getTodayDateKey(),
  statsVersion: 0,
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

  loadStatsRange: async (startDate, endDate) => {
    const [salahLogs, amalLogs, tasbihLogs] = await Promise.all([
      getSalahLogsInRange(startDate, endDate),
      getAmalLogsInRange(startDate, endDate),
      getTasbihLogsInRange(startDate, endDate),
    ]);
    return { salahLogs, amalLogs, tasbihLogs };
  },

  setSelectedDate: async (date) => {
    await get().loadDayData(date);
  },

  setSalahStatus: async (prayer, status) => {
    const date = get().selectedDate;
    const saved = await upsertSalahLog(date, prayer, status);
    const others = get().salahLogs.filter((item) => item.prayer !== prayer);
    set({
      salahLogs: [...others, saved],
      statsVersion: get().statsVersion + 1,
    });
  },

  clearSalahStatus: async (prayer) => {
    const date = get().selectedDate;
    await deleteSalahLog(date, prayer);
    set({
      salahLogs: get().salahLogs.filter((item) => item.prayer !== prayer),
      statsVersion: get().statsVersion + 1,
    });
  },

  addAmal: async (input) => {
    const created = await createAmalRow(input);
    set({
      amals: [...get().amals, created],
      statsVersion: get().statsVersion + 1,
    });
    return created;
  },

  editAmal: async (id, input) => {
    await updateAmalRow(id, input);
    const amals = await listActiveAmals();
    set({ amals, statsVersion: get().statsVersion + 1 });
  },

  archiveAmal: async (id) => {
    await archiveAmalRow(id);
    set({
      amals: get().amals.filter((item) => item.id !== id),
      statsVersion: get().statsVersion + 1,
    });
  },

  setAmalValue: async (amalId, value, targetValue) => {
    const date = get().selectedDate;
    const saved = await upsertAmalLog(date, amalId, value, targetValue);
    const others = get().amalLogs.filter((item) => item.amalId !== amalId);
    set({
      amalLogs: [...others, saved],
      statsVersion: get().statsVersion + 1,
    });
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
    set({
      tasbihLogs: [...others, saved],
      statsVersion: get().statsVersion + 1,
    });
  },

  exportBackupData: async () => exportDatabaseTables(),

  restoreBackupData: async (data) => {
    await restoreDatabaseTables(data);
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
      amals,
      tasbihItems,
      salahLogs,
      amalLogs,
      tasbihLogs,
      statsVersion: get().statsVersion + 1,
      dbError: false,
    });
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
      statsVersion: get().statsVersion + 1,
      dbError: false,
    });
  },
}));
