import { useState } from 'react';
import { Pencil, Trash2 } from 'lucide-react';
import { today, uid } from './store';

// fields: [key, label, type, options]
export default function Crud({ title, fields, rows, admin, onSave, onDelete }) {
  const blank = Object.fromEntries(fields.map(([k, , t, o]) => [k, t === 'date' ? today() : t === 'select' ? o[0][0] : '']));
  const [form, setForm] = useState(blank);
  const show = (r, [k, , t, o]) => t === 'password' ? '••••••' : t === 'select' ? o.find(x => x[0] === r[k])?.[1] ?? r[k] : r[k];
  const submit = e => { e.preventDefault(); onSave({ ...form, id: form.id || uid() }); setForm(blank); };
  return (
    <section className="card space-y-3 overflow-x-auto">
      <h2 className="font-semibold">{title}</h2>
      {admin && <form onSubmit={submit} className="grid gap-2 sm:grid-cols-3">
        {fields.map(([k, label, t, o]) => {
          const p = { className: 'field', 'aria-label': label, value: form[k], onChange: e => setForm({ ...form, [k]: e.target.value }) };
          return t === 'select'
            ? <select key={k} {...p}>{o.map(([v, l]) => <option key={v} value={v}>{l}</option>)}</select>
            : <input key={k} {...p} required type={t} placeholder={label} min={t === 'number' ? 0 : undefined} step="any" />;
        })}
        <button className="btn">{form.id ? 'Save changes' : 'Add'}</button>
      </form>}
      <table>
        <thead><tr>{fields.map(f => <th key={f[0]}>{f[1]}</th>)}{admin && <th />}</tr></thead>
        <tbody>{rows.map(r => <tr key={r.id}>
          {fields.map(f => <td key={f[0]}>{show(r, f)}</td>)}
          {admin && <td className="flex gap-3">
            <button aria-label="Edit" onClick={() => setForm(r)}><Pencil size={16} /></button>
            <button aria-label="Delete" className="neg" onClick={() => confirm('Delete this record?') && onDelete(r.id)}><Trash2 size={16} /></button>
          </td>}
        </tr>)}</tbody>
      </table>
      {!rows.length && <p className="text-sm opacity-70">No records for this month yet.</p>}
    </section>
  );
}
