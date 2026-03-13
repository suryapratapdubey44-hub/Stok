import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchPortfolio } from '../redux/slices/portfolioSlice';

const Portfolio = () => {
  const dispatch = useDispatch();
  const { holdings } = useSelector((s) => s.portfolio);
  useEffect(() => { dispatch(fetchPortfolio()); }, [dispatch]);

  return (
    <div className="mx-auto max-w-6xl p-4">
      <h2 className="mb-4 text-2xl font-semibold">Portfolio Holdings</h2>
      <div className="space-y-3">
        {holdings.map((h) => (
          <div key={h._id} className="flex justify-between rounded bg-slate-900 p-3">
            <span>{h.stockSymbol} ({h.quantity})</span>
            <span className={h.pnl >= 0 ? 'text-green-400' : 'text-red-400'}>${h.pnl.toFixed(2)}</span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Portfolio;
