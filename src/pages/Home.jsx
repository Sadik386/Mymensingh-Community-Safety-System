import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';
import { Clock, MapPin, TrendingUp, AlertCircle, ShieldAlert, Zap } from 'lucide-react';

const Home = () => {
    const [reports, setReports] = useState([]);
    const [locations, setLocations] = useState([]);
    const [loading, setLoading] = useState(true);
    const [user, setUser] = useState(null);

    useEffect(() => {
        const storedUser = JSON.parse(localStorage.getItem('user'));
        if (storedUser) setUser(storedUser);
    }, []);

    useEffect(() => {
        const fetchData = async () => {
            try {
                const [reportsRes, locationsRes] = await Promise.all([
                    axios.get(`${import.meta.env.VITE_API_URL}/reports`),
                    axios.get(`${import.meta.env.VITE_API_URL}/locations`)
                ]);
                setReports(reportsRes.data.data);
                setLocations(locationsRes.data.data);
            } catch (err) {
                console.error('Error fetching data:', err);
            } finally {
                setLoading(false);
            }
        };
        fetchData();
    }, []);

    const handleDelete = async (id) => {
        if (!window.confirm('Are you sure you want to delete this report?')) return;
        try {
            await axios.delete(`${import.meta.env.VITE_API_URL}/reports/${id}`);
            setReports(reports.filter(r => r._id !== id));
        } catch (err) {
            console.error('Error deleting report:', err);
            alert('Failed to delete report');
        }
    };

    if (loading) {
        return (
            <div className="flex flex-col items-center justify-center p-20 glass-card">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-cyan-500 mb-4 shadow-[0_0_15px_rgba(6,182,212,0.4)]"></div>
                <p className="text-slate-400 font-black uppercase tracking-widest text-[10px]">Synchronizing Community Data...</p>
            </div>
        );
    }

    return (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
            {/* Feed Column */}
            <div className="lg:col-span-2 space-y-8">
                <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center gap-4">
                        <div className="meta-icon-container bg-cyan-500/10 border-cyan-500/20">
                            <Clock className="w-5 h-5 text-cyan-400 glow-cyan animate-pulse-slow" />
                        </div>
                        <h2 className="text-3xl font-black m-0 italic tracking-tighter uppercase underline decoration-cyan-500/30 underline-offset-8">Live Feed</h2>
                    </div>
                    {user && user.role === 'admin' && (
                        <span className="px-3 py-1.5 rounded-lg bg-red-500/10 border border-red-500/30 text-[10px] font-black uppercase tracking-widest text-red-400">
                            Admin Mode
                        </span>
                    )}
                </div>

                {reports.length === 0 ? (
                    <div className="glass-card p-16 text-center border-dashed border-white/10 group">
                        <div className="meta-icon-container mx-auto mb-6 w-16 h-16 bg-white/5 border-white/10 group-hover:border-cyan-500/30 transition-all">
                            <ShieldAlert className="w-8 h-8 text-slate-600 group-hover:text-cyan-500 transition-colors" />
                        </div>
                        <p className="text-xl font-black text-slate-500 tracking-tight italic uppercase">All clear in the zone.</p>
                    </div>
                ) : (
                    reports.map(report => (
                        <div key={report._id} className="glass-card group relative overflow-hidden">
                            <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-30 transition-opacity">
                                <Zap className="w-12 h-12 text-white" />
                            </div>
                            <div className="flex items-start justify-between mb-6">
                                <div className="flex flex-col gap-3">
                                    <span className={`inline-flex items-center gap-2 px-3 py-1 rounded-lg text-[10px] font-black uppercase tracking-widest w-fit border ${report.severity === 3 ? 'bg-red-500/10 text-red-400 border-red-500/30 glow-red' :
                                        report.severity === 2 ? 'bg-orange-500/10 text-orange-400 border-orange-500/30 glow-orange' :
                                            'bg-cyan-500/10 text-cyan-400 border-cyan-500/30 glow-cyan'
                                        }`}>
                                        <div className={`w-1.5 h-1.5 rounded-full ${report.severity === 3 ? 'bg-red-400' :
                                            report.severity === 2 ? 'bg-orange-400' :
                                                'bg-cyan-400'
                                            }`} />
                                        {report.type}
                                    </span>
                                    <h3 className="text-2xl font-black m-0 text-slate-100 group-hover:text-cyan-400 transition-colors tracking-tight italic">
                                        {report.location?.name || 'Unknown Zone'}
                                    </h3>
                                </div>
                                <div className="flex flex-col items-end gap-1">
                                    <span className="text-[10px] text-slate-500 font-black uppercase tracking-widest">
                                        {new Date(report.createdAt).toLocaleDateString(undefined, { month: 'short', day: 'numeric' })}
                                    </span>
                                    <span className="text-[10px] text-slate-600 font-mono">
                                        {new Date(report.createdAt).toLocaleTimeString(undefined, { hour: '2-digit', minute: '2-digit' })}
                                    </span>
                                </div>
                            </div>

                            <p className="text-slate-400 leading-relaxed text-sm mb-8 font-medium">
                                {report.description}
                            </p>

                            <div className="flex items-center justify-between pt-6 border-t border-white/5 relative z-10">
                                <div className="flex items-center gap-6 text-[10px] font-black uppercase tracking-widest text-slate-500">
                                    <span className="flex items-center gap-2 group-hover:text-slate-300 transition-colors">
                                        <MapPin className="w-3.5 h-3.5 text-slate-500 group-hover:text-cyan-500 transition-colors" />
                                        {report.location?.type || 'N/A'}
                                    </span>
                                    <span className="opacity-20">/</span>
                                    <span className="group-hover:text-slate-300 transition-colors">
                                        {report.isAnonymous ? 'ANON_LOG' : 'VERIFIED_USER'}
                                    </span>
                                </div>
                                <div className="flex items-center gap-4">
                                    <button className="flex items-center gap-2 text-[10px] font-black uppercase tracking-widest text-cyan-400/60 hover:text-cyan-400 transition-all hover:gap-3">
                                        Analyze Details
                                    </button>
                                    {user && user.role === 'admin' && (
                                        <button
                                            onClick={(e) => { e.stopPropagation(); handleDelete(report._id); }}
                                            className="px-3 py-1.5 rounded-lg bg-red-500/10 border border-red-500/30 text-[10px] font-black uppercase tracking-widest text-red-400 hover:bg-red-500/20 hover:text-red-300 transition-all"
                                        >
                                            Delete
                                        </button>
                                    )}
                                </div>
                            </div>
                        </div>
                    ))
                )}
            </div>

            {/* Signals Column */}
            <div className="space-y-10">
                <div className="flex items-center gap-4 mb-4">
                    <div className="meta-icon-container bg-orange-500/10 border-orange-500/20">
                        <TrendingUp className="w-5 h-5 text-orange-400 glow-orange" />
                    </div>
                    <h2 className="text-3xl font-black m-0 italic tracking-tighter uppercase underline decoration-orange-500/30 underline-offset-8">Area Scan</h2>
                </div>

                <div className="space-y-4">
                    {locations.map(loc => (
                        <Link to={`/locations/${loc._id}`} key={loc._id} className="glass-card hover:bg-white/5 p-5 flex items-center justify-between group transition-all cursor-pointer block">
                            <div className="flex items-center gap-4">
                                <div className={`w-1 h-8 rounded-full ${loc.safetyStatus === 'danger' ? 'bg-red-500 glow-red' :
                                    loc.safetyStatus === 'caution' ? 'bg-orange-500 glow-orange' :
                                        'bg-green-500'
                                    }`} />
                                <div>
                                    <h4 className="font-black text-slate-200 m-0 text-sm italic tracking-tight uppercase group-hover:text-white transition-colors">{loc.name}</h4>
                                    <p className="text-[10px] font-black tracking-[0.2em] text-slate-500 mt-0.5 uppercase opacity-60">{loc.type}</p>
                                </div>
                            </div>
                            <div className="flex flex-col items-end gap-1">
                                <div className={`flex items-center gap-2 px-3 py-1 rounded-lg text-[9px] font-black uppercase tracking-widest border transition-all ${loc.safetyStatus === 'danger' ? 'bg-red-500/10 text-red-500 border-red-500/20' :
                                    loc.safetyStatus === 'caution' ? 'bg-orange-500/10 text-orange-500 border-orange-500/20' :
                                        'bg-green-500/10 text-green-500 border-green-500/20'
                                    }`}>
                                    <div className={`w-1.5 h-1.5 rounded-full ${loc.safetyStatus === 'danger' ? 'bg-red-500 animate-pulse' :
                                        loc.safetyStatus === 'caution' ? 'bg-orange-500 animate-pulse' :
                                            'bg-green-500'
                                        }`} />
                                    {loc.safetyStatus}
                                </div>
                            </div>
                        </Link>
                    ))}
                </div>

                <div className="glass-card bg-cyan-500/5 border-cyan-500/20 p-6 relative overflow-hidden">
                    <div className="absolute -bottom-2 -right-2 opacity-5">
                        <Zap className="w-20 h-20 text-cyan-500" />
                    </div>
                    <div className="flex items-center gap-3 mb-4">
                        <div className="meta-icon-container w-8 h-8 rounded-lg bg-cyan-500/10 border-cyan-500/10">
                            <AlertCircle className="w-4 h-4 text-cyan-500" />
                        </div>
                        <h3 className="text-xs font-black m-0 text-cyan-100 uppercase tracking-widest">Protocol Signal</h3>
                    </div>
                    <p className="text-[11px] text-slate-400 leading-relaxed italic font-medium">
                        Active monitoring enabled. Signal indices refresh every <span className="text-cyan-400 font-black">2.4s</span> based on community proximity logs.
                    </p>
                </div>
            </div>
        </div>
    );
};

export default Home;
