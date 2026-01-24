import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import { User, Shield, AlertTriangle, LogOut } from 'lucide-react';
import API_URL from '../config';

const UserDashboard = () => {
    const navigate = useNavigate();
    const [user, setUser] = useState(null);
    const [myReports, setMyReports] = useState([]);

    useEffect(() => {
        const storedUser = JSON.parse(localStorage.getItem('user'));
        if (!storedUser) {
            navigate('/login');
            return;
        }
        setUser(storedUser);

        // Fetch user's reports (Note: we'd need to filter by user UID in a real API, 
        // for now getting all reports and filtering client side or adding a backend filter)
        // Since we didn't add a specific /api/reports/my endpoint, we will assume
        // we can filter the getReports response or just show recent public reports for now.
        // Actually, let's fetch all and filter by UID if possible visually.
        axios.get(`${API_URL}/reports`)
            .then(res => {
                const myRep = res.data.data.filter(r => r.user === storedUser.uid);
                setMyReports(myRep);
            })
            .catch(err => console.error(err));

    }, [navigate]);

    const handleLogout = () => {
        localStorage.removeItem('user');
        navigate('/login');
    };

    if (!user) return null;

    return (
        <div className="max-w-4xl mx-auto py-8 text-slate-100">
            <div className="flex justify-between items-center mb-10">
                <div className="flex items-center gap-4">
                    <div className="p-3 bg-cyan-500/10 rounded-full">
                        <User className="w-8 h-8 text-cyan-400" />
                    </div>
                    <div>
                        <h1 className="text-2xl font-bold">{user.name}</h1>
                        <span className="text-xs uppercase tracking-widest text-slate-500 font-bold bg-white/5 px-2 py-1 rounded">
                            {user.role} Account
                        </span>
                    </div>
                </div>
                <button onClick={handleLogout} className="btn btn-secondary flex items-center gap-2">
                    <LogOut className="w-4 h-4" /> Logout
                </button>
            </div>

            <h2 className="text-xl font-bold mb-6 flex items-center gap-2">
                <Shield className="w-5 h-5 text-emerald-400" /> My Activity Log
            </h2>

            <div className="space-y-4">
                {myReports.length === 0 ? (
                    <div className="glass-card p-10 text-center text-slate-500">
                        You haven't submitted any reports yet.
                    </div>
                ) : (
                    myReports.map(report => (
                        <div key={report._id} className="glass-card p-6 flex justify-between items-center">
                            <div>
                                <div className="flex items-center gap-3 mb-2">
                                    <span className={`text-[10px] font-black uppercase tracking-widest px-2 py-0.5 rounded border ${report.status === 'verified' ? 'border-emerald-500/30 text-emerald-400 bg-emerald-500/10' :
                                        report.status === 'rejected' ? 'border-red-500/30 text-red-400 bg-red-500/10' :
                                            'border-yellow-500/30 text-yellow-400 bg-yellow-500/10'
                                        }`}>
                                        {report.status}
                                    </span>
                                    <span className="text-sm font-bold capitalize text-slate-300">
                                        {report.type}
                                    </span>
                                </div>
                                <p className="text-slate-400 text-sm max-w-lg truncate">{report.description}</p>
                            </div>
                            <div className="text-right">
                                <span className="block text-xs text-slate-600 font-mono mb-1">
                                    {new Date(report.createdAt).toLocaleDateString()}
                                </span>
                            </div>
                        </div>
                    ))
                )}
            </div>
        </div>
    );
};

export default UserDashboard;
