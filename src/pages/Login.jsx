import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Shield, Mail, User as UserIcon, ArrowRight } from 'lucide-react';
import axios from 'axios';
import API_URL from '../config';

const Login = () => {
    const navigate = useNavigate();
    const [email, setEmail] = useState('');
    const [name, setName] = useState('');

    const [role, setRole] = useState('user'); // For MVP testing only

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            // In a real app, UID comes from Firebase. Here we simulate it.
            const mockUid = 'user-' + Date.now();
            const payload = {
                uid: mockUid,
                name,
                email,
                role // Pass role for demonstration
            };

            // For the MVP, we are trusting the client to send the role. 
            // In production, this would be set by admin or strictly default to 'user' on backend.
            // effectively we need to modify the controller to accept role if we want to test it easily.
            // Or we can just rely on the backend default and update the backend if likely.
            // Let's stick to the backend default 'user' but since the USER asked for different dashboards,
            // I will modify the backend controller to accept 'role' for this MVP phase to make it easy to test.

            const res = await axios.post(`${API_URL}/users/login`, { ...payload, uid: email }); // Use email as UID for consistency in MVP re-logins

            localStorage.setItem('user', JSON.stringify(res.data.data));
            console.log('Logged in:', res.data.data);

            if (res.data.data.role === 'moderator' || res.data.data.role === 'admin') {
                navigate('/moderation');
            } else {
                navigate('/dashboard');
            }
        } catch (err) {
            console.error('Login failed', err);
            alert('Login failed. Server might be down.');
        }
    };

    return (
        <div className="max-w-md mx-auto py-12">
            <div className="text-center mb-12">
                <div className="mb-6 inline-block p-5 bg-cyan-500/10 rounded-3xl animate-pulse">
                    <Shield className="w-16 h-16 text-cyan-500" />
                </div>
                <h1 className="text-4xl font-black mb-2 italic tracking-tight">Citizen Portal</h1>
                <p className="text-slate-500 font-medium">Join the Mymensingh safety network.</p>
            </div>

            <form onSubmit={handleSubmit} className="glass-card p-10 space-y-6">
                <div className="space-y-4">
                    <div>
                        <label className="block text-xs font-black uppercase tracking-widest text-slate-500 mb-2">Display Name</label>
                        <div className="relative group">
                            <UserIcon className="absolute left-4 top-4 w-5 h-5 text-slate-500 group-focus-within:text-cyan-400 transition-colors" />
                            <input
                                type="text"
                                required
                                className="w-full pl-12 pr-4 py-4 bg-white/5 border border-white/10 rounded-2xl text-slate-100 outline-none focus:border-cyan-500/50 transition-all placeholder:text-slate-600"
                                placeholder="Ex. Prottoy Ahmed"
                                value={name}
                                onChange={e => setName(e.target.value)}
                            />
                        </div>
                    </div>

                    <div>
                        <label className="block text-xs font-black uppercase tracking-widest text-slate-500 mb-2">Email Address</label>
                        <div className="relative group">
                            <Mail className="absolute left-4 top-4 w-5 h-5 text-slate-500 group-focus-within:text-cyan-400 transition-colors" />
                            <input
                                type="email"
                                required
                                className="w-full pl-12 pr-4 py-4 bg-white/5 border border-white/10 rounded-2xl text-slate-100 outline-none focus:border-cyan-500/50 transition-all placeholder:text-slate-600"
                                placeholder="name@company.com"
                                value={email}
                                onChange={e => setEmail(e.target.value)}
                            />
                        </div>
                    </div>

                    <div>
                        <label className="block text-xs font-black uppercase tracking-widest text-slate-500 mb-2">Role (MVP Testing)</label>
                        <div className="relative group">
                            <Shield className="absolute left-4 top-4 w-5 h-5 text-slate-500 z-10" />
                            <select
                                value={role}
                                onChange={(e) => setRole(e.target.value)}
                                className="w-full pl-12 pr-4 py-4 bg-white/5 border border-white/10 rounded-2xl text-slate-100 outline-none focus:border-cyan-500/50 transition-all appearance-none cursor-pointer relative z-0"
                            >
                                <option value="user" className="bg-slate-900">Citizen</option>
                                <option value="moderator" className="bg-slate-900">Moderator</option>
                                <option value="admin" className="bg-slate-900">Admin</option>
                            </select>
                        </div>
                    </div>
                </div>

                <button
                    type="submit"
                    className="btn btn-primary w-full py-5 rounded-2xl text-lg flex items-center justify-center gap-2 shadow-2xl group mt-4 overflow-hidden relative"
                >
                    <span className="relative z-10 font-black tracking-wide">INITIALIZE ACCESS</span>
                    <ArrowRight className="w-5 h-5 relative z-10 group-hover:translate-x-2 transition-transform" />
                    <div className="absolute inset-0 bg-gradient-to-r from-cyan-600 to-blue-600 opacity-0 group-hover:opacity-100 transition-opacity" />
                </button>

                <div className="text-center pt-4">
                    <p className="text-xs text-slate-600 font-medium uppercase tracking-widest">
                        Secured by Community Verification
                    </p>
                </div>
            </form>
        </div>
    );
};

export default Login;
