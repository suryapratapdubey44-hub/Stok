import { useState } from 'react';
import { useDispatch } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { registerUser } from '../redux/slices/authSlice';

const Register = () => {
  const [form, setForm] = useState({ name: '', email: '', password: '' });
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const submit = async (e) => {
    e.preventDefault();
    await dispatch(registerUser(form)).unwrap();
    navigate('/dashboard');
  };

  return (
    <form onSubmit={submit} className="mx-auto mt-16 max-w-md space-y-4 rounded bg-slate-900 p-6">
      <h2 className="text-2xl font-semibold">Register</h2>
      <input className="w-full rounded bg-slate-800 p-2" placeholder="Name" onChange={(e) => setForm({ ...form, name: e.target.value })} />
      <input className="w-full rounded bg-slate-800 p-2" placeholder="Email" onChange={(e) => setForm({ ...form, email: e.target.value })} />
      <input type="password" className="w-full rounded bg-slate-800 p-2" placeholder="Password" onChange={(e) => setForm({ ...form, password: e.target.value })} />
      <button className="w-full rounded bg-emerald-500 p-2">Create Account</button>
    </form>
  );
};

export default Register;
