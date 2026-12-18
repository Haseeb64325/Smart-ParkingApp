import React from 'react';
import {
  Layers,
  Car,
  CheckCircle2,
  LogIn,
  LogOut,
  PieChart,
  ArrowRight,
  TrendingUp,
  Zap,
  Shield,
  Sparkles,
  Info
} from 'lucide-react';
import { ParkingSpace, VehicleMovement } from '../types';
import { LicensePlateBadge } from './LicensePlateBadge';
import { formatDuration } from '../data/mockData';

interface DashboardViewProps {
  spaces: ParkingSpace[];
  movements: VehicleMovement[];
  onNavigateToMovements: () => void;
  onNavigateToSpaces: () => void;
  onSelectMovement: (movement: VehicleMovement) => void;
  onSelectSpace: (space: ParkingSpace) => void;
  onOpenRecordMovement: () => void;
}

export const DashboardView: React.FC<DashboardViewProps> = ({
  spaces,
  movements,
  onNavigateToMovements,
  onNavigateToSpaces,
  onSelectMovement,
  onSelectSpace,
  onOpenRecordMovement
}) => {
  const totalCapacity = spaces.length;
  const occupiedSpaces = spaces.filter((s) => s.space_status === 'occupied');
  const occupiedCount = occupiedSpaces.length;
  const availableCount = spaces.filter((s) => s.space_status === 'available').length;
  const unavailableCount = spaces.filter((s) => s.space_status === 'unavailable').length;
  const occupancyPercent = totalCapacity > 0 ? Math.round((occupiedCount / totalCapacity) * 100) : 0;

  const todayStr = new Date().toDateString();
  const enteredToday = movements.filter((m) => new Date(m.entry_at).toDateString() === todayStr).length;
  const exitedToday = movements.filter((m) => m.exit_at && new Date(m.exit_at).toDateString() === todayStr).length;
  const insideMovements = movements.filter((m) => m.parking_status === 'inside');

  // Sorted recent movements
  const recentMovements = [...movements]
    .sort((a, b) => {
      const timeA = new Date(a.exit_at || a.entry_at).getTime();
      const timeB = new Date(b.exit_at || b.entry_at).getTime();
      return timeB - timeA;
    })
    .slice(0, 6);

  // Group spaces by Zone
  const zones: ('A' | 'B' | 'C' | 'D')[] = ['A', 'B', 'C', 'D'];
  const zoneDescriptions: Record<'A' | 'B' | 'C' | 'D', string> = {
    A: 'Zone A · VIP & EV Fast Charging',
    B: 'Zone B · Central Covered Canopy',
    C: 'Zone C · Standard South Bays',
    D: 'Zone D · Quick Transit & Delivery'
  };

  return (
    <div className="space-y-6 max-w-7xl mx-auto">
      {/* Welcome / Overview Banner */}
      <div className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-slate-900 via-indigo-950 to-purple-950 text-white p-6 md:p-8 shadow-xl border border-indigo-900/50">
        {/* Subtle decorative glow circles */}
        <div className="absolute top-0 right-0 -mr-16 -mt-16 w-64 h-64 rounded-full bg-teal-500/15 blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 left-1/3 -mb-16 w-64 h-64 rounded-full bg-purple-500/15 blur-3xl pointer-events-none" />

        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-teal-500/20 text-teal-300 text-xs font-semibold mb-3 border border-teal-500/30">
              <Sparkles className="w-3.5 h-3.5" />
              Automated Facility Sensor Grid Active
            </div>
            <h2 className="text-2xl md:text-3xl font-extrabold tracking-tight">
              North Lot Operational Dashboard
            </h2>
            <p className="text-sm text-indigo-200/80 mt-1 max-w-2xl">
              Real-time bay monitoring, automated entry timestamps, and live parking duration analytics.
            </p>
          </div>

                <div className="flex items-center gap-3">
            <button
              onClick={onNavigateToSpaces}
              className="px-4 py-2.5 rounded-xl text-xs font-bold bg-white/10 hover:bg-white/20 text-white border border-white/15 backdrop-blur-md transition-all active:scale-95"
            >
              Monitor Bays
            </button>
            <button
              onClick={onOpenRecordMovement}
              className="px-4 py-2.5 rounded-xl text-xs font-bold bg-teal-500 hover:bg-teal-400 text-slate-950 transition-all active:scale-95"
            >
              Record Entry / Exit
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

