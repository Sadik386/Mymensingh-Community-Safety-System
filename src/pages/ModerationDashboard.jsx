import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Shield, CheckCircle, XCircle, MapPin, AlertTriangle } from 'lucide-react';

const API_BASE_URL = import.meta.env.VITE_API_URL;

const ModerationDashboard = () => {
    const [reports, setReports] = useState([]);
    const [loading, setLoading] = useState(true);
    const [filter, setFilter] = useState('unverified');

    useEffect(() => {
        fetchReports();
    }, [filter]);

    const fetchReports = async () => {
        setLoading(true);
        try {
            const response = await axios.get(`${API_BASE_URL}/reports?status=${filter}`);
            setReports(response.data.data);
        } catch (error) {
            console.error('Error fetching reports:', error);
        } finally {
            setLoading(false);
        }
    };

    const handleUpdateStatus = async (reportId, newStatus) => {
        try {
            await axios.patch(`${API_BASE_URL}/reports/${reportId}/status`, { status: newStatus });
            setReports(reports.filter(r => r._id !== reportId));
        } catch (error) {
            console.error('Error updating status:', error);
        }
    };

    return (
        <div className="max-w-6xl mx-auto py-8">
            <header className="flex flex-col md:flex-row justify-between items-center mb-10 gap-6">
                <div className="flex items-center gap-4">
                    <div className="p-3 bg-cyan-500/10 rounded-2xl">
                        <Shield className="w-8 h-8 text-cyan-500" />
                    </div>
                    <h1 className="text-3xl font-black bg-gradient-to-r from-white to-slate-400 bg-clip-text text-transparent italic tracking-tight">
                        Moderation Command
                    </h1>
                </div>
                <div className="flex gap-2 bg-white/5 p-1.5 rounded-xl border border-white/10">
                    {['unverified', 'verified', 'rejected'].map(status => (
                        <button
                            key={status}
                            onClick={() => setFilter(status)}
                            className={`px-4 py-2 rounded-lg text-xs font-black uppercase tracking-widest transition-all ${filter === status
                                    ? 'bg-cyan-500 text-slate-900 shadow-lg'
                                    : 'text-slate-400 hover:text-white hover:bg-white/5'
                                }`}
                        >
                            {status}
                        </button>
                    ))}
                </div>
            </header>

            {loading ? (
                <div className="flex justify-center p-20">
                    <div className="animate-spin rounded-full h-10 w-10 border-b-2 border-cyan-500"></div>
                </div>
            ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {reports.length === 0 ? (
                        <div className="col-span-full glass-card p-16 text-center">
                            <CheckCircle className="w-16 h-16 text-emerald-500/20 mx-auto mb-4" />
                            <p className="text-slate-500 font-medium text-lg">No {filter} reports pending review.</p>
                        </div>
                    ) : (
                        reports.map(report => (
                            <div key={report._id} className="glass-card flex flex-col h-full group">
                                <div className="flex justify-between items-start mb-4">
                                    <div className={`px-3 py-1 rounded-lg text-[10px] font-black uppercase tracking-widest border ${report.severity === 3 ? 'bg-red-500/10 text-red-400 border-red-500/20' :
                                            report.severity === 2 ? 'bg-orange-500/10 text-orange-400 border-orange-500/20' :
                                                'bg-cyan-500/10 text-cyan-400 border-cyan-500/20'
                                        }`}>
                                        Level {report.severity}
                                    </div>
                                    <span className="text-xs text-slate-500 font-mono">
                                        {new Date(report.createdAt).toLocaleDateString()}
                                    </span>
                                </div>

                                <h3 className="text-xl font-bold text-slate-100 mb-2 capitalize italic">
                                    {report.type}
                                </h3>

                                <p className="text-slate-400 text-sm leading-relaxed mb-6 flex-grow">
                                    {report.description}
                                </p>

                                <div className="flex items-center gap-2 text-xs text-slate-500 font-black uppercase tracking-widest mb-6 p-3 bg-white/5 rounded-xl">
                                    <MapPin className="w-4 h-4 text-cyan-500" />
                                    {report.location?.name || 'Unknown Location'}
                                </div>

                                {filter === 'unverified' && (
                                    <div className="flex gap-3 mt-auto pt-4 border-t border-white/5">
                                        <button
                                            className="flex-1 btn btn-success flex items-center justify-center gap-2 py-3"
                                            onClick={() => handleUpdateStatus(report._id, 'verified')}
                                        >
                                            <CheckCircle className="w-4 h-4" /> Verify
                                        </button>
                                        <button
                                            className="flex-1 btn btn-danger flex items-center justify-center gap-2 py-3"
                                            onClick={() => handleUpdateStatus(report._id, 'rejected')}
                                        >
                                            <XCircle className="w-4 h-4" /> Reject
                                        </button>
                                    </div>
                                )}
                            </div>
                        ))
                    )}
                </div>
            )}
        </div>
    );
};

export default ModerationDashboard;
