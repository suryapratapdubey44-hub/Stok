import { useEffect, useState } from 'react';
import api from '../services/api';

const AdminPanel = () => {
  const [stats, setStats] = useState(null);

  useEffect(() => {
    api.get('/admin/stats').then((res) => setStats(res.data)).catch(() => setStats(null));
  }, []);

  if (!stats) return <div className="p-4">Admin data unavailable.</div>;

  return (
    <div className="mx-auto grid max-w-4xl gap-4 p-4 md:grid-cols-3">
      <div className="rounded bg-slate-900 p-4">Users: {stats.userCount}</div>
      <div className="rounded bg-slate-900 p-4">Trades: {stats.totalTrades}</div>
      <div className="rounded bg-slate-900 p-4">Stocks: {stats.stockCount}</div>
    </div>
  );
};

export default AdminPanel;
