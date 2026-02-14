export interface VehicleRecord {
  id: string;
  licensePlate: string;
  driverName: string;
  mileage: number;
  from: string;
  to: string;
  fuelCost?: number;
  maintenanceCost?: number;
  maintenanceReason?: string;
  date: string;
  createdAt: number;
}
