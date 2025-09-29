
export interface ExpenseItem {
  id: number;
  name: string;
  cost: number;
  notes: string;
}

export interface BudgetPhase {
  id: string;
  name: string;
  items: ExpenseItem[];
}
