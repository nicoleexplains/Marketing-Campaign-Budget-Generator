
import React from 'react';
import { formatCurrency } from '../utils/formatters';

interface BudgetSummaryProps {
  totalBudget: number;
  totalAllocated: number;
  contingencyAmount: number;
  grandTotal: number;
  remainingBudget: number;
}

const SummaryCard: React.FC<{ title: string; value: number; colorClass: string; isPrimary?: boolean }> = ({ title, value, colorClass, isPrimary = false }) => (
  <div className={`p-4 rounded-xl flex-1 min-w-[150px] ${isPrimary ? 'bg-slate-700 text-white shadow-xl' : 'bg-white shadow-lg'}`}>
    <h3 className={`text-sm font-semibold ${isPrimary ? 'text-slate-300' : 'text-slate-500'}`}>{title}</h3>
    <p className={`text-2xl font-bold ${isPrimary ? 'text-white' : colorClass}`}>{formatCurrency(value)}</p>
  </div>
);

export const BudgetSummary: React.FC<BudgetSummaryProps> = ({ totalBudget, totalAllocated, contingencyAmount, grandTotal, remainingBudget }) => {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
      <SummaryCard title="Total Budget" value={totalBudget} colorClass="text-indigo-600" />
      <SummaryCard title="Itemized Expenses" value={totalAllocated} colorClass="text-amber-600" />
      <SummaryCard title="Contingency (10%)" value={contingencyAmount} colorClass="text-rose-600" />
      <SummaryCard title="Grand Total" value={grandTotal} colorClass="text-emerald-600" isPrimary={true} />
      <SummaryCard title="Remaining" value={remainingBudget} colorClass={remainingBudget >= 0 ? 'text-green-600' : 'text-red-600'} />
    </div>
  );
};
