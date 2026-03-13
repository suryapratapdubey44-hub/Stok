import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import api from '../services/api';

const StockDetails = () => {
  const { symbol } = useParams();
  const [stock, setStock] = useState(null);

  useEffect(() => {
    api.get(`/stocks/${symbol}`).then((res) => setStock(res.data));
  }, [symbol]);

  if (!stock) return <div className="p-4">Loading...</div>;

  return (
    <div className="mx-auto max-w-4xl p-4">
      <h2 className="text-2xl font-semibold">{stock.symbol} - {stock.companyName}</h2>
      <p className="mt-3">Current Price: ${stock.currentPrice}</p>
      <p>Change: {stock.changePercent}%</p>
    </div>
  );
};

export default StockDetails;
