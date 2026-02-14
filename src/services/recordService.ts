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
