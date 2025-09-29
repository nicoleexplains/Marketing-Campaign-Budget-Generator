
import React, { useMemo } from 'react';
import { BudgetPhase } from './types';
import { INITIAL_BUDGET_DATA, TOTAL_BUDGET, CONTINGENCY_PERCENTAGE } from './constants';
import { Header } from './components/Header';
import { BudgetSummary } from './components/BudgetSummary';
import { BudgetTable } from './components/BudgetTable';
import { DownloadIcon } from './components/Icons';
import { formatCurrency } from './utils/formatters';

// Type assertion for jsPDF and jsPDF-autotable from window object
declare const window: {
  jspdf: any;
} & Window;

const App: React.FC = () => {
  const budgetData: BudgetPhase[] = INITIAL_BUDGET_DATA;

  const { totalAllocated, contingencyAmount, grandTotal, remainingBudget } = useMemo(() => {
    const allocated = budgetData.reduce((acc, phase) => {
      return acc + phase.items.reduce((phaseAcc, item) => phaseAcc + item.cost, 0);
    }, 0);
    
    const contingency = allocated * CONTINGENCY_PERCENTAGE;
    const totalWithContingency = allocated + contingency;
    const remaining = TOTAL_BUDGET - totalWithContingency;

    return {
      totalAllocated: allocated,
      contingencyAmount: contingency,
      grandTotal: totalWithContingency,
      remainingBudget: remaining,
    };
  }, [budgetData]);

  const handleDownloadPdf = () => {
    const { jsPDF } = window.jspdf;
    const doc = new jsPDF();

    // Header
    doc.setFontSize(22);
    doc.setFont('helvetica', 'bold');
    doc.text('Marketing Campaign Budget Report', 14, 22);

    doc.setFontSize(11);
    doc.setFont('helvetica', 'normal');
    doc.text(`Total Budget: ${formatCurrency(TOTAL_BUDGET)}`, 14, 32);

    // Summary
    doc.setFontSize(14);
    doc.setFont('helvetica', 'bold');
    doc.text('Budget Summary', 14, 45);
    
    const summaryData = [
      ['Total Itemized Expenses:', formatCurrency(totalAllocated)],
      [`Contingency Buffer (${CONTINGENCY_PERCENTAGE * 100}%):`, formatCurrency(contingencyAmount)],
      ['Grand Total (Expenses + Contingency):', formatCurrency(grandTotal)],
      ['Remaining Budget:', formatCurrency(remainingBudget)],
    ];
    
    doc.autoTable({
        startY: 50,
        body: summaryData,
        theme: 'plain',
        styles: {
            cellPadding: 2,
            fontSize: 11
        },
        columnStyles: {
            0: { fontStyle: 'bold' }
        }
    });

    // Detailed Expenses Table
    const tableHead = [['Phase', 'Expense Item', 'Cost', 'Notes']];
    const tableBody = budgetData.flatMap(phase => 
      phase.items.map(item => [
        phase.name,
        item.name,
        formatCurrency(item.cost),
        item.notes
      ])
    );
    
    doc.autoTable({
        head: tableHead,
        body: tableBody,
        startY: (doc as any).lastAutoTable.finalY + 15,
        headStyles: { fillColor: [22, 160, 133], textColor: [255, 255, 255] },
        didDrawPage: (data: any) => {
            // Footer
            const pageCount = doc.internal.getNumberOfPages();
            doc.setFontSize(10);
            doc.text('Page ' + String(data.pageNumber) + ' of ' + String(pageCount), data.settings.margin.left, doc.internal.pageSize.height - 10);
        }
    });

    doc.save('Marketing_Campaign_Budget_Report.pdf');
  };

  return (
    <div className="bg-slate-100 min-h-screen text-slate-800 font-sans p-4 sm:p-6 lg:p-8">
      <div className="max-w-5xl mx-auto">
        <Header />
        <main>
          <BudgetSummary
            totalBudget={TOTAL_BUDGET}
            totalAllocated={totalAllocated}
            contingencyAmount={contingencyAmount}
            grandTotal={grandTotal}
            remainingBudget={remainingBudget}
          />
          <div className="mt-8 bg-white p-6 rounded-2xl shadow-lg">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-2xl font-bold text-slate-700">Itemized Expenses</h2>
              <button
                onClick={handleDownloadPdf}
                className="flex items-center gap-2 bg-emerald-500 text-white font-bold py-2 px-4 rounded-lg hover:bg-emerald-600 transition-colors duration-300 shadow-md focus:outline-none focus:ring-2 focus:ring-emerald-400 focus:ring-opacity-75"
              >
                <DownloadIcon />
                Download PDF
              </button>
            </div>
            <BudgetTable budgetData={budgetData} />
          </div>
        </main>
      </div>
    </div>
  );
};

export default App;
