import React, { useState } from 'react';
import {
  BarChart3,
  Clock,
  Car,
  PieChart,
  Calendar,
  Layers,
  ArrowUpRight
} from 'lucide-react';
import { ParkingSpace, VehicleMovement } from '../types';
import { LicensePlateBadge } from './LicensePlateBadge';
import { formatDuration } from '../data/mockData';

interface ActivityViewProps {
  spaces: ParkingSpace[];
  movements: VehicleMovement[];
  onSelectMovement: (movement: VehicleMovement) => void;
  onOpenRecordMovement: () => void;
}

export const ActivityView: React.FC<ActivityViewProps> = ({
  spaces,
  movements,
  onSelectMovement,
  onOpenRecordMovement
}) => {
  const [period, setPeriod] = useState<'Daily' | 'Weekly' | 'Monthly'>('Daily');
  const [hoveredHour, setHoveredHour] = useState<number | null>(null);

  const now = new Date();
  const startTime = new Date(now);
  if (period === 'Daily') startTime.setHours(0, 0, 0, 0);
  if (period === 'Weekly') startTime.setDate(now.getDate() - 7);
  if (period === 'Monthly') startTime.setMonth(now.getMonth() - 1);

  const periodMovements = movements.filter((item) => {
    const entryTime = new Date(item.entry_at).getTime();
    const exitTime = item.exit_at ? new Date(item.exit_at).getTime() : 0;
    return entryTime >= startTime.getTime() || exitTime >= startTime.getTime();
  });

  const totalMovementsCount = periodMovements.reduce((acc, item) => {
    const entered = new Date(item.entry_at).getTime() >= startTime.getTime() ? 1 : 0;
    const exited = item.exit_at && new Date(item.exit_at).getTime() >= startTime.getTime() ? 1 : 0;
    return acc + entered + exited;
  }, 0);

  const totalSpaces = spaces.length;
  const occupiedCount = spaces.filter((s) => s.space_status === 'occupied').length;
  const utilizationPercent = totalSpaces > 0 ? Math.round((occupiedCount / totalSpaces) * 100) : 0;

  const hours =;

  const entriesPerBucket = hours.map((hour) => {
    return periodMovements.filter((m) => {
      const d = new Date(m.entry_at);
      const h = d.getHours();
      return h >= hour && h < hour + 2 && d >= startTime;
    }).length;
  });

  const exitsPerBucket = hours.map((hour) => {
    return periodMovements.filter((m) => {
      if (!m.exit_at) return false;
      const d = new Date(m.exit_at);
      const h = d.getHours();
      return h >= hour && h < hour + 2 && d >= startTime;
    }).length;
  });

  const peakMax = Math.max(1, ...entriesPerBucket, ...exitsPerBucket);

  const completedStays = periodMovements.filter(
    (m) => m.duration_minutes !== undefined && m.duration_minutes > 0
  );
  const avgDuration =
    completedStays.length > 0
      ? Math.round(
          completedStays.reduce((acc, curr) => acc + (curr.duration_minutes || 0), 0) /
            completedStays.length
        )
      : 110;

  return (
    <div className="space-y-6 max-w-7xl mx-auto">
      <div className="p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-extrabold text-slate-900 dark:text-white tracking-tight">
            Reports & Analytics
          </h2>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
            Activity, peak hours, and utilization calculated from your vehicle records.
          </p>
        </div>

        <div className="flex items-center gap-2 flex-wrap">
          <div className="inline-flex rounded-xl bg-slate-100 dark:bg-slate-800 p-1">
            {(['Daily', 'Weekly', 'Monthly'] as const).map((option) => (
              <button
                key={option}
                onClick={() => setPeriod(option)}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                  period === option
                    ? 'bg-white dark:bg-slate-900 text-slate-900 dark:text-white shadow-sm'
                    : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                }`}
              >
                {option}
              </button>
            ))}
          </div>

          <button
            onClick={onOpenRecordMovement}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold bg-indigo-600 hover:bg-indigo-700 text-white transition-all"
          >
            Record Movement
            <ArrowUpRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-sm">
          <div className="flex items-center justify-between text-slate-500 dark:text-slate-400 text-xs font-medium">
            <span>{period} Movements</span>
            <Car className="w-4 h-4 text-indigo-500" />
          </div>
          <p className="text-2xl font-extrabold text-slate-900 dark:text-white mt-2">
            {totalMovementsCount}
          </p>
        </div>

        <div className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-sm">
          <div className="flex items-center justify-between text-slate-500 dark:text-slate-400 text-xs font-medium">
            <span>Live Utilization</span>
            <PieChart className="w-4 h-4 text-teal-500" />
          </div>
          <p className="text-2xl font-extrabold text-slate-900 dark:text-white mt-2">
            {utilizationPercent}%
          </p>
        </div>

        <div className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-sm">
          <div className="flex items-center justify-between text-slate-500 dark:text-slate-400 text-xs font-medium">
            <span>Average Stay</span>
            <Clock className="w-4 h-4 text-amber-500" />
          </div>
          <p className="text-2xl font-extrabold text-slate-900 dark:text-white mt-2">
            {formatDuration(avgDuration)}
          </p>
        </div>
      </div>

      <div className="p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-sm">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            <BarChart3 className="w-4 h-4 text-indigo-500" />
            <h3 className="text-sm font-bold text-slate-900 dark:text-white">
              Peak Hours ({period})
            </h3>
          </div>
          <div className="flex items-center gap-4 text-xs text-slate-500 dark:text-slate-400">
            <span className="inline-flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-sm bg-indigo-500" />
              Entries
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-sm bg-teal-500" />
              Exits
            </span>
          </div>
        </div>

        <div className="grid grid-cols-8 gap-3 items-end h-44 pt-4">
          {hours.map((hour, index) => {
            const entries = entriesPerBucket[index];
            const exits = exitsPerBucket[index];
            const entryHeight = Math.max(8, Math.round((entries / peakMax) * 100));
            const exitHeight = Math.max(8, Math.round((exits / peakMax) * 100));
            return (
              <div
                key={hour}
                onMouseEnter={() => setHoveredHour(hour)}
                onMouseLeave={() => setHoveredHour(null)}
                className="flex flex-col items-center gap-2 h-full justify-end"
              >
                {hoveredHour === hour && (
                  <span className="text-[10px] font-semibold text-slate-600 dark:text-slate-300">
                    {entries} in / {exits} out
                  </span>
                )}
                <div className="flex items-end gap-1 w-full justify-center h-28">
                  <div
                    style={{ height: `${entryHeight}%` }}
                    className="w-3 rounded-t bg-indigo-500 transition-all"
                  />
                  <div
                    style={{ height: `${exitHeight}%` }}
                    className="w-3 rounded-t bg-teal-500 transition-all"
                  />
                </div>
                <span className="text-[11px] font-medium text-slate-500 dark:text-slate-400">
                  {hour}:00
                </span>
              </div>
            );
          })}
        </div>
      </div>

      <div className="p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-sm">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            <Calendar className="w-4 h-4 text-slate-500" />
            <h3 className="text-sm font-bold text-slate-900 dark:text-white">
              Recorded Activity ({periodMovements.length})
            </h3>
          </div>
          <span className="inline-flex items-center gap-1 text-xs text-slate-500 dark:text-slate-400">
            <Layers className="w-3.5 h-3.5" />
            {occupiedCount}/{totalSpaces} occupied
          </span>
        </div>

        <div className="divide-y divide-slate-100 dark:divide-slate-800">
          {periodMovements.slice(0, 8).map((movement) => (
            <button
              key={movement.id}
              onClick={() => onSelectMovement(movement)}
              className="w-full py-3 flex items-center justify-between gap-3 text-left hover:bg-slate-50 dark:hover:bg-slate-800/50 rounded-lg px-2 transition-colors"
            >
              <div className="flex items-center gap-3 min-w-0">
                <LicensePlateBadge plate={movement.license_plate} />
