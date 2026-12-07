import React, { useState } from 'react';
import {
  BarChart3,
  TrendingUp,
  Clock,
  Car,
  PieChart,
  ArrowRight,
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

  // Peak hours calculation across buckets
  const hours = [6, 8, 10, 12, 14, 16, 18, 20];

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

  // Average stay calculation
  const completedStays = periodMovements.filter((m) => m.duration_minutes !== undefined && m.duration_minutes > 0);
  const avgDuration =
    completedStays.length > 0
      ? Math.round(
          completedStays.reduce((acc, curr) => acc + (curr.duration_minutes || 0), 0) /
            completedStays.length
        )
      : 110;

  return (
    <div className="space-y-6 max-w-7xl mx-auto">
      {/* Header and Period Switcher */}
      <div className="p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-extrabold text-slate-900 dark:text-white tracking-tight">
            Reports & Analytics
          </h2>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
            Activity, peak hours, and utilization calculated from your vehicle records.
