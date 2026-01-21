import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import { Send, AlertTriangle, Info, MapPin } from 'lucide-react';

const ReportForm = () => {
    const navigate = useNavigate();
    const [locations, setLocations] = useState([]);
    const [formData, setFormData] = useState({
        type: 'chadabaji',
        severity: 1,
        location: '',
        description: '',
        isAnonymous: false
    });
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        axios.get(`${import.meta.env.VITE_API_URL}/locations`)
            .then(res => {
                setLocations(res.data.data);
                if (res.data.data.length > 0) {
                    setFormData(prev => ({ ...prev, location: res.data.data[0]._id }));
                }
            })
            .catch(err => console.error('Failed to fetch locations:', err));
    }, []);

    const [submitted, setSubmitted] = useState(false);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        try {
            const user = JSON.parse(localStorage.getItem('user'));
            await axios.post(`${import.meta.env.VITE_API_URL}/reports`, {
                ...formData,
                user: user ? user.uid : 'anonymous-user'
            });
            setSubmitted(true);
            setTimeout(() => {
                navigate('/feed');
            }, 2000);
        } catch (err) {
            console.error(err);
            alert('Failed to submit report. Please check if the server is running.');
        } finally {
            setLoading(false);
        }
    };

    if (submitted) {
        return (
            <div className="max-w-2xl mx-auto py-20 text-center">
                <div className="inline-flex items-center justify-center p-8 bg-green-500/10 rounded-full mb-8 ring-1 ring-green-500/50 shadow-[0_0_30px_rgba(34,197,94,0.3)]">
                    <Send className="w-16 h-16 text-green-500" />
                </div>
                <h2 className="text-4xl font-black mb-4 text-white uppercase italic">Report Submitted</h2>
                <p className="text-slate-400 text-lg mb-8">Thank you for helping keep the community safe.</p>
                <p className="text-sm text-slate-500 font-mono animate-pulse">Redirecting to feed...</p>
            </div>
        );
    }

    return (
        <div className="max-w-2xl mx-auto py-8">
            <div className="flex items-center gap-4 mb-10">
                <div className="p-3 bg-cyan-500/10 rounded-2xl">
                    <AlertTriangle className="w-10 h-10 text-cyan-500" />
                </div>
                <div>
                    <h1 className="text-4xl font-black m-0 tracking-tight italic">Report Incident</h1>
                    <p className="text-slate-500 mt-1 font-medium">Help the community stay safe and informed.</p>
                </div>
            </div>

            <form onSubmit={handleSubmit} className="glass-card p-10 space-y-8">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    <div>
                        <label className="block text-xs font-black uppercase tracking-widest text-slate-500 mb-3">Issue Category</label>
                        <select
                            className="w-full bg-white/5 border border-white/10 rounded-xl p-4 text-slate-100 outline-none focus:border-cyan-500/50 transition-all appearance-none cursor-pointer"
                            value={formData.type}
                            onChange={e => setFormData({ ...formData, type: e.target.value })}
                        >
                            <option value="chadabaji" className="bg-slate-900">Extortion (Chadabaji)</option>
                            <option value="scam" className="bg-slate-900">Scam / Fraud</option>
                            <option value="harassment" className="bg-slate-900">Harassment</option>
                            <option value="theft" className="bg-slate-900">Theft / Pickpocketing</option>
                            <option value="infrastructure" className="bg-slate-900">Infrastructure Issue</option>
                            <option value="other" className="bg-slate-900">Other</option>
                        </select>
                    </div>

                    <div>
                        <label className="block text-xs font-black uppercase tracking-widest text-slate-500 mb-3">Location Context</label>
                        <div className="relative">
                            <select
                                className="w-full bg-white/5 border border-white/10 rounded-xl p-4 text-slate-100 outline-none focus:border-cyan-500/50 transition-all appearance-none cursor-pointer"
                                value={formData.location}
                                onChange={e => setFormData({ ...formData, location: e.target.value })}
                            >
                                {locations.map(loc => (
                                    <option key={loc._id} value={loc._id} className="bg-slate-900">
                                        {loc.name} ({loc.type})
                                    </option>
                                ))}
                            </select>
                            <MapPin className="absolute right-4 top-4 w-5 h-5 text-slate-500 pointer-events-none" />
                        </div>
                    </div>
                </div>

                <div>
                    <label className="block text-xs font-black uppercase tracking-widest text-slate-500 mb-3">Severity Impact</label>
                    <div className="flex gap-4">
                        {[1, 2, 3].map(level => (
                            <button
                                key={level}
                                type="button"
                                onClick={() => setFormData({ ...formData, severity: level })}
                                className={`flex-1 py-4 px-6 rounded-2xl font-black transition-all border ${formData.severity === level
                                    ? 'bg-cyan-500 text-slate-900 border-cyan-400 shadow-[0_0_20px_rgba(6,182,212,0.3)]'
                                    : 'bg-white/5 text-slate-400 border-white/10 hover:border-white/20'
                                    }`}
                            >
                                LEVEL {level}
                            </button>
                        ))}
                    </div>
                </div>

                <div>
                    <label className="block text-xs font-black uppercase tracking-widest text-slate-500 mb-3">Detailed Description</label>
                    <textarea
                        className="w-full bg-white/5 border border-white/10 rounded-2xl p-6 text-slate-100 outline-none focus:border-cyan-500/50 transition-all min-h-[160px] resize-none"
                        placeholder="Describe the incident with as much detail as possible (date, time, exact spot)..."
                        required
                        value={formData.description}
                        onChange={e => setFormData({ ...formData, description: e.target.value })}
                    ></textarea>
                </div>

                <div className="flex items-center gap-4 p-4 bg-white/5 rounded-2xl border border-white/5">
                    <div className="flex items-center h-5">
                        <input
                            type="checkbox"
                            id="anon"
                            className="w-5 h-5 bg-transparent border-white/20 rounded-lg text-cyan-500 focus:ring-cyan-500 focus:ring-offset-slate-900 cursor-pointer"
                            checked={formData.isAnonymous}
                            onChange={e => setFormData({ ...formData, isAnonymous: e.target.checked })}
                        />
                    </div>
                    <label htmlFor="anon" className="text-sm font-medium text-slate-400 cursor-pointer select-none">
                        Post this report anonymously to protect your privacy
                    </label>
                </div>

                <div className="flex flex-col gap-6 pt-4">
                    <button
                        type="submit"
                        disabled={loading}
                        className="btn btn-primary w-full py-5 rounded-2xl text-lg flex items-center justify-center gap-3 shadow-xl group transition-all"
                    >
                        {loading ? (
                            <div className="animate-spin h-5 w-5 border-2 border-slate-900 border-b-transparent rounded-full" />
                        ) : (
                            <>
                                <Send className="w-5 h-5 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                                Submit Verification Request
                            </>
                        )}
                    </button>

                    <div className="flex items-start gap-2 px-2">
                        <Info className="w-4 h-4 text-cyan-500 shrink-0 mt-0.5" />
                        <p className="text-[11px] text-slate-500 font-medium leading-relaxed uppercase tracking-tighter">
                            By submitting, you confirm that this information is accurate. False reporting may lead to account restrictions.
                            Our moderators will verify the incident shortly.
                        </p>
                    </div>
                </div>
            </form>
        </div>
    );
};

export default ReportForm;
