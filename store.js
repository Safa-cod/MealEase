// All data lives here. To connect a backend, replace load/save with API calls.
import { useEffect, useState } from 'react';
const KEY = 'mealease2';
export const today = () => new Date().toLocaleDateString('en-CA');
export const uid = () => Math.random().toString(36).slice(2, 9);
export const tk = n => '৳' + n.toLocaleString('en-BD', { maximumFractionDigits: 2 });

function demo() {
  const d = today();
  const members = ['Rahim', 'Karim', 'Hasan'].map((name, i) => ({ id: 'm' + i, name, phone: '0170000000' + i, email: name.toLowerCase() + '@mealease.local', password: name.toLowerCase() + '123', joined: d.slice(0, 8) + '01' }));
  return {
    admin: { email: 'admin@mealease.local', password: 'admin123' },
    members,
    meals: { [d]: { m0: [1, 1, 1], m1: [0, 1, 1], m2: [1, 1, 0] } },
    food: [{ id: 'f1', name: 'Miniket rice', category: 'Rice', amount: 750, date: d, buyer: 'Rahim' }, { id: 'f2', name: 'Rui fish', category: 'Fish', amount: 450, date: d, buyer: 'Karim' }],
    utility: [{ id: 'u1', name: 'Electricity', amount: 900, date: d }],
    deposits: [{ id: 'd1', memberId: 'm0', amount: 1500, date: d, method: 'bKash' }, { id: 'd2', memberId: 'm1', amount: 1000, date: d, method: 'Cash' }, { id: 'd3', memberId: 'm2', amount: 500, date: d, method: 'Nagad' }],
  };
}

export function useStore() {
  const [data, setData] = useState(() => {
    try { return JSON.parse(localStorage.getItem(KEY)) || demo(); } catch { return demo(); }
  });
  useEffect(() => { try { localStorage.setItem(KEY, JSON.stringify(data)); } catch {} }, [data]);
  return [data, setData];
}

const sum = (a, f) => a.reduce((t, x) => t + f(x), 0);

export function summary(data, month) {
  const inMonth = x => x.date.startsWith(month);
  const days = Object.entries(data.meals).filter(([d]) => d.startsWith(month));
  const mealsOf = id => sum(days, ([, day]) => sum(day[id] || [], Number));
  const active = data.members.filter(m => m.joined.slice(0, 7) <= month);
  const food = sum(data.food.filter(inMonth), x => +x.amount);
  const utility = sum(data.utility.filter(inMonth), x => +x.amount);
  const totalMeals = sum(active, m => mealsOf(m.id));
  const rate = totalMeals ? food / totalMeals : 0;
  const share = active.length ? utility / active.length : 0;
  const rows = active.map(m => {
    const meals = mealsOf(m.id);
    const deposit = sum(data.deposits.filter(x => x.memberId === m.id && inMonth(x)), x => +x.amount);
    const cost = meals * rate + share;
    return { ...m, meals, mealCost: meals * rate, share, deposit, cost, balance: deposit - cost };
  });
  return { rows, food, utility, totalMeals, rate, deposits: sum(rows, r => r.deposit), dues: sum(rows, r => Math.max(0, -r.balance)) };
}
