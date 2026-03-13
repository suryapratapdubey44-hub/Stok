import { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchStocks } from '../redux/slices/stockSlice';
import StockCard from '../components/StockCard';
import TradeModal from '../components/TradeModal';

const Stocks = () => {
  const dispatch = useDispatch();
  const { list } = useSelector((s) => s.stocks);
  const [selected, setSelected] = useState(null);

  useEffect(() => { dispatch(fetchStocks()); }, [dispatch]);

  return (
    <div className="mx-auto max-w-6xl p-4">
      <h2 className="mb-4 text-2xl font-semibold">Market</h2>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {list.map((stock) => (
          <button key={stock._id} onClick={() => setSelected(stock.symbol)} className="text-left">
            <StockCard stock={stock} />
          </button>
        ))}
      </div>
      {selected && <TradeModal symbol={selected} onClose={() => setSelected(null)} onSuccess={() => dispatch(fetchStocks())} />}
    </div>
  );
};

export default Stocks;
