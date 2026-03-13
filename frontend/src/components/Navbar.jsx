import { Link } from 'react-router-dom';

const Navbar = () => (
  <nav className="border-b border-slate-800 bg-slate-900">
    <div className="mx-auto flex max-w-6xl items-center justify-between p-4">
      <Link to="/" className="text-xl font-bold text-emerald-400">SB Stocks</Link>
      <div className="flex gap-4 text-sm">
        <Link to="/dashboard">Dashboard</Link>
        <Link to="/stocks">Stocks</Link>
        <Link to="/portfolio">Portfolio</Link>
        <Link to="/watchlist">Watchlist</Link>
        <Link to="/admin">Admin</Link>
      </div>
    </div>
  </nav>
);

export default Navbar;
