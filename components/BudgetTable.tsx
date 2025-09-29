
import React from 'react';
import { BudgetPhase } from '../types';
import { formatCurrency } from '../utils/formatters';

interface BudgetTableProps {
  budgetData: BudgetPhase[];
}

export const BudgetTable: React.FC<BudgetTableProps> = ({ budgetData }) => {
  return (
    <div className="overflow-x-auto">
      <table className="min-w-full divide-y divide-slate-200">
        <thead className="bg-slate-50">
          <tr>
            <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">
              Expense Item
            </th>
            <th scope="col" className="px-6 py-3 text-right text-xs font-medium text-slate-500 uppercase tracking-wider">
              Cost
            </th>
            <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">
              Notes
            </th>
          </tr>
        </thead>
        <tbody className="bg-white divide-y divide-slate-200">
          {budgetData.map((phase) => (
            <React.Fragment key={phase.id}>
              <tr>
                <td colSpan={3} className="px-6 py-4 bg-slate-100">
                  <h3 className="text-md font-bold text-slate-700">{phase.name}</h3>
                </td>
              </tr>
              {phase.items.map((item, itemIdx) => (
                <tr key={item.id} className={itemIdx % 2 === 0 ? 'bg-white' : 'bg-slate-50/50'}>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-slate-900">{item.name}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-600 text-right font-mono">{formatCurrency(item.cost)}</td>
                  <td className="px-6 py-4 whitespace-normal text-sm text-slate-500 max-w-sm">{item.notes}</td>
                </tr>
              ))}
            </React.Fragment>
          ))}
        </tbody>
      </table>
    </div>
  );
};
