import type { VehicleMovement } from '../types';
import { createVehicle } from './Vehicle';

/** OOP domain model for a vehicle's parking session. */
export class VehicleMovementModel implements VehicleMovement {
  id: string;
  registration_number: string;
  entry_at: string;
  exit_at?: string;
  duration_minutes?: number;
  parking_status: 'inside' | 'exited';
  parking_space_id: string | null;
  space_label?: string;
  vehicle_type?: VehicleMovement['vehicle_type'];
  fee?: number;
  driver_name?: string;
  notes?: string;

  constructor(data: VehicleMovement) {
    Object.assign(this, data);
    this.id = data.id;
    this.registration_number = data.registration_number;
    this.entry_at = data.entry_at;
    this.parking_status = data.parking_status;
    this.parking_space_id = data.parking_space_id;
    this.exit_at = data.exit_at;
    this.duration_minutes = data.duration_minutes;
    this.space_label = data.space_label;
    this.vehicle_type = data.vehicle_type;
    this.fee = data.fee;
    this.driver_name = data.driver_name;
    this.notes = data.notes;
  }

  calculateFee(exitAt = new Date().toISOString()): number {
    // Runtime polymorphism: the factory returns a concrete Vehicle subclass,
    // and that object's overridden getHourlyRate() determines the fee.
    return createVehicle(this).calculateParkingFee(this.entry_at, exitAt);
  }

  checkOut(exitAt = new Date().toISOString()): VehicleMovementModel {
    if (this.parking_status === 'exited') throw new Error('This vehicle has already checked out.');
    const duration = Math.max(15, Math.round((new Date(exitAt).getTime() - new Date(this.entry_at).getTime()) / 60000));
    return new VehicleMovementModel({ ...this, exit_at: exitAt, duration_minutes: duration, parking_status: 'exited', fee: this.calculateFee(exitAt) });
  }
}
