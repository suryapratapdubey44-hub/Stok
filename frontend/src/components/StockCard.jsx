const StockCard = ({ stock }) => (
  <div className="rounded-lg border border-slate-800 bg-slate-900 p-4">
    <h3 className="text-lg font-semibold">{stock.symbol}</h3>
    <p className="text-sm text-slate-400">{stock.companyName}</p>
    <p className="mt-2 text-emerald-400">${stock.currentPrice?.toFixed?.(2) || stock.currentPrice}</p>
    <p className={`${stock.changePercent >= 0 ? 'text-green-400' : 'text-red-400'}`}>{stock.changePercent}%</p>
  </div>
);

export default StockCard;
