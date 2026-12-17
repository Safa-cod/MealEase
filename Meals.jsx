import { useState, useEffect } from 'react';
import { Minus, Plus } from 'lucide-react';

// Type any number (0.5, 2, 3...) or use the − / + buttons. Saves when you leave the box.
function Cell({ value, onChange }) {
  const [t, setT] = useState(String(value));
  useEffect(() => setT(String(value)), [value]);
  const commit = v => { const n = parseFloat(v); onChange(Number.isFinite(n) ? Math.round(Math.max(0, n) * 100) / 100 : 0); };
  return (
    <div className="flex items-center gap-1">
      <button type="button" aria-label="Less" className="field !p-1" onClick={() => commit(value - 0.5)}><Minus size={14} /></button>
      <input className="field w-14 text-center" inputMode="decimal" aria-label="Meals" value={t}
        onChange={e => setT(e.target.value)} onBlur={() => commit(t)} onKeyDown={e => e.key === 'Enter' && e.currentTarget.blur()} />
      <button type="button" aria-label="More" className="field !p-1" onClick={() => commit(value + 0.5)}><Plus size={14} /></button>
    </div>
  );
}

export default function Meals({ data, date, setDate, admin, user, rows, setMeal, markAll }) {
  const members = data.members.filter(m => (admin || m.id === user) && m.joined <= date);
  const get = id => data.meals[date]?.[id] || [0, 0, 0];
  const dayTotal = members.reduce((t, m) => t + get(m.id).reduce((a, b) => a + b, 0), 0);
  return (
    <section className="card space-y-3 overflow-x-auto">
      <div className="flex flex-wrap items-center gap-2">
        <input type="date" className="field" value={date} onChange={e => e.target.value && setDate(e.target.value)} />
        {admin && <button className="btn" onClick={() => confirm('Set everyone to 1 breakfast, 1 lunch, 1 dinner for this date?') && markAll()}>Mark all 1-1-1</button>}
      </div>
      <table>
        <thead><tr>{['Member', 'Breakfast', 'Lunch', 'Dinner', 'Day total', 'Month total'].map(h => <th key={h}>{h}</th>)}</tr></thead>
        <tbody>{members.map(m => {
          const a = get(m.id);
          return <tr key={m.id}><td>{m.name}</td>
            {a.map((v, i) => <td key={i}>{admin ? <Cell value={v} onChange={n => setMeal(m.id, i, n)} /> : v}</td>)}
            <td className="font-bold">{a[0] + a[1] + a[2]}</td><td>{rows.find(r => r.id === m.id)?.meals ?? 0}</td></tr>;
        })}</tbody>
        <tfoot><tr className="font-bold"><td>All members</td><td /><td /><td /><td>{dayTotal}</td><td /></tr></tfoot>
      </table>
      {!members.length && <p className="text-sm opacity-70">No members had joined by this date.</p>}
    </section>
  );
}
