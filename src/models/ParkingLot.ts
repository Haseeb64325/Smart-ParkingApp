import type { ParkingSpace, VehicleMovement } from '../types';
import { ParkingSpaceModel } from './ParkingSpaceModel';
import { VehicleMovementModel } from './VehicleMovementModel';
import { createVehicle } from './Vehicle';

/** Coordinates domain operations across bays and vehicle sessions. */
export class ParkingLot {
  constructor(public spaces: ParkingSpace[], public movements: VehicleMovement[]) {}

  findAvailableSpace(id: string): ParkingSpace | undefined {
    return this.spaces.find(space => space.id === id && space.space_status === 'available');
  }

  registerEntry(data: Omit<VehicleMovement, 'id' | 'entry_at' | 'parking_status'>): VehicleMovement {
    if (data.parking_space_id && !this.findAvailableSpace(data.parking_space_id)) {
      throw new Error('The selected parking bay is not available.');
    }
    const movement = new VehicleMovementModel({
      ...data, id: `mov-${Date.now()}`, entry_at: new Date().toISOString(),
      parking_status: 'inside'
    });
    // Initial fee = first-hour rate of the concrete Vehicle subclass (polymorphism)
    movement.fee = createVehicle(movement).getHourlyRate();
    this.movements = [movement, ...this.movements];
    if (data.parking_space_id) {
      this.spaces = this.spaces.map(space => space.id === data.parking_space_id
        ? new ParkingSpaceModel(space).occupy(data.registration_number) : space);
    }
    return movement;
  }

  registerExit(movementId: string, exitAt = new Date().toISOString()): VehicleMovement {
    const active = this.movements.find(item => item.id === movementId);
    if (!active) throw new Error('Vehicle movement was not found.');
    const checkedOut = new VehicleMovementModel(active).checkOut(exitAt);
    this.movements = this.movements.map(item => item.id === movementId ? checkedOut : item);
    if (active.parking_space_id) {
      this.spaces = this.spaces.map(space => space.id === active.parking_space_id
        ? new ParkingSpaceModel(space).release() : space);
    }
    return checkedOut;
  }
}
