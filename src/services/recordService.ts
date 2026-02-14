import { supabase } from '../lib/supabase';
import type { VehicleRecord } from '../types';

export const fetchRecords = async (): Promise<VehicleRecord[]> => {
  const { data, error } = await supabase
    .from('vehicle_records')
    .select('*')
    .order('record_date', { ascending: false });

  if (error) {
    console.error('Error fetching records:', error);
    throw error;
  }

  return (data || []).map((item) => ({
    id: item.id,
    licensePlate: item.license_plate,
    driverName: item.driver_name,
    mileage: item.mileage,
    from: item.start_location,
    to: item.end_location,
    fuelCost: item.fuel_cost,
    maintenanceCost: item.maintenance_cost,
    maintenanceReason: item.maintenance_reason,
    date: item.record_date,
    createdAt: new Date(item.created_at).getTime(),
  }));
};

export const createRecord = async (record: Omit<VehicleRecord, 'id' | 'createdAt'>) => {
  const { data, error } = await supabase
    .from('vehicle_records')
    .insert([
      {
        license_plate: record.licensePlate,
        driver_name: record.driverName,
        mileage: record.mileage,
        start_location: record.from,
        end_location: record.to,
        fuel_cost: record.fuelCost || 0,
        maintenance_cost: record.maintenanceCost || 0,
        maintenance_reason: record.maintenanceReason || null,
        record_date: record.date,
      },
    ])
    .select()
    .single();

  if (error) {
    console.error('Error creating record:', error);
    throw error;
  }

  return data;
};

export const deleteRecord = async (id: string) => {
  const { error } = await supabase
    .from('vehicle_records')
    .delete()
    .eq('id', id);

  if (error) {
    console.error('Error deleting record:', error);
    throw error;
  }
};

export const updateRecord = async (id: string, record: Partial<VehicleRecord>) => {
  const updates: any = {};
  if (record.licensePlate) updates.license_plate = record.licensePlate;
  if (record.driverName) updates.driver_name = record.driverName;
  if (record.mileage) updates.mileage = record.mileage;
  if (record.from) updates.start_location = record.from;
  if (record.to) updates.end_location = record.to;
  if (record.fuelCost !== undefined) updates.fuel_cost = record.fuelCost;
  if (record.maintenanceCost !== undefined) updates.maintenance_cost = record.maintenanceCost;
  if (record.maintenanceReason !== undefined) updates.maintenance_reason = record.maintenanceReason;
  if (record.date) updates.record_date = record.date;

  const { data, error } = await supabase
    .from('vehicle_records')
    .update(updates)
    .eq('id', id)
    .select()
    .single();

  if (error) {
    console.error('Error updating record:', error);
    throw error;
  }

  return data;
};
