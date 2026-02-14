import type { VehicleRecord } from '../types';

const STORAGE_KEY = 'vehicle_records';

export const getRecords = (): VehicleRecord[] => {
  const data = localStorage.getItem(STORAGE_KEY);
  return data ? JSON.parse(data) : [];
};

export const addRecord = (record: Omit<VehicleRecord, 'id' | 'createdAt'>) => {
  const records = getRecords();
  const newRecord: VehicleRecord = {
    ...record,
    id: crypto.randomUUID(),
    createdAt: Date.now(),
  };
  localStorage.setItem(STORAGE_KEY, JSON.stringify([newRecord, ...records]));
  return newRecord;
};
