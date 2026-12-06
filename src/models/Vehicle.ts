import { DAILY_MAX_RATE, HOURLY_RATE } from '../data/mockData';
import type { VehicleMovement } from '../types';

/** Base class for all vehicle types. Subclasses can provide their own pricing policy. */
export abstract class Vehicle {
  constructor(public readonly registrationNumber: string) {}

  /** Polymorphic method: each vehicle subtype supplies its hourly rate. */
  abstract getHourlyRate(): number;

  calculateParkingFee(entryAt: string, exitAt: string): number {
    const start = new Date(entryAt).getTime();
    const end = new Date(exitAt).getTime();
    const hours = Math.max(1, Math.ceil((end - start) / 3_600_000));
    return Math.min(hours * this.getHourlyRate(), DAILY_MAX_RATE);
  }
}

// Each subclass overrides getHourlyRate() with its own pricing policy.
// Sedan keeps the base tariff; larger / special vehicles use a multiplier.
export class Sedan extends Vehicle {
  getHourlyRate(): number { return HOURLY_RATE; }
}

export class SUV extends Vehicle {
  getHourlyRate(): number { return HOURLY_RATE * 1.25; }
}

export class ElectricVehicle extends Vehicle {
  getHourlyRate(): number { return HOURLY_RATE * 0.8; }
}

export class Van extends Vehicle {
  getHourlyRate(): number { return HOURLY_RATE * 1.5; }
}

export class Truck extends Vehicle {
  getHourlyRate(): number { return HOURLY_RATE * 2; }
}

/** Creates the correct Vehicle subclass from the movement's vehicle_type. */
export function createVehicle(movement: Pick<VehicleMovement, 'registration_number' | 'vehicle_type'>): Vehicle {
  const plate = movement.registration_number;
  switch (movement.vehicle_type) {
    case 'SUV': return new SUV(plate);
    case 'EV': return new ElectricVehicle(plate);
    case 'Van': return new Van(plate);
    case 'Truck': return new Truck(plate);
    case 'Sedan':
    default: return new Sedan(plate);
  }
}
