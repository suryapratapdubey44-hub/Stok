import { Link } from 'react-router-dom';

const Landing = () => (
  <div className="mx-auto max-w-4xl px-4 py-20 text-center">
    <h1 className="text-4xl font-bold">SB Stocks Paper Trading Simulator</h1>
    <p className="mt-4 text-slate-300">Practice US stock trading with $100,000 virtual cash using real market data.</p>
    <div className="mt-8 flex justify-center gap-4">
      <Link className="rounded bg-emerald-500 px-5 py-2" to="/register">Get Started</Link>
      <Link className="rounded bg-slate-700 px-5 py-2" to="/login">Login</Link>
    </div>
  </div>
);

export default Landing;
