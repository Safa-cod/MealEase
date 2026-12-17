import { useState } from 'react';
import { LayoutDashboard, Users, Utensils, ShoppingBasket, Zap, Wallet, Scale, Moon, LogOut } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';
import { useStore, summary, today, tk } from './store';
import Crud from './Crud';
import Meals from './Meals';

const pages = [['Dashboard', LayoutDashboard], ['Members', Users], ['Meals', Utensils], ['Bazar', ShoppingBasket], ['Utilities', Zap], ['Deposits', Wallet], ['Balances', Scale]];
const list = a => a.map(x => [x, x]);

export default function App() {
  const [data, setData] = useStore();
  const [user, setUser] = useState(null); // 'admin' or a member id
  const [page, setPage] = useState('Dashboard');
  const [month, setMonth] = useState(today().slice(0, 7));
  const [date, setDate] = useState(today());
  const [dark, setDark] = useState(false);
  const [login, setLogin] = useState({ email: '', password: '', error: '' });
  const signIn = e => {
    e.preventDefault();
    const em = login.email.trim().toLowerCase();
    if (em === data.admin.email.toLowerCase() && login.password === data.admin.password) return setUser('admin');
    const m = data.members.find(m => m.email.toLowerCase() === em && m.password === login.password);
    m ? setUser(m.id) : setLogin({ ...login, error: 'Wrong email or password.' });
  };
  const admin = user === 'admin';
  const s = summary(data, month);
  const mine = admin ? s.rows : s.rows.filter(r => r.id === user);

  const taken = it => it.email.toLowerCase() === data.admin.email.toLowerCase() || data.members.some(m => m.id !== it.id && m.email.toLowerCase() === it.email.toLowerCase());
  if (!user) return (
    <main className="min-h-screen grid place-items-center p-4">
      <form onSubmit={signIn} className="card w-full max-w-sm space-y-3">
        <h1 className="text-3xl font-bold pos text-center">MealEase</h1>
        <p className="text-center">Log in with your own email and password.</p>
        <input className="field w-full" type="email" required placeholder="Email" autoComplete="username" value={login.email} onChange={e => setLogin({ ...login, email: e.target.value, error: '' })} />
        <input className="field w-full" type="password" required placeholder="Password" autoComplete="current-password" value={login.password} onChange={e => setLogin({ ...login, password: e.target.value, error: '' })} />
        {login.error && <p className="neg text-sm" role="alert">{login.error}</p>}
        <button className="btn w-full">Log in</button>
        <p className="text-xs opacity-70 text-center">Demo: admin@mealease.local / admin123, rahim@mealease.local / rahim123</p>
      </form>
    </main>
  );

  const save = key => item => (key === 'members' && taken(item)) ? alert('This email is already used.') : setData(d => ({ ...d, [key]: d[key].some(x => x.id === item.id) ? d[key].map(x => x.id === item.id ? item : x) : [...d[key], item] }));
  const remove = key => id => setData(d => ({ ...d, [key]: d[key].filter(x => x.id !== id) }));
  const crud = (title, key, fields, rows) => <Crud key={key} title={title} admin={admin} fields={fields} rows={rows} onSave={save(key)} onDelete={remove(key)} />;
  const monthly = key => data[key].filter(x => x.date.startsWith(month));
  const names = data.members.map(m => [m.id, m.name]);

  const setMeal = (id, i, v) => setData(d => {
    const day = { ...d.meals[date] };
    const arr = [...(day[id] || [0, 0, 0])];
    arr[i] = v;
    day[id] = arr;
    return { ...d, meals: { ...d.meals, [date]: day } }; // one record per member per date
  });

  const markAll = () => setData(d => ({ ...d, meals: { ...d.meals, [date]: Object.fromEntries(d.members.filter(m => m.joined <= date).map(m => [m.id, [1, 1, 1]])) } }));

  const stats = [['Total members', s.rows.length], ["Today's meals", Object.values(data.meals[today()] || {}).flat().reduce((a, b) => a + b, 0)], ['Month meals', s.totalMeals], ['Meal rate', tk(s.rate)], ['Food cost', tk(s.food)], ['Utility cost', tk(s.utility)], ['Combined cost', tk(s.food + s.utility)], ['Total deposits', tk(s.deposits)], ['Outstanding dues', tk(s.dues)]];

  const views = {
    Dashboard: <>
      <div className="grid grid-cols-2 lg:grid-cols-3 gap-3">{stats.map(([l, v]) => <div key={l} className="card"><p className="text-sm opacity-70">{l}</p><p className="text-2xl font-bold">{v}</p></div>)}</div>
      <div className="card h-64"><ResponsiveContainer><BarChart data={[{ name: 'Food', taka: s.food }, { name: 'Utility', taka: s.utility }]}><XAxis dataKey="name" /><YAxis /><Tooltip /><Bar dataKey="taka" fill="#F4A261" radius={8} /></BarChart></ResponsiveContainer></div>
      {crud('This month’s bazar', 'food', [['date', 'Date', 'date'], ['name', 'Item', 'text'], ['amount', 'Amount', 'number']], monthly('food').slice(-5))}
    </>,
    Members: crud('Members', 'members', [['name', 'Name', 'text'], ['phone', 'Phone', 'tel'], ['email', 'Login email', 'email'], ['password', 'Password', 'password'], ['joined', 'Joining date', 'date']], admin ? data.members : data.members.filter(m => m.id === user)),
    Meals: <Meals data={data} date={date} setDate={setDate} admin={admin} user={user} rows={s.rows} setMeal={setMeal} markAll={markAll} />,
    Bazar: crud('Bazar & food expenses', 'food', [['date', 'Date', 'date'], ['name', 'Item', 'text'], ['category', 'Category', 'select', list(['Rice', 'Vegetables', 'Fish', 'Meat', 'Oil and spices', 'Other groceries'])], ['amount', 'Amount', 'number'], ['buyer', 'Bought by', 'text']], monthly('food')),
    Utilities: crud('Utility bills', 'utility', [['date', 'Date', 'date'], ['name', 'Bill', 'text'], ['amount', 'Amount', 'number']], monthly('utility')),
    Deposits: crud('Deposits', 'deposits', [['date', 'Date', 'date'], ['memberId', 'Member', 'select', names], ['amount', 'Amount', 'number'], ['method', 'Method', 'select', list(['Cash', 'bKash', 'Nagad', 'Rocket', 'Bank'])]], monthly('deposits').filter(x => admin || x.memberId === user)),
    Balances: <section className="card overflow-x-auto"><table>
      <thead><tr>{['Member', 'Meals', 'Meal cost', 'Utility', 'Payable', 'Deposit', 'Balance'].map(h => <th key={h}>{h}</th>)}</tr></thead>
      <tbody>{mine.map(r => <tr key={r.id}><td>{r.name}</td><td>{r.meals}</td><td>{tk(r.mealCost)}</td><td>{tk(r.share)}</td><td>{tk(r.cost)}</td><td>{tk(r.deposit)}</td>
        <td className={r.balance > 0.005 ? 'pos' : r.balance < -0.005 ? 'neg' : ''}>{Math.abs(r.balance) < 0.005 ? 'Settled' : (r.balance > 0 ? 'Extra ' : 'Due ') + tk(Math.abs(r.balance))}</td></tr>)}</tbody>
    </table></section>,
  };

  return (
    <div className={dark ? 'dark' : ''}>
      <div className="min-h-screen md:flex" style={{ background: 'var(--bg)', color: 'var(--text)' }}>
        <nav className="card !rounded-none flex md:flex-col gap-1 overflow-x-auto md:w-52">
          <b className="pos text-xl px-3 py-2">MealEase</b>
          {pages.map(([p, Icon]) => <button key={p} className={'nav ' + (page === p ? 'on' : '')} onClick={() => setPage(p)}><Icon size={18} />{p}</button>)}
          <button className="nav" onClick={() => setDark(!dark)}><Moon size={18} />Theme</button>
          <button className="nav" onClick={() => { setUser(null); setLogin({ email: '', password: '', error: '' }); setPage('Dashboard'); }}><LogOut size={18} />Log out</button>
        </nav>
        <main className="flex-1 min-w-0 p-4 space-y-4">
          <header className="flex justify-between items-center gap-2"><h1 className="text-2xl font-bold">{page}</h1><input type="month" className="field" value={month} onChange={e => e.target.value && setMonth(e.target.value)} /></header>
          {views[page]}
        </main>
      </div>
    </div>
  );
}
