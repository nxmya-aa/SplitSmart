// @ts-nocheck
import { ArrowLeft, Plus, Users } from 'lucide-react';
import { Group, Expense } from '../App';

interface GroupDetailScreenProps {
  group: Group;
  expenses: Expense[];
  onBack: () => void;
  onAddExpense: () => void;
}

export function GroupDetailScreen({ group, expenses, onBack, onAddExpense }: GroupDetailScreenProps) {
  // Calculate balances
  const balances: Record<string, number> = {};
  group.members.forEach(member => {
    balances[member] = 0;
  });

  expenses.forEach(expense => {
    const share = expense.amount / expense.splitBetween.length;
    balances[expense.paidBy] = (balances[expense.paidBy] || 0) + expense.amount;
    expense.splitBetween.forEach(member => {
      balances[member] = (balances[member] || 0) - share;
    });
  });

  // Calculate settlements
  const settlements: { from: string; to: string; amount: number }[] = [];
  const creditors = Object.entries(balances).filter(([_, amount]) => amount > 0.01);
  const debtors = Object.entries(balances).filter(([_, amount]) => amount < -0.01);

  debtors.forEach(([debtor, debtAmount]) => {
    let remainingDebt = Math.abs(debtAmount);
    creditors.forEach(([creditor, creditAmount]) => {
      if (remainingDebt > 0.01 && creditAmount > 0.01) {
        const payment = Math.min(remainingDebt, creditAmount);
        settlements.push({ from: debtor, to: creditor, amount: Math.round(payment) });
        remainingDebt -= payment;
        const creditorIndex = creditors.findIndex(([c]) => c === creditor);
        creditors[creditorIndex] = [creditor, creditAmount - payment];
      }
    });
  });

  // Group expenses by date
  const sortedExpenses = [...expenses].sort((a, b) => b.date.getTime() - a.date.getTime());

  return (
    <div className="min-h-screen bg-gradient-to-b from-white to-slate-50 pb-24">
      {/* Header */}
      <div className={`bg-gradient-to-br ${group.color} px-6 pt-12 pb-8 rounded-b-[32px]`}>
        <button 
          onClick={onBack}
          className="p-2 -ml-2 hover:bg-white/20 rounded-full transition-colors mb-4"
        >
          <ArrowLeft className="w-6 h-6 text-white" />
        </button>
        
        <div className="flex items-center gap-4 mb-6">
          <div className="w-16 h-16 bg-white/20 backdrop-blur-lg rounded-2xl flex items-center justify-center text-4xl border border-white/20">
            {group.icon}
          </div>
          <div className="flex-1">
            <h1 className="text-white text-2xl mb-1">{group.name}</h1>
            <div className="flex items-center gap-2 text-white/80 text-sm">
              <Users className="w-4 h-4" />
              <span>{group.members.length} members</span>
            </div>
          </div>
        </div>

        {/* Total & Balance */}
        <div className="grid grid-cols-2 gap-3">
          <div className="bg-white/10 backdrop-blur-lg rounded-xl p-4 border border-white/20">
            <p className="text-white/80 text-xs mb-1">Total Spent</p>
            <p className="text-white text-xl">₹{group.totalExpenses.toLocaleString()}</p>
          </div>
          <div className="bg-white/10 backdrop-blur-lg rounded-xl p-4 border border-white/20">
            <p className="text-white/80 text-xs mb-1">Your Balance</p>
            <p className={`text-xl ${group.yourBalance > 0 ? 'text-green-300' : group.yourBalance < 0 ? 'text-red-300' : 'text-white'}`}>
              {group.yourBalance > 0 && '+'}₹{group.yourBalance.toLocaleString()}
            </p>
          </div>
        </div>
      </div>

      {/* Members */}
      <div className="px-6 pt-6 mb-6">
        <h3 className="text-gray-900 mb-3">Members</h3>
        <div className="bg-white rounded-2xl p-4 shadow-sm border border-gray-100">
          <div className="space-y-3">
            {group.members.map((member, index) => {
              const balance = balances[member] || 0;
              return (
                <div
                  key={index}
                  className={`flex items-center justify-between ${
                    index !== group.members.length - 1 ? 'pb-3 border-b border-gray-100' : ''
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-gradient-to-br from-purple-100 to-blue-100 rounded-full flex items-center justify-center">
                      <span className="text-lg">
                        {member === 'You' ? '👤' : ['👨', '👩', '🧑'][index % 3]}
                      </span>
                    </div>
                    <span className="text-gray-900">{member}</span>
                  </div>
                  <div className="text-right">
                    {balance > 0.01 && (
                      <p className="text-green-600 text-sm">+₹{Math.round(balance).toLocaleString()}</p>
                    )}
                    {balance < -0.01 && (
                      <p className="text-red-600 text-sm">-₹{Math.round(Math.abs(balance)).toLocaleString()}</p>
                    )}
                    {Math.abs(balance) <= 0.01 && (
                      <p className="text-gray-400 text-sm">Settled</p>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Settlements */}
      {settlements.length > 0 && (
        <div className="px-6 mb-6">
          <h3 className="text-gray-900 mb-3">Who Owes Whom</h3>
          <div className="space-y-2">
            {settlements.map((settlement, index) => (
              <div
                key={index}
                className="bg-gradient-to-r from-purple-50 to-blue-50 rounded-xl p-4 border border-purple-100"
              >
                <div className="flex items-center justify-between">
                  <p className="text-gray-900 text-sm">
                    <span className="font-medium">{settlement.from}</span>
                    {' owes '}
                    <span className="font-medium">{settlement.to}</span>
                  </p>
                  <p className="text-purple-700 font-medium">
                    ₹{settlement.amount.toLocaleString()}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Expenses */}
      <div className="px-6">
        <h3 className="text-gray-900 mb-3">Expenses</h3>
        {sortedExpenses.length === 0 ? (
          <div className="bg-white rounded-2xl p-12 shadow-sm border border-gray-100 text-center">
            <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <Plus className="w-8 h-8 text-gray-400" />
            </div>
            <p className="text-gray-900 mb-1">No expenses yet</p>
            <p className="text-gray-500 text-sm">Add your first expense to get started</p>
          </div>
        ) : (
          <div className="space-y-3">
            {sortedExpenses.map((expense) => {
              const yourShare = expense.amount / expense.splitBetween.length;
              const youPaid = expense.paidBy === 'You';
              
              return (
                <div
                  key={expense.id}
                  className="bg-white rounded-xl p-4 shadow-sm border border-gray-100"
                >
                  <div className="flex items-start justify-between mb-3">
                    <div className="flex-1">
                      <h4 className="text-gray-900 mb-1">{expense.name}</h4>
                      <p className="text-gray-500 text-sm">
                        {expense.date.toLocaleDateString('en-IN', { 
                          day: 'numeric', 
                          month: 'short',
                          year: 'numeric'
                        })}
                      </p>
                    </div>
                    <div className="text-right">
                      <p className="text-gray-900 text-lg">₹{expense.amount.toLocaleString()}</p>
                      <div className="px-2 py-0.5 bg-purple-100 text-purple-700 text-xs rounded mt-1">
                        {expense.category}
                      </div>
                    </div>
                  </div>
                  
                  <div className="flex items-center justify-between pt-3 border-t border-gray-100">
                    <p className="text-gray-600 text-sm">
                      {youPaid ? 'You paid' : `${expense.paidBy} paid`}
                    </p>
                    <div className="text-right">
                      <p className="text-xs text-gray-500 mb-0.5">Your share</p>
                      <p className={`${youPaid ? 'text-green-600' : 'text-red-600'}`}>
                        {youPaid ? '+' : '-'}₹{Math.round(yourShare).toLocaleString()}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* Floating Add Expense Button */}
      <button
        onClick={onAddExpense}
        className="fixed bottom-24 right-6 w-14 h-14 bg-gradient-to-r from-purple-600 to-blue-600 rounded-full shadow-xl flex items-center justify-center hover:scale-110 active:scale-95 transition-transform z-40"
      >
        <Plus className="w-6 h-6 text-white" />
      </button>
    </div>
  );
}
