import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import axios from 'axios';
import { MapPin, AlertTriangle, Shield, ChevronLeft, Clock, Zap } from 'lucide-react';
import API_URL from '../config';

const LocationPage = () => {
    const { id } = useParams();
    const [location, setLocation] = useState(null);
    const [reports, setReports] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchData = async () => {
            try {
                const [locationRes, reportsRes] = await Promise.all([
                    axios.get(`${API_URL}/locations/${id}`),
                    axios.get(`${API_URL}/reports?area=${id}`)
                ]);
                setLocation(locationRes.data.data);
                setReports(reportsRes.data.data);
            } catch (err) {
                console.error('Error fetching location data:', err);
            } finally {
                setLoading(false);
            }
        };
        fetchData();
    }, [id]);

    const getSafetyColor = (status) => {
        switch (status) {
            case 'danger': return 'red';
            case 'caution': return 'orange';
            default: return 'green';
        }
    };

    const getSafetyIcon = (status) => {
        switch (status) {
            case 'danger': return <AlertTriangle className="w-6 h-6" />;
            case 'caution': return <AlertTriangle className="w-6 h-6" />;
            default: return <Shield className="w-6 h-6" />;
        }
    };

    if (loading) {
        return (
            <div className="flex flex-col items-center justify-center p-20 glass-card">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-cyan-500 mb-4 shadow-[0_0_15px_rgba(6,182,212,0.4)]"></div>
                <p className="text-slate-400 font-black uppercase tracking-widest text-[10px]">Loading Location Data...</p>
            </div>
        );
    }

    if (!location) {
        return (
            <div className="glass-card p-12 text-center">
                <AlertTriangle className="w-16 h-16 text-orange-500 mx-auto mb-6" />
                <h2 className="text-2xl font-black text-slate-200 uppercase italic">Location Not Found</h2>
                <Link to="/feed" className="btn btn-primary mt-6">
                    <ChevronLeft className="w-4 h-4 mr-2" /> Back to Feed
                </Link>
            </div>
        );
    }

    const safetyColor = getSafetyColor(location.safetyStatus);

    return (
        <div className="space-y-8 py-8">
            {/* Back Button */}
            <Link to="/feed" className="inline-flex items-center gap-2 text-slate-400 hover:text-cyan-400 transition-colors text-sm font-bold uppercase tracking-wider">
                <ChevronLeft className="w-4 h-4" /> Back to Feed
            </Link>

            {/* Location Header */}
            <div className="glass-card relative overflow-hidden">
                <div className="absolute top-0 right-0 p-6 opacity-10">
                    <MapPin className="w-24 h-24 text-white" />
                </div>

                <div className="flex items-start gap-6">
                    <div className={`p-4 rounded-2xl bg-${safetyColor}-500/10 border border-${safetyColor}-500/30`}>
                        <span className={`text-${safetyColor}-400`}>
                            {getSafetyIcon(location.safetyStatus)}
                        </span>
                    </div>

                    <div className="flex-1">
                        <div className="flex items-center gap-3 mb-2">
                            <span className="text-[10px] font-black uppercase tracking-widest text-slate-500 bg-white/5 px-3 py-1 rounded-lg">
                                {location.type}
                            </span>
                            <span className={`text-[10px] font-black uppercase tracking-widest px-3 py-1 rounded-lg border
                                ${location.safetyStatus === 'danger' ? 'bg-red-500/10 text-red-400 border-red-500/30' :
                                    location.safetyStatus === 'caution' ? 'bg-orange-500/10 text-orange-400 border-orange-500/30' :
                                        'bg-green-500/10 text-green-400 border-green-500/30'}`}>
                                {location.safetyStatus}
                            </span>
                        </div>
                        <h1 className="text-4xl font-black tracking-tight italic uppercase m-0">{location.name}</h1>
                        {location.description && (
                            <p className="text-slate-400 mt-3 font-medium">{location.description}</p>
                        )}
                    </div>
                </div>

                {/* Stats Row */}
                <div className="flex items-center gap-8 mt-8 pt-6 border-t border-white/10">
                    <div className="flex items-center gap-3">
                        <div className="meta-icon-container bg-cyan-500/10 border-cyan-500/20">
                            <AlertTriangle className="w-4 h-4 text-cyan-400" />
                        </div>
                        <div>
                            <p className="text-2xl font-black text-white">{location.reportCount || 0}</p>
                            <p className="text-[10px] font-black uppercase tracking-widest text-slate-500">Total Reports</p>
                        </div>
                    </div>
                    <div className="flex items-center gap-3">
                        <div className="meta-icon-container bg-orange-500/10 border-orange-500/20">
                            <Clock className="w-4 h-4 text-orange-400" />
                        </div>
                        <div>
                            <p className="text-2xl font-black text-white">{reports.length}</p>
                            <p className="text-[10px] font-black uppercase tracking-widest text-slate-500">Recent Activity</p>
                        </div>
                    </div>
                </div>
            </div>

            {/* Reports Section */}
            <div>
                <div className="flex items-center gap-4 mb-6">
                    <div className="meta-icon-container bg-cyan-500/10 border-cyan-500/20">
                        <Zap className="w-5 h-5 text-cyan-400" />
                    </div>
                    <h2 className="text-2xl font-black m-0 italic tracking-tighter uppercase">Recent Reports</h2>
                </div>

                {reports.length === 0 ? (
                    <div className="glass-card p-12 text-center border-dashed border-white/10">
                        <Shield className="w-12 h-12 text-green-500 mx-auto mb-4" />
                        <p className="text-lg font-black text-slate-400 uppercase italic">No reports for this location</p>
                        <p className="text-sm text-slate-500 mt-2">This area appears to be safe!</p>
                    </div>
                ) : (
                    <div className="space-y-4">
                        {reports.map(report => (
                            <div key={report._id} className="glass-card group">
                                <div className="flex items-start justify-between mb-4">
                                    <div className="flex flex-col gap-2">
                                        <span className={`inline-flex items-center gap-2 px-3 py-1 rounded-lg text-[10px] font-black uppercase tracking-widest w-fit border
                                            ${report.severity === 3 ? 'bg-red-500/10 text-red-400 border-red-500/30' :
                                                report.severity === 2 ? 'bg-orange-500/10 text-orange-400 border-orange-500/30' :
                                                    'bg-cyan-500/10 text-cyan-400 border-cyan-500/30'}`}>
                                            <div className={`w-1.5 h-1.5 rounded-full
                                                ${report.severity === 3 ? 'bg-red-400' :
                                                    report.severity === 2 ? 'bg-orange-400' : 'bg-cyan-400'}`} />
                                            {report.type}
                                        </span>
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
                                <p className="text-slate-400 text-sm leading-relaxed">{report.description}</p>
                                <div className="flex items-center gap-4 mt-4 pt-4 border-t border-white/5 text-[10px] font-black uppercase tracking-widest text-slate-500">
                                    <span>Severity: Level {report.severity}</span>
                                    <span className="opacity-20">/</span>
                                    <span>{report.isAnonymous ? 'ANON_LOG' : 'VERIFIED_USER'}</span>
                                    <span className="opacity-20">/</span>
                                    <span className={`${report.status === 'verified' ? 'text-green-400' :
                                        report.status === 'rejected' ? 'text-red-400' : 'text-orange-400'}`}>
                                        {report.status}
                                    </span>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
};

export default LocationPage;
