import { useState } from 'react';
import api from '../services/api';

const TradeModal = ({ symbol, type = 'buy', onClose, onSuccess }) => {
  const [quantity, setQuantity] = useState(1);

  const submit = async () => {
    await api.post(`/trade/${type}`, { stockSymbol: symbol, quantity: Number(quantity) });
    onSuccess();
    onClose();
  };

  return (
    <div className="fixed inset-0 flex items-center justify-center bg-black/70 p-4">
      <div className="w-full max-w-sm rounded-xl bg-slate-900 p-5">
        <h3 className="mb-4 text-lg font-semibold uppercase">{type} {symbol}</h3>
        <input type="number" min="1" className="w-full rounded bg-slate-800 p-2" value={quantity} onChange={(e) => setQuantity(e.target.value)} />
        <div className="mt-4 flex gap-3">
          <button className="rounded bg-emerald-500 px-4 py-2" onClick={submit}>Confirm</button>
          <button className="rounded bg-slate-700 px-4 py-2" onClick={onClose}>Cancel</button>
        </div>
      </div>
    </div>
  );
};

export default TradeModal;
