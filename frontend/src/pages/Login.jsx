import { useState } from 'react';
import { useDispatch } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { loginUser } from '../redux/slices/authSlice';

const Login = () => {
  const [form, setForm] = useState({ email: '', password: '' });
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const submit = async (e) => {
    e.preventDefault();
    await dispatch(loginUser(form)).unwrap();
    navigate('/dashboard');
  };

  return (
    <form onSubmit={submit} className="mx-auto mt-16 max-w-md space-y-4 rounded bg-slate-900 p-6">
      <h2 className="text-2xl font-semibold">Login</h2>
      <input className="w-full rounded bg-slate-800 p-2" placeholder="Email" onChange={(e) => setForm({ ...form, email: e.target.value })} />
      <input type="password" className="w-full rounded bg-slate-800 p-2" placeholder="Password" onChange={(e) => setForm({ ...form, password: e.target.value })} />
      <button className="w-full rounded bg-emerald-500 p-2">Sign In</button>
    </form>
  );
};

export default Login;
