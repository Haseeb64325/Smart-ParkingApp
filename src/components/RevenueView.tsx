import React, { useState } from 'react';
import {
  CircleDollarSign,
  Receipt,
  CreditCard,
  TrendingUp,
  Download,
  Calendar,
  CheckCircle,
  Clock,
  Car
} from 'lucide-react';
import { VehicleMovement } from '../types';
import { HOURLY_RATE, DAILY_MAX_RATE, formatDuration } from '../data/mockData';
import { createVehicle } from '../models/Vehicle';
import { LicensePlateBadge } from './LicensePlateBadge';

interface RevenueViewProps {
  movements: VehicleMovement[];
  onSelectMovement: (movement: VehicleMovement) => void;
}

export const RevenueView: React.FC<RevenueViewProps> = ({ movements, onSelectMovement }) => {
  const [ratePerHour, setRatePerHour] = useState(HOURLY_RATE);
  const [calcHours, setCalcHours] = useState(3);

  const completedExits = movements.filter((m) => m.parking_status === 'exited');
  const activeInside = movements.filter((m) => m.parking_status === 'inside');

  // Total collected revenue
  const totalCollected = completedExits.reduce((acc, curr) => acc + (curr.fee || 7.00), 0);

  // Active accrued revenue from cars currently parked
  const activeAccrued = activeInside.reduce((acc, curr) => {
    return acc + createVehicle(curr).calculateParkingFee(curr.entry_at, new Date().toISOString());
  }, 0);

  return (
    <div className="space-y-6 max-w-7xl mx-auto">
      {/* Revenue Header */}
      <div className="p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-extrabold text-slate-900 dark:text-white tracking-tight">
            Revenue & Tariff Management
          </h2>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
            Automated parking fee calculation, daily collection receipts, and tariff configurations.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <div className="px-3.5 py-2 rounded-xl bg-teal-50 dark:bg-teal-950/60 border border-teal-200 dark:border-teal-800 text-teal-700 dark:text-teal-300 text-xs font-bold">
            Standard: ${ratePerHour.toFixed(2)}/hour
          </div>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-sm">
          <div className="flex items-center justify-between text-teal-600 dark:text-teal-400 mb-2">
            <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">
              Total Collected
            </span>
            <CircleDollarSign className="w-5 h-5" />
          </div>
          <div className="text-3xl font-extrabold text-slate-900 dark:text-white font-mono-numbers">
            ${totalCollected.toFixed(2)}
          </div>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
            From {completedExits.length} paid exit check-outs
          </p>
        </div>

        <div className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-sm">
          <div className="flex items-center justify-between text-indigo-600 dark:text-indigo-400 mb-2">
            <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">
              Accruing Revenue
            </span>
            <Clock className="w-5 h-5" />
          </div>
          <div className="text-3xl font-extrabold text-indigo-600 dark:text-indigo-400 font-mono-numbers">
            ${activeAccrued.toFixed(2)}
          </div>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
            Accrued across {activeInside.length} currently parked vehicles
          </p>
        </div>

        <div className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-sm">
          <div className="flex items-center justify-between text-purple-600 dark:text-purple-400 mb-2">
            <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">
              Average Fee / Vehicle
            </span>
            <TrendingUp className="w-5 h-5" />
          </div>
