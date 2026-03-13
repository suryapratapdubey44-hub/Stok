import { useEffect, useState } from 'react';
import api from '../services/api';

const Watchlist = () => {
  const [symbol, setSymbol] = useState('');
  const [items, setItems] = useState([]);

  const load = async () => {
    const { data } = await api.get('/watchlist');
    setItems(data);
  };

  useEffect(() => { load(); }, []);

  const add = async () => {
    await api.post('/watchlist/add', { stockSymbol: symbol });
    setSymbol('');
    load();
  };

  const remove = async (s) => {
    await api.delete(`/watchlist/remove/${s}`);
    load();
  };

  return (
    <div className="mx-auto max-w-4xl p-4">
      <h2 className="mb-4 text-2xl font-semibold">Watchlist</h2>
      <div className="mb-4 flex gap-2">
        <input value={symbol} onChange={(e) => setSymbol(e.target.value)} className="flex-1 rounded bg-slate-800 p-2" placeholder="AAPL" />
        <button className="rounded bg-emerald-500 px-4" onClick={add}>Add</button>
      </div>
      {items.map((item) => (
        <div key={item._id} className="mb-2 flex justify-between rounded bg-slate-900 p-2">
          <span>{item.stockSymbol}</span>
          <button onClick={() => remove(item.stockSymbol)} className="text-red-400">Remove</button>
        </div>
      ))}
    </div>
  );
};

export default Watchlist;
