import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchPortfolio } from '../redux/slices/portfolioSlice';
import PortfolioChart from '../charts/PortfolioChart';

const Dashboard = () => {
  const dispatch = useDispatch();
  const { holdings } = useSelector((s) => s.portfolio);
  useEffect(() => { dispatch(fetchPortfolio()); }, [dispatch]);

  const totalPnl = holdings.reduce((sum, h) => sum + h.pnl, 0);
  const totalValue = holdings.reduce((sum, h) => sum + h.currentValue, 0);

  return (
    <div className="mx-auto grid max-w-6xl gap-4 p-4 md:grid-cols-3">
      <div className="rounded bg-slate-900 p-4">Portfolio Value: ${totalValue.toFixed(2)}</div>
      <div className="rounded bg-slate-900 p-4">Total P/L: ${totalPnl.toFixed(2)}</div>
      <div className="rounded bg-slate-900 p-4">Holdings: {holdings.length}</div>
      <div className="col-span-full rounded bg-slate-900 p-4">
        <PortfolioChart points={holdings.map((h, i) => ({ date: `${i + 1}`, value: h.currentValue }))} />
      </div>
    </div>
  );
};

export default Dashboard;
