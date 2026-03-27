import { HomeScreen } from './screens/HomeScreen';
import { IntroScreen } from './screens/IntroScreen';
import { useState, useEffect } from "react";

export interface User {
  name: string;
  avatar: string;
  email: string;
}

export interface Group {
  id: string;
  name: string;
  members: string[];
  totalExpenses: number;

  balances: Record<string, number>;

  yourBalance: number; 

  color: string;
  icon: string;
}

export interface Expense {
  id: string;
  name: string;
  amount: number;
  paidBy: string;
  splitBetween: string[];
  date: string;
  category: string;
  groupName?: string;
  settled?: boolean;
}

export interface Friend {
  name: string;
}

export type Theme = 'light' | 'dark';
export type TransactionType = 'sent' | 'received' | 'debt';

export interface Transaction {
  id: string;
  type: TransactionType;
  amount: number;
}
function App() {
  const [openExpense, setOpenExpense] = useState(false);
  const [screen, setScreen] = useState("getStarted");
  const [groups, setGroups] = useState(() => {
  const saved = localStorage.getItem("groups");
  return saved ? JSON.parse(saved) : [];
});
useEffect(() => {
  localStorage.setItem("groups", JSON.stringify(groups));
}, [groups]);

  const [expenses, setExpenses] = useState(() => {
  const saved = localStorage.getItem("expenses");
  return saved ? JSON.parse(saved) : [];
});
useEffect(() => {
  localStorage.setItem("expenses", JSON.stringify(expenses));
}, [expenses]);
  const [user, setUser] = useState(() => {
  const saved = localStorage.getItem("user");
  return saved
    ? JSON.parse(saved)
    : { name: "", avatar: "💸", email: "" };
});
useEffect(() => {
  localStorage.setItem("user", JSON.stringify(user));
}, [user]);

  const dummyFriends: any[] = [];

  return (
  <>
    {screen === "getStarted" && (
      <IntroScreen
  onGetStarted={(name) => {
    setUser((prev: any) => ({ ...prev, name }));
    setScreen("home");
  }}
/>
    )}

    {screen !== "getStarted" && (
  <HomeScreen
    setScreen={setScreen}
    screen={screen}
    user={user}
    groups={groups}
    expenses={expenses}
    friends={dummyFriends}
    onSelectGroup={(id) => console.log(id)}
    setGroups={setGroups}
    setExpenses={setExpenses}

    openExpense={openExpense}
  setOpenExpense={setOpenExpense}
  />
)}
  </>
);
}

export default App;