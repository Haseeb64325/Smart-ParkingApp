# SmartPark — Object-Oriented Programming Design

The Smart Parking System keeps its React/TypeScript interface. OOP is applied in the domain/business layer (`src/models/`).

## Classes and responsibilities

- `ParkingSpaceModel` — represents one parking bay and encapsulates `occupy()`, `release()`, and `toggleAvailability()`.
- `VehicleMovementModel` — represents a parking session and encapsulates fee calculation and checkout.
- `ParkingLot` — coordinates parking bays and vehicle sessions.
- `Vehicle` — abstract parent class for vehicle types. It defines the common parking-fee operation.
- `Sedan`, `SUV`, `ElectricVehicle`, `Van`, and `Truck` — child classes that inherit from `Vehicle` and override `getHourlyRate()`.

## Four main OOP pillars

1. **Encapsulation:** `ParkingSpaceModel` and `VehicleMovementModel` group related data and operations. State changes are performed through methods such as `occupy()`, `release()`, and `checkOut()`.
2. **Abstraction:** `Vehicle` is abstract. It defines the common `calculateParkingFee()` operation while requiring each concrete vehicle class to provide `getHourlyRate()`.
3. **Inheritance:** `Sedan`, `SUV`, `ElectricVehicle`, `Van`, and `Truck` extend the abstract `Vehicle` class and reuse its common fee-calculation logic.
4. **Polymorphism:** `createVehicle()` returns a `Vehicle` reference whose actual object may be any subclass. `VehicleMovementModel.calculateFee()` calls `calculateParkingFee()` through that base-class interface; the overridden `getHourlyRate()` of the actual child class is selected at runtime.

## Different rates per vehicle (visible polymorphism)

| Class | Rate |
|---|---|
| `Sedan` | 1.0 x base |
| `SUV` | 1.25 x base |
| `ElectricVehicle` | 0.8 x base |
| `Van` | 1.5 x base |
| `Truck` | 2.0 x base |

The same call, `calculateParkingFee()`, gives a different result depending on the actual object type.

## Where to demonstrate it

Open `src/models/Vehicle.ts` to show the abstract parent class, child classes, inheritance (`extends`), overridden method, and factory. Then open `src/models/VehicleMovementModel.ts` and show how `calculateFee()` delegates to the concrete vehicle object. `App.tsx` uses `ParkingLot.registerEntry()` and `registerExit()` for the entry/exit flow.

## Run and verify

```bash
npm install
npm run lint
npm run build
```
