// @ts-nocheck
import { useState, useEffect } from "react";
import { Home, FileText, Wallet, Eye } from "lucide-react";
import { UserPlus, Trash2 } from "lucide-react";
import { ArrowUp, ArrowDown, TrendingUp, Plus } from 'lucide-react';
// @ts-nocheck

interface HomeScreenProps {
  setScreen: any;
  screen: string;
  setExpenses: any;
  user: User;
  groups: Group[];
  expenses: Expense[];
  friends: Friend[];
  onSelectGroup: (groupId: string) => void;
  setGroups: any;
  openExpense: boolean;
setOpenExpense: any;
}

export function HomeScreen({ 
  user, 
  groups, 
  expenses, 
  friends, 
  onSelectGroup, 
  setGroups, 
  setExpenses,
  setScreen,
  screen,
  openExpense,
  setOpenExpense
}: HomeScreenProps){
  const [viewMembersGroup, setViewMembersGroup] = useState(null);
  const [memberInput, setMemberInput] = useState("");
const [membersList, setMembersList] = useState<string[]>([]);
  const [showGroupForm, setShowGroupForm] = useState(false);
const [groupName, setGroupName] = useState("");
 const [expenseName, setExpenseName] = useState("");
const showExpenseForm = openExpense;
const setShowExpenseForm = setOpenExpense;
const [amount, setAmount] = useState("");
const [selectedGroupId, setSelectedGroupId] = useState("");
const [paidBy, setPaidBy] = useState("");
const [showExpenseModal, setShowExpenseModal] = useState(false);
useEffect(() => {
  localStorage.setItem("expenses", JSON.stringify(expenses));
}, [expenses]);
useEffect(() => {
  localStorage.setItem("groups", JSON.stringify(groups));
}, [groups]);  
  // Recent expenses (last 5)
  const recentExpenses = expenses.slice(0, 5);

  // Calculate this month's spending
  const thisMonthSpending = expenses
    .filter(e => {
      const expenseMonth = new Date(e.date).getMonth();
      const currentMonth = new Date().getMonth();
      return expenseMonth === currentMonth;
    })
    .reduce((sum, e) => sum + (e.amount / e.splitBetween.length), 0);
    function simplifyDebts(balances: Record<string, number>) {
  const creditors: [string, number][] = [];
  const debtors: [string, number][] = [];

  Object.entries(balances).forEach(([person, amount]) => {
    if (amount > 0) creditors.push([person, amount]);
    if (amount < 0) debtors.push([person, amount]);
  });

  const result: string[] = [];

  let i = 0, j = 0;

  while (i < debtors.length && j < creditors.length) {
    let [debtor, debt] = debtors[i];
    let [creditor, credit] = creditors[j];

    const settleAmount = Math.min(-debt, credit);

    result.push(`${debtor} owes ${creditor} ₹${settleAmount}`);

    debtors[i][1] += settleAmount;
    creditors[j][1] -= settleAmount;

    if (debtors[i][1] === 0) i++;
    if (creditors[j][1] === 0) j++;
  }

  return result;
}
  return (
  <div className="min-h-screen bg-gradient-to-b from-white to-slate-50 pb-24">

    {screen === "activity" ? (
  <ActivityScreen 
    groups={groups} 
    setScreen={setScreen}
    setOpenExpense={setOpenExpense}
  />
) : screen === "settlements" ? (
  <SettlementsScreen groups={groups} setGroups={setGroups} />
) : (
  <>
      {/* Header */}
      <div className="bg-gradient-to-br from-purple-600 to-blue-600 px-6 pt-12 pb-8 rounded-b-[32px]">
        <div className="flex items-center justify-between mb-8">
          <div>
            <p className="text-purple-100 text-sm mb-1">Welcome back,</p>
            <h1 className="text-white text-2xl">{user.name}</h1>
          </div>
          <div className="w-12 h-12 bg-white/20 backdrop-blur-lg rounded-full flex items-center justify-center text-2xl">
            {user.avatar}
          </div>
        </div>
      </div>
      {/* Quick Stats */}
      <div className="px-6 -mt-4 mb-6">
        <div className="bg-white rounded-xl p-4 shadow-sm border border-gray-100 relative">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-500 text-sm mb-1">This Month's Spending</p>
              <p className="text-gray-900 text-2xl">₹{Math.round(thisMonthSpending).toLocaleString()}</p>
            </div>
            <div className="w-12 h-12 bg-gradient-to-br from-purple-100 to-blue-100 rounded-xl flex items-center justify-center">
              <TrendingUp className="w-6 h-6 text-purple-600" />
            </div>
          </div>
        </div>
      </div>

      {/* Active Groups */}
      <div className="px-6 mb-6">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-gray-900 text-lg">Your Groups</h3>
        </div>
        <div className="space-y-3">
          {[...groups].reverse().map((group) => (
            <div
  key={group.id}
  onClick={() => onSelectGroup(group.id)}
  className="group w-full bg-gradient-to-r from-white to-purple-50 rounded-2xl p-4 cursor-pointer border border-gray-200 shadow-sm hover:shadow-lg hover:scale-[1.02] hover:from-white hover:to-purple-100 transition-all duration-200"
>
              <div className="flex items-center gap-3">
                <div className={`w-12 h-12 bg-gradient-to-br ${group.color} rounded-xl flex items-center justify-center text-white font-semibold text-lg`}>
                  {group.icon}
                </div>
                <div className="flex-1 min-w-0">
  <h4 className="text-gray-900 truncate">{group.name}</h4>
  <p className="text-gray-500 text-sm">{group.members.length} members</p>

  {/* 👇 ADD THIS WHOLE BLOCK */}
  <div className="flex gap-3 mt-2">
    <button
  onClick={(e) => {
    e.stopPropagation();
    setViewMembersGroup(group);
  }}
  className="p-1 rounded-lg hover:bg-blue-100"
>
  <Eye className="w-4 h-4 text-blue-500" />
</button>
    <button
      onClick={(e) => {
        e.stopPropagation();
        const newMember = prompt("Enter member name");
        if (!newMember) return;

        const updatedGroups = groups.map(g => {
          if (g.id !== group.id) return g;

          return {
            ...g,
            members: [...g.members, newMember],
            balances: {
              ...g.balances,
              [newMember.toLowerCase()]: 0
            }
          };
        });
        console.log("UPDATED BALANCES:", updatedGroups);
        setGroups(updatedGroups);
      }}
      className="p-1 rounded-lg hover:bg-purple-100"
    >
      <UserPlus className="w-4 h-4 text-purple-600" />
    </button>

    <button
      onClick={(e) => {
        e.stopPropagation();
        if (!confirm("Delete this group?")) return;

        const updatedGroups = groups.filter(g => g.id !== group.id);
        setGroups(updatedGroups);
      }}
      className="p-1 rounded-lg hover:bg-red-100"
    >
      <Trash2 className="w-4 h-4 text-red-500" />
    </button>

  </div>
                </div>
              </div>
            </div>
          ))}
        <button
  onClick={() => setShowGroupForm(true)}
  className="w-full border-2 border-dashed border-gray-300 rounded-2xl p-4 text-gray-500"
>
  + Add Group
</button>
        </div>
      </div>

      {/* Recent Activity */}
      

      {/* Floating Add Button */}
<button
  onClick={() => setShowExpenseForm(true)}
  className="fixed bottom-24 right-6 w-14 h-14 bg-gradient-to-r from-purple-600 to-blue-600 rounded-full shadow-xl flex items-center justify-center hover:scale-110 active:scale-95 transition-transform z-40"
>
  <Plus className="w-6 h-6 text-white" />
</button>
{showExpenseForm && (
  <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
    <div className="bg-white rounded-2xl p-6 w-[90%] max-w-md">

      <h2 className="text-lg font-semibold mb-4">Add Expense</h2>

      {/* Amount */}
      {/* Expense Name */}
<input
  type="text"
  placeholder="Expense name"
  value={expenseName}
  onChange={(e) => setExpenseName(e.target.value)}
  className="w-full mb-3 p-3 border rounded-lg"
/>
      <input
        type="number"
        placeholder="Amount"
        value={amount}
        onChange={(e) => setAmount(e.target.value)}
        className="w-full mb-3 p-3 border rounded-lg"
      />

      {/* Select Group */}
      <select
        value={selectedGroupId}
        onChange={(e) => setSelectedGroupId(e.target.value)}
        className="w-full mb-3 p-3 border rounded-lg"
      >
        <option value="">Select Group</option>
        {groups.map((g) => (
          <option key={g.id} value={g.id}>
            {g.name}
          </option>
        ))}
      </select>

      {/* Paid By */}
      <select
        value={paidBy}
        onChange={(e) => setPaidBy(e.target.value)}
        className="w-full mb-4 p-3 border rounded-lg"
      >
        <option value="">Who Paid</option>
        {groups
          .find(g => g.id === selectedGroupId)
          ?.members.map((m, i) => (
            <option key={i} value={m}>
              {m}
            </option>
          ))}
      </select>

      {/* Buttons */}
      <div className="flex justify-end gap-3">
        <button
          onClick={() => setShowExpenseForm(false)}
          className="px-4 py-2 text-gray-500"
        >
          Cancel
        </button>

        <button
          onClick={() => {
  if (!expenseName.trim()) {
  alert("Enter expense name");
  return;
}

if (!amount || Number(amount) <= 0) {
  alert("Enter valid amount");
  return;
}

if (!selectedGroupId) {
  alert("Select a group");
  return;
}

if (!paidBy) {
  alert("Select who paid");
  return;
}
  const group = groups.find(g => g.id === selectedGroupId);
  if (!group) return;

  const splitBetween = group.members;

  const newExpense = {
    id: Date.now().toString(),
    name: expenseName,
    amount: Number(amount),
    paidBy,
    splitBetween,
    date: new Date().toISOString(),
    category: "general",
    groupId: group.id,
    settledWith: []
  };

  setExpenses([...expenses, newExpense]);

  // ✅ ADD THIS BLOCK
  const normalize = (name) => name.trim().toLowerCase();

  const updatedGroups = groups.map((g) => {
    if (g.id !== selectedGroupId) return g;
    
    const splitAmount = newExpense.amount / splitBetween.length;
    const newBalances = {};

// initialize
g.members.forEach(m => {
  newBalances[m.toLowerCase()] = 0;
});

// recompute from ALL expenses
[...(g.expenses || []), newExpense].forEach(exp => {

  const splitAmount = exp.amount / exp.splitBetween.length;

  exp.splitBetween.forEach(member => {
    const key = member.trim().toLowerCase();
    const payer = exp.paidBy.trim().toLowerCase();
    if (exp.settledWith?.includes(member)) return;
    if (!(key in newBalances)) return;

    if (key === payer) {
      newBalances[key] += exp.amount - splitAmount;
    } else {
      newBalances[key] -= splitAmount;
    }
  });
});
  const yourName = user.name.toLowerCase();

return {
  ...g,
  balances: newBalances,
  expenses: [...(g.expenses || []), newExpense]
};
});

  setGroups(updatedGroups);

  // reset
  setAmount("");
  setExpenseName("");
  setSelectedGroupId("");
  setPaidBy("");
  setShowExpenseForm(false);
}}
          className="px-4 py-2 bg-purple-600 text-white rounded-lg"
        >
          Add
        </button>
      </div>

    </div>
  </div>
)}
{showGroupForm && (
  <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
    <div className="bg-white rounded-2xl p-6 w-[90%] max-w-md">

      <h2 className="text-lg font-semibold mb-4">Add Group</h2>

      {/* Group Name */}
      <input
        type="text"
        placeholder="Group name"
        value={groupName}
        onChange={(e) => setGroupName(e.target.value)}
        className="w-full mb-3 p-3 border rounded-lg"
      />

      {/* Members */}
      <div className="border rounded-lg p-2 mb-4">

  {/* Chips */}
  <div className="flex flex-wrap gap-2 mb-2">
    {membersList.map((m, i) => (
      <div
        key={i}
        className="bg-purple-100 text-purple-700 px-3 py-1 rounded-full text-sm flex items-center gap-2"
      >
        {m}
        <button
          onClick={() => {
            setMembersList(membersList.filter((_, idx) => idx !== i));
          }}
          className="text-xs"
        >
          ✕
        </button>
      </div>
    ))}
  </div>

  {/* Input */}
  <input
  type="text"
  placeholder="Type member name and press Enter"
  value={memberInput}
  onChange={(e) => setMemberInput(e.target.value)}
  onKeyDown={(e) => {
  if (e.key === "Enter" && memberInput.trim()) {
    if (membersList.includes(memberInput.trim())) return; // prevent duplicates

    setMembersList([...membersList, memberInput.trim()]);
    setMemberInput("");
  }
}}
  className="w-full h-10 px-3 outline-none"
/>
</div>
      {/* Buttons */}
      <div className="flex justify-end gap-3">
        <button
          onClick={() => setShowGroupForm(false)}
          className="px-4 py-2 text-gray-500"
        >
          Cancel
        </button>

        <button
          onClick={() => {
            if (!groupName.trim()) {
              alert("Enter group name");
              return;
            }

            if (membersList.length === 0) {
  alert("Add at least one member");
  return;
}

  const members = membersList;
            if (members.length === 0) {
              alert("Enter valid members");
              return;
            }

            const newGroup = {
  id: Date.now().toString(),
  name: groupName,
  members,
  yourBalance: 0,
  totalExpenses: 0,
  balances: members.reduce((acc, m) => {
    acc[m.trim().toLowerCase()] = 0;
    return acc;
  }, {}),
  expenses: [],
  color: "from-green-500 to-teal-500",
  icon: groupName.trim().charAt(0).toUpperCase()
};

            setGroups([...groups, newGroup]);
            setMembersList([]);
setMemberInput("");

            // reset
            setGroupName("");
            setShowGroupForm(false);
          }}
          className="px-4 py-2 bg-purple-600 text-white rounded-lg"
        >
          Add
        </button>
      </div>

    </div>
  </div>
)}
{viewMembersGroup && (
  <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
    <div className="bg-white rounded-2xl p-6 w-[90%] max-w-md">

      <h2 className="text-lg font-semibold mb-4">
        Members
      </h2>

      <div className="space-y-2">
        {viewMembersGroup.members.map((m, i) => (
          <div
            key={i}
            className="px-3 py-2 bg-gray-100 rounded-lg"
          >
            {m}
          </div>
        ))}
      </div>

      <div className="flex justify-end mt-4">
        <button
  onClick={() => setViewMembersGroup(null)}
  className="px-4 py-2 rounded-lg bg-gradient-to-r from-purple-600 to-blue-600 text-white hover:opacity-90 active:scale-95 transition"
>
  Close
</button>
      </div>

    </div>
  </div>
)}
        </>
        
    )}
<div className="fixed bottom-0 w-full flex justify-around bg-gradient-to-r from-purple-50 to-blue-50 backdrop-blur-md p-3 border-t border-purple-100 shadow-md">

  <button
  onClick={() => setScreen("home")}
  className={`p-2 rounded-xl transition ${
    screen === "home"
      ? "bg-purple-100 text-purple-600 scale-110"
      : "text-gray-400 hover:text-purple-500 hover:bg-purple-50"
  }`}
>
  <Home className="w-6 h-6" />
</button>

<button
  onClick={() => setScreen("activity")}
  className={`p-2 rounded-xl transition ${
    screen === "activity"
      ? "bg-purple-100 text-purple-600 scale-110"
      : "text-gray-400 hover:text-purple-500 hover:bg-purple-50"
  }`}
>
  <FileText className="w-6 h-6" />
</button>

<button
  onClick={() => setScreen("settlements")}
  className={`p-2 rounded-xl transition ${
    screen === "settlements"
      ? "bg-purple-100 text-purple-600 scale-110"
      : "text-gray-400 hover:text-purple-500 hover:bg-purple-50"
  }`}
>
  <Wallet className="w-6 h-6" />
</button>

</div>
<div className="px-6 mt-6">
  <button
    onClick={() => {
      if (confirm("Are you sure you want to delete all data?")) {
        localStorage.clear();
        window.location.reload();
      }
    }}
    className="w-full text-sm text-red-600 border border-red-600 px-3 py-2 rounded-lg hover:bg-red-600 hover:text-white transition"
  >
    Clear All Data
  </button>
</div>
</div>
);
}
 
// 👇 ADD HERE (outside HomeScreen)

function ActivityScreen({ groups, setScreen, setOpenExpense }) {
  
  const allExpenses = groups.flatMap(group =>
  (group.expenses || []).map(exp => ({
    ...exp,
    groupName: group.name
  }))
);
const sortedExpenses = allExpenses.sort(
  (a, b) => new Date(b.date) - new Date(a.date)
);
  return (
    <div className="min-h-screen bg-gradient-to-b from-white to-slate-50 pb-24">

      {/* Header (same style) */}
      <div className="bg-gradient-to-br from-purple-600 to-blue-600 px-6 pt-12 pb-8 rounded-b-[32px]">
        <h2 className="text-white text-2xl">Recent Activity</h2>
      </div>

      {/* Content */}
      <div className="px-6 mt-6 space-y-3">

  {groups.every(g => (g.expenses || []).length === 0) ? (

    <div className="text-center mt-20">
      <p className="text-gray-400 text-lg">No activity yet 🧾</p>
      <p className="text-gray-300 text-sm mt-2">
        Add an expense to get started
      </p>
    </div>

  ) : (
  <>
    {sortedExpenses.map(expense => (
        <div
  key={expense.id}
  className="group bg-gradient-to-r from-white to-purple-50 rounded-2xl p-4 border border-gray-200 shadow-sm hover:shadow-lg hover:scale-[1.02] hover:from-white hover:to-purple-100 transition-all duration-200"
>
  <div className="flex items-start justify-between mb-2">
    
    <div>

  {/* 🔥 ADD THIS TAG */}
  <p className="text-gray-900 font-medium group-hover:text-purple-600 transition">
        {expense.name}
        {expense.settled && (
          <span className="ml-2 text-xs text-green-600">(settled)</span>
        )}
      </p>

      <div className="mt-1">
  <span className="text-xs px-2 py-1 rounded-full bg-purple-100 text-purple-600">
    {expense.groupName}
  </span>
</div>
    </div>

    <div className="text-right">
  <p className="text-gray-900 font-semibold text-lg">
    ₹{expense.amount.toLocaleString()}
  </p>

  <p className="text-[10px] text-gray-400">
    {new Date(expense.date).toLocaleDateString("en-IN", {
      day: "numeric",
      month: "short",
    })}
  </p>
</div>
  </div>

  <div className="flex justify-between items-center text-xs mt-2">

  <div className="flex flex-col">
    <p className="text-gray-500">
      Paid by <span className="text-gray-700">{expense.paidBy}</span>
    </p>

    {/* ✅ ADD DATE HERE */}
  </div>

  <p className="text-purple-600 font-medium">
    ₹{Math.round(expense.amount / expense.splitBetween.length)} / person
  </p>

</div>
</div>
      ))}
       </>
    )
  }

</div>
    <button
  onClick={() => {
  setOpenExpense(true);
  setScreen("home");
}}
  className="fixed bottom-24 right-6 w-14 h-14 bg-gradient-to-r from-purple-600 to-blue-600 rounded-full shadow-xl flex items-center justify-center hover:scale-110 active:scale-95 transition-transform z-40"
>
  <Plus className="w-6 h-6 text-white" />
</button>
    </div>
  );
}
function SettlementsScreen({ groups, setGroups }) {
  const allSettlements = groups.flatMap(group => {
  const settlements = getUnsettledDebts(group.expenses || []);

  return settlements.map(s => ({
  ...s,
  groupName: group.name,
  expenseName: group.expenses.find(e => e.id === s.expenseId)?.name,
  groupId: group.id
}));
});
const sortedSettlements = allSettlements.sort((a, b) => b.expenseId - a.expenseId);
  function simplifyDebts(balances) {
    const creditors = [];
    const debtors = [];

    Object.entries(balances).forEach(([person, amount]) => {
      if (amount > 0) creditors.push([person, amount]);
      if (amount < 0) debtors.push([person, amount]);
    });

    const result = [];
    let i = 0, j = 0;

    while (i < debtors.length && j < creditors.length) {
      let [debtor, debt] = debtors[i];
      let [creditor, credit] = creditors[j];

      const settleAmount = Math.min(-debt, credit);

      result.push(`${debtor} owes ${creditor} ₹${Math.round(settleAmount)}`);

      debtors[i][1] += settleAmount;
      creditors[j][1] -= settleAmount;

      if (debtors[i][1] === 0) i++;
      if (creditors[j][1] === 0) j++;
    }

    return result;
  }
  function getUnsettledDebts(expenses) {
  const result = [];

  expenses.forEach(exp => {
    const splitAmount = exp.amount / exp.splitBetween.length;

    exp.splitBetween.forEach(member => {
      if (member === exp.paidBy) return;

      // ✅ NOW member exists
      if (exp.settledWith?.includes(member)) return;

      result.push({
        id: exp.id + "-" + member,
        debtor: member,
        creditor: exp.paidBy,
        amount: Math.round(splitAmount),
        expenseId: exp.id
      });
    });
  });

  return result;
}
  return (
    <div className="min-h-screen bg-gradient-to-b from-white to-slate-50 pb-24">

      {/* HEADER (same style as others) */}
      <div className="bg-gradient-to-br from-purple-600 to-blue-600 px-6 pt-12 pb-8 rounded-b-[32px]">
        <h2 className="text-white text-2xl">Settlements</h2>
      </div>

      {/* CONTENT */}
      <div className="px-6 mt-6 space-y-3">
  {groups.every(g => simplifyDebts(g.balances || {}).length === 0) ? (
    
    <div className="text-center mt-20">
      <p className="text-gray-400 text-lg">No settlements 🎉</p>
      <p className="text-gray-300 text-sm mt-2">
        Everything is settled up!
      </p>
    </div>

  ) : (
    sortedSettlements.map((s, idx) => (
        <div
          key={idx}
          className="group bg-gradient-to-r from-white to-purple-50 rounded-xl p-4 border border-gray-200 shadow-sm"
        >
          <div className="flex justify-between items-center">
  <div>
  <div>
  <p className="text-gray-900">
    {s.debtor} owes {s.creditor} ₹{s.amount}
  </p>

  <div className="mt-1 flex gap-2">
    <span className="text-xs px-2 py-1 rounded-full bg-purple-100 text-purple-600">
      {s.groupName}
    </span>

    <span className="text-xs px-2 py-1 rounded-full bg-gray-100 text-gray-600">
      {s.expenseName}
    </span>
  </div>
</div>
</div>

  <button
    onClick={() => {
  const updatedGroups = groups.map(g => {
    if (g.id !== s.groupId) return g;

    return {
      ...g,
      expenses: g.expenses.map(exp => {
        if (exp.id === s.expenseId) {
          return {
  ...exp,
  settledWith: [...(exp.settledWith || []), s.debtor]
};
        }
        return exp;
      })
    };
  });

  setGroups(updatedGroups);
}}
    className="px-3 py-1.5 text-xs font-medium rounded-lg bg-gradient-to-r from-green-500 to-emerald-500 text-white shadow-sm hover:shadow-md hover:scale-105 active:scale-95 transition"
  >
    Settle
  </button>
</div>
        </div>
    ))
  )}
</div>

    </div>
  );
}