import React from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { Shield, Home, PlusSquare, LayoutDashboard, User, LogOut } from 'lucide-react';

const Navbar = () => {
    return (
        <nav className="glass-card mb-12 px-8 py-5 flex flex-col md:flex-row items-center justify-between gap-6">
            <Link to="/" className="flex items-center gap-4 no-underline group shrink-0" style={{ textDecoration: 'none' }}>
                <div className="meta-icon-container bg-cyan-500/10 border-cyan-500/20 group-hover:bg-cyan-500/20">
                    <Shield className="w-6 h-6 text-cyan-400 glow-cyan animate-pulse-slow" />
                </div>
                <span className="text-2xl font-black bg-gradient-to-r from-white via-slate-100 to-slate-400 bg-clip-text text-transparent italic tracking-tighter">
                    CITIZEN_EYE
                </span>
            </Link>

            <NavLink
                to="/feed"
                className={({ isActive }) => `flex items-center gap-3 no-underline transition-all group ${isActive ? 'text-cyan-400' : 'text-slate-100/60 hover:text-white'}`}
                style={{ textDecoration: 'none' }}
            >
                {({ isActive }) => (
                    <>
                        <Home className={`w-5 h-5 group-hover:scale-110 transition-transform ${isActive ? 'glow-cyan' : ''}`} />
                        <span className="font-black text-[10px] uppercase tracking-[0.2em]">Feed</span>
                    </>
                )}
            </NavLink>

            <NavLink
                to="/report"
                className={({ isActive }) => `flex items-center gap-3 no-underline transition-all group ${isActive ? 'text-cyan-400' : 'text-slate-100/60 hover:text-white'}`}
                style={{ textDecoration: 'none' }}
            >
                {({ isActive }) => (
                    <>
                        <PlusSquare className={`w-5 h-5 group-hover:scale-110 transition-transform ${isActive ? 'glow-cyan' : ''}`} />
                        <span className="font-black text-[10px] uppercase tracking-[0.2em]">Report</span>
                    </>
                )}
            </NavLink>

            {(() => {
                const user = JSON.parse(localStorage.getItem('user'));
                if (user?.role === 'moderator') {
                    return (
                        <NavLink
                            to="/moderation"
                            className={({ isActive }) => `flex items-center gap-3 no-underline transition-all group ${isActive ? 'text-cyan-400' : 'text-slate-100/60 hover:text-white'}`}
                            style={{ textDecoration: 'none' }}
                        >
                            {({ isActive }) => (
                                <>
                                    <LayoutDashboard className={`w-5 h-5 group-hover:scale-110 transition-transform ${isActive ? 'glow-cyan' : ''}`} />
                                    <span className="font-black text-[10px] uppercase tracking-[0.2em]">Mod View</span>
                                </>
                            )}
                        </NavLink>
                    );
                } else if (user) {
                    return (
                        <NavLink
                            to="/dashboard"
                            className={({ isActive }) => `flex items-center gap-3 no-underline transition-all group ${isActive ? 'text-cyan-400' : 'text-slate-100/60 hover:text-white'}`}
                            style={{ textDecoration: 'none' }}
                        >
                            {({ isActive }) => (
                                <>
                                    <LayoutDashboard className={`w-5 h-5 group-hover:scale-110 transition-transform ${isActive ? 'glow-cyan' : ''}`} />
                                    <span className="font-black text-[10px] uppercase tracking-[0.2em]">My Dash</span>
                                </>
                            )}
                        </NavLink>
                    );
                }
                return null;
            })()}

            {(() => {
                const user = JSON.parse(localStorage.getItem('user'));
                const navigate = useNavigate();

                const handleLogout = () => {
                    localStorage.removeItem('user');
                    navigate('/login');
                };

                return user ? (
                    <div className="flex items-center gap-3 ml-4">
                        <span className="text-xs font-bold text-slate-400 hidden md:block">{user.name}</span>
                        <button
                            onClick={handleLogout}
                            className="bg-white/5 hover:bg-red-500/20 text-slate-400 hover:text-red-400 p-2 rounded-lg transition-colors"
                            title="Logout"
                        >
                            <LogOut className="w-4 h-4" />
                        </button>
                    </div>
                ) : (
                    <Link
                        to="/login"
                        className="btn btn-primary flex items-center gap-2 no-underline ml-0 md:ml-4 px-6 py-3 rounded-2xl shadow-[0_4px_20px_rgba(6,182,212,0.3)] hover:shadow-[0_4px_30px_rgba(6,182,212,0.5)] transition-all shrink-0"
                        style={{ textDecoration: 'none' }}
                    >
                        <User className="w-4 h-4 text-white" />
                        <span className="font-black text-[10px] uppercase tracking-widest text-white">Access</span>
                    </Link>
                );
            })()}
        </nav>
    );
};

export default Navbar;
