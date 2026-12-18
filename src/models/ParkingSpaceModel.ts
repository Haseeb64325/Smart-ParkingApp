import type { ParkingSpace, SpaceStatus } from '../types';

/** OOP domain model for a single parking bay. */
export class ParkingSpaceModel implements ParkingSpace {
  id: string;
  space_label: string;
  space_status: SpaceStatus;
  zone: 'A' | 'B' | 'C' | 'D';
  vehicle_plate?: string;
  occupied_since?: string;
  type?: 'standard' | 'ev' | 'accessible' | 'vip';

  constructor(data: ParkingSpace) {
    Object.assign(this, data);
    this.id = data.id;
    this.space_label = data.space_label;
    this.space_status = data.space_status;
    this.zone = data.zone;
    this.vehicle_plate = data.vehicle_plate;
    this.occupied_since = data.occupied_since;
    this.type = data.type;
  }

  occupy(registrationNumber: string, at = new Date().toISOString()): ParkingSpaceModel {
    if (this.space_status !== 'available') throw new Error(`Bay ${this.space_label} is not available.`);
    return new ParkingSpaceModel({ ...this, space_status: 'occupied', vehicle_plate: registrationNumber, occupied_since: at });
  }

  release(): ParkingSpaceModel {
    return new ParkingSpaceModel({ ...this, space_status: 'available', vehicle_plate: undefined, occupied_since: undefined });
  }

  toggleAvailability(): ParkingSpaceModel {
    if (this.space_status === 'occupied') throw new Error(`Bay ${this.space_label} is occupied.`);
    return new ParkingSpaceModel({ ...this, space_status: this.space_status === 'available' ? 'unavailable' : 'available' });
  }
}
