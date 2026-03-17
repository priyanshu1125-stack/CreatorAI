import React, { useEffect, useState } from 'react';
import { FiTrendingUp, FiCheckCircle, FiClock, FiPlus } from 'react-icons/fi';
import { useNavigate } from 'react-router-dom';
import { contentAPI } from '../services/api';

const StatCard = ({ title, value, icon: Icon, color }) => (
    <div className="bg-surface rounded-2xl p-6 border border-gray-800 hover:border-gray-700 transition-colors group relative overflow-hidden">
        <div className={`absolute top-0 right-0 w-32 h-32 bg-${color}/10 rounded-full blur-3xl -mr-10 -mt-10 transition-opacity opacity-50 group-hover:opacity-100`}></div>
        <div className="flex items-center justify-between relative z-10">
            <div>
                <p className="text-gray-400 text-sm font-medium">{title}</p>
                <h3 className="text-3xl font-bold mt-2 text-white">{value}</h3>
            </div>
            <div className={`p-4 rounded-xl bg-${color}/10 text-${color}`}>
                <Icon className="text-2xl" />
            </div>
        </div>
    </div>
);

export const Dashboard = () => {
    const navigate = useNavigate();
    const [stats, setStats] = useState({ total: 0, scheduled: 0, published: 0 });

    useEffect(() => {
        contentAPI.getPosts().then(posts => {
            const scheduled = posts.filter(p => p.status === 'scheduled').length;
            const published = posts.filter(p => p.status === 'published').length;
            setStats({ total: posts.length, scheduled, published });
        });
    }, []);

    return (
        <div className="max-w-6xl mx-auto space-y-8 animate-fade-in">
            {/* Header */}
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-3xl font-bold tracking-tight text-white mb-1">Dashboard</h1>
                    <p className="text-gray-400">Overview of your social media automation.</p>
                </div>
                <button 
                    onClick={() => navigate('/generate')}
                    className="flex items-center gap-2 bg-white text-black px-6 py-2.5 rounded-full font-medium hover:bg-gray-200 transition-transform active:scale-95 shadow-lg shadow-white/10"
                >
                    <FiPlus />
                    <span>Create Post</span>
                </button>
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <StatCard title="Total Posts Gen" value={stats.total} icon={FiTrendingUp} color="primary" />
                <StatCard title="Scheduled" value={stats.scheduled} icon={FiClock} color="secondary" />
                <StatCard title="Auto-Published" value={stats.published} icon={FiCheckCircle} color="accent" />
            </div>

            {/* Recent Activity (Mocked for dashboard structure) */}
            <div className="bg-surface rounded-2xl border border-gray-800 p-6 md:p-8">
                <h2 className="text-xl font-bold mb-6 flex items-center gap-2">
                    <FiCheckCircle className="text-primary" />
                    Recent Activity
                </h2>
                
                <div className="space-y-4">
                    {[1, 2, 3].map((_, i) => (
                        <div key={i} className="flex items-center justify-between p-4 rounded-xl bg-background/50 border border-gray-800/50 hover:bg-gray-800/20 transition-colors">
                            <div className="flex items-center gap-4">
                                <div className="w-10 h-10 rounded-full bg-gray-800 flex items-center justify-center">
                                    <span className="text-gray-400 font-bold text-xs">{i === 0 ? 'IG' : 'LI'}</span>
                                </div>
                                <div>
                                    <p className="font-medium text-gray-200">Post successfully scheduled</p>
                                    <p className="text-sm text-gray-500">Automated Content Gen for Topic {i+1}</p>
                                </div>
                            </div>
                            <span className="text-xs text-gray-500 font-medium px-3 py-1 bg-gray-800 rounded-full">
                                {2 * (i+1)} hours ago
                            </span>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};
